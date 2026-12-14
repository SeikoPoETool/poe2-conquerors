// Battle model for Conquerors of Wraeclast placements.
// Board: 2 rows x 4 columns per side, index = row*4 + col, row 0 = front (faces the enemy), row 1 = back.
// Column c of one side faces column c of the other side (lanes).
// FACTS (game text): damage multipliers, Blocks Ranged, Breaks Shields, Sturdy, Intangible, Endurance,
//   Inspired, Invigorated, Siphoned, Vampiric, Unleashed, Hits Twice, Unholy immunity, adjacency/aligned.
// MODEL (our assumptions, see "Как считается"): lane targeting, back-row melee waits, daze = half actions,
//   healers heal 50% of their damage, rebirth = once at 50% life, empowered melee deals that element.
(function(){
const COLS=4, CELLS=8, DT=0.5, TMAX=150, DAZE=0.5;
const rc=i=>[i>>2,i&3];
function adj(i){const [r,c]=rc(i),o=[];if(r===0)o.push(4+c);else o.push(c);if(c>0)o.push(i-1);if(c<3)o.push(i+1);return o}
function aligned(i){const [r,c]=rc(i),o=[];for(let k=0;k<CELLS;k++){if(k===i)continue;const [r2,c2]=rc(k);if(r2===r||c2===c)o.push(k)}return o}
const ADJ=[...Array(CELLS)].map((_,i)=>adj(i)), ALG=[...Array(CELLS)].map((_,i)=>aligned(i));
const has=(u,p)=>u.props.includes(p);
const ELEM=['fire','cold','light'];

// side: array(8) of {id,pow} | null | 'treb'
function prepare(side, foe){
  const S=[];
  const units=side.map(x=>x&&x!=='treb'?UNIT[x.id]:null);
  const nV=units.filter(u=>u&&has(u,'vamp')).length;
  for(let i=0;i<CELLS;i++){
    const x=side[i],u=units[i];
    if(!u||!(x.pow>0)){S.push(null);continue}
    const [r,c]=rc(i);
    let lifeM=1,dmgM=1,intang=has(u,'intang'),elem=u.elem.slice(),notes=[];
    if(has(u,'vamp')&&nV>1){const m=1+0.2*(nV-1);lifeM*=m;dmgM*=m;notes.push(['vamp',m])}
    if(has(u,'unleash')&&!ADJ[i].some(j=>units[j])){lifeM*=2;dmgM*=2;notes.push(['unleash',2])}
    if(ADJ[i].some(j=>units[j]&&has(units[j],'endur'))){lifeM*=1.5;notes.push(['endurance',1.5])}
    if(ALG[i].some(j=>units[j]&&has(units[j],'inspire'))){dmgM*=1.5;notes.push(['inspired',1.5])}
    if(r===0&&units[4+c]&&has(units[4+c],'invig')){dmgM*=2;notes.push(['invigorated',2])}
    if(r===0&&units[4+c]&&has(units[4+c],'spiritGuide')&&!intang){intang=true;notes.push(['intangible',1])}
    if(u.kind!=='r'&&elem.length===1&&elem[0]==='phys'){
      if(ADJ[i].some(j=>units[j]&&has(units[j],'empFire'))){elem=['fire'];notes.push(['empFire',1])}
      else if(ADJ[i].some(j=>units[j]&&has(units[j],'empLight'))){elem=['light'];notes.push(['empLight',1])}
    }
    if(foe){for(let k=0;k<CELLS;k++){const f=foe[k];if(f&&f!=='treb'&&f.pow>0&&has(UNIT[f.id],'siphon')&&(k&3)===c){lifeM*=0.5;notes.push(['siphoned',0.5]);break}}}
    const unitLife=u.life*lifeM, cnt=x.pow/u.power;
    S.push({u,i,r,c,pow:x.pow,cnt,unitLife,dmgM,intang,elem,notes,hp:cnt*unitLife,max:cnt*unitLife,reborn:false});
  }
  return S;
}

// multiplier of damage from attacker stack a to target stack t (static part, without dynamic shield break)
function mult(a,t,brokenShield){
  const au=a.u,tu=t.u,why=[];let m=1;
  if(au.eff&&tu.tags.includes(au.eff)){m*=2;why.push(['eff:'+au.eff,2])}
  const el=a.elem.filter(e=>ELEM.includes(e));
  if(el.length){
    let best=null;
    for(const e of el){const f=tu.vuln.includes(e)?2:tu.res.includes(e)?0.5:1;if(best===null||f>best[1])best=[e,f]}
    if(best[1]!==1){m*=best[1];why.push([(best[1]>1?'vuln:':'res:')+best[0],best[1]])}
  }
  const unholy=a.elem.includes('unholy');
  if(unholy&&has(tu,'immUnholy')){m*=0;why.push(['immUnholy',0])}
  const phys=!el.length&&!unholy;
  if(phys){
    if(has(tu,'sturdy')){m*=0.5;why.push(['sturdy',0.5])}
    if(t.intang){m*=0.1;why.push(['intang',0.1])}
  }
  if(au.kind==='r'&&has(tu,'blockR')){
    if(brokenShield)why.push(['blockBroken',1]);else{m*=0.25;why.push(['blockR',0.25])}
  }
  if(has(au,'twice')){m*=2;why.push(['twice',2])}
  return {m,why};
}

const alive=s=>s&&s.hp>0;
function frontEff(s,own){return s.r===0||!alive(own[s.c])}
function pick(s,foe){
  let best=null,bk=1e9;const bl=has(s.u,'backline');
  for(const t of foe){if(!alive(t))continue;
    const k=Math.abs(t.c-s.c)*2+(bl?1-t.r:t.r);
    if(k<bk){bk=k;best=t}}
  return best;
}
function shieldBroken(t,foe){ // t is adjacent to an alive enemy with Breaks Shields (across the front line)
  if(t.r!==0&&!(t.frontNow))return false;
  const f=foe[t.c];return alive(f)&&f.r===0&&has(f.u,'breakS');
}
function dazed(s,own,foe){
  if(has(s.u,'unstop'))return false;
  const sf=frontEff(s,own);
  for(const e of foe){if(!alive(e)||e.c!==s.c)continue;
    if(has(e.u,'dazeNear')&&sf&&frontEff(e,foe))return true;
    if(has(e.u,'dazeFar')&&!sf)return true;
  }
  return false;
}

function simulate(sideA,sideB,opt){
  opt=opt||{};
  const A=prepare(sideA,sideB),B=prepare(sideB,sideA);
  const totA=A.reduce((s,x)=>s+(x?x.pow:0),0),totB=B.reduce((s,x)=>s+(x?x.pow:0),0);
  if(!totA||!totB)return {score:totA?1:totB?-1:0,aFrac:totA?1:0,bFrac:totB?1:0,t:0,A,B,win:totA?'A':totB?'B':'-'};
  let t=0;
  const sides=[[A,B],[B,A]];
  const dmgLog=opt.log?new Map():null;
  while(t<TMAX){
    const dmg=new Map();
    for(const [own,foe] of sides){
      for(const s of own){
        if(!alive(s))continue;
        s.frontNow=frontEff(s,own);
        if(s.u.kind==='m'&&!s.frontNow)continue; // back-row melee waits behind an alive front ally
        const tg=pick(s,foe);if(!tg)continue;
        tg.frontNow=frontEff(tg,foe);
        const {m}=mult(s,tg,shieldBroken(tg,own));
        let d=(s.hp/s.unitLife)*s.u.dmg*s.dmgM*m*DT;
        if(dazed(s,own,foe))d*=DAZE;
        dmg.set(tg,(dmg.get(tg)||0)+d);
        if(dmgLog){const k=s.i+'>'+tg.i+(own===A?'A':'B');dmgLog.set(k,(dmgLog.get(k)||0)+d)}
      }
    }
    // healing (Rejuvenation): heal adjacent allies by 50% of healer damage
    for(const own of [A,B])for(const s of own){
      if(!alive(s)||!has(s.u,'regen'))continue;
      const h=(s.hp/s.unitLife)*s.u.dmg*0.5*DT;
      for(const j of ADJ[s.i]){const a=own[j];if(alive(a)&&a!==s)dmg.set(a,(dmg.get(a)||0)-h)}
    }
    for(const [s,d] of dmg){s.hp=Math.min(s.max,s.hp-d)}
    for(const own of [A,B])for(const s of own){
      if(s&&s.hp<=0&&!s.dead){
        if(!s.reborn&&ADJ[s.i].some(j=>alive(own[j])&&has(own[j].u,'rebirth'))){s.reborn=true;s.hp=s.max*0.5}
        else {s.hp=0;s.dead=true;s.deathT=t}
      }
    }
    t+=DT;
    const aA=A.some(alive),aB=B.some(alive);
    if(!aA||!aB)break;
  }
  const rem=S=>S.reduce((s,x)=>s+(x?x.pow*Math.max(0,x.hp)/x.max:0),0);
  const aFrac=rem(A)/totA,bFrac=rem(B)/totB;
  const aA=A.some(alive),aB=B.some(alive);
  return {score:aFrac-bFrac,aFrac,bFrac,t,A,B,win:aA&&!aB?'A':aB&&!aA?'B':(aFrac>=bFrac?'A~':'B~'),log:dmgLog};
}

// one placement against one placement, same lane, equal Power
function duel(myId,enId,enRow,pow){
  pow=pow||1000;
  const E=Array(8).fill(null);E[(enRow||0)*4]={id:enId,pow};
  let best=null;
  for(const r of [0,1]){
    const M=Array(8).fill(null);M[r*4]={id:myId,pow};
    const res=simulate(M,E);res.myRow=r;
    if(!best||res.score>best.score+1e-9)best=res;
  }
  return best;
}

// back-row support: candidate stands behind a reference front line; enemy gets the same total Power
function support(myId,enId,enRow,pow){
  pow=pow||1000;
  const M=Array(8).fill(null);M[0]={id:'_wall',pow};M[4]={id:myId,pow};
  const E=Array(8).fill(null);E[(enRow||0)*4]={id:enId,pow:2*pow};
  const res=simulate(M,E,{log:true});res.myRow=1;return res;
}

// local-search optimiser. cands: [{id,pow}] ; cells: usable indices ; base: board with fixed things (treb)
function optimise(cands,cells,enemy,opt){
  opt=opt||{};
  const allowEmpty=!!opt.allowEmpty, unique=opt.unique!==false;
  const evalB=b=>simulate(b,enemy).score;
  const base=opt.base||Array(8).fill(null);
  let board=base.slice();
  const used=b=>new Set(cells.map(i=>b[i]&&b[i].id).filter(Boolean));
  // greedy: front row first (the order cells are given in)
  for(const i of cells){
    let bs=-9,bc=null;const u=used(board);
    for(const c of cands){if(unique&&u.has(c.id))continue;board[i]=c;const s=evalB(board);if(s>bs){bs=s;bc=c}}
    board[i]=bc;
    if(allowEmpty&&bc){board[i]=null;const s0=evalB(board);board[i]=s0>bs?null:bc}
  }
  let cur=evalB(board),improved=true,pass=0;
  while(improved&&pass<8){
    improved=false;pass++;
    for(const i of cells){
      const opts=allowEmpty?[...cands,null]:cands;
      for(const c of opts){
        const nb=board.slice();
        if(c&&unique){const j=cells.find(k=>k!==i&&nb[k]&&nb[k].id===c.id);if(j!==undefined)nb[j]=nb[i]}
        nb[i]=c;
        const s=evalB(nb);
        if(s>cur+1e-6){cur=s;board=nb;improved=true}
      }
      for(const j of cells){if(j<=i)continue;const nb=board.slice();[nb[i],nb[j]]=[nb[j],nb[i]];const s=evalB(nb);if(s>cur+1e-6){cur=s;board=nb;improved=true}}
    }
  }
  return {board,score:cur,res:simulate(board,enemy,{log:true})};
}

window.SIM={simulate,duel,support,optimise,mult,prepare,ADJ,ALG,rc};
})();
