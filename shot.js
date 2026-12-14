// Screenshot import: finds the troop cells of a PoE2 Conquerors screen (mission enemy board 2x4,
// or the Reserve Troops grid), matches each cell against the medium portraits (img/med) and reads
// the count with Tesseract.js (loaded on first use).
(function(){
const FW=30,FH=26;               // feature size (medium portraits are 139x119)
const NUM={x0:.22,x1:.78,y0:.72}; // number plate area, ignored when matching
let REF=null;

function loadImg(src){return new Promise((ok,err)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=err;i.src=src})}
function feat(src,sx,sy,sw,sh){
  const c=document.createElement('canvas');c.width=FW;c.height=FH;
  const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,sx,sy,sw,sh,0,0,FW,FH);
  const d=g.getImageData(0,0,FW,FH).data,v=[];
  for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){
    if(y>=FH*NUM.y0&&x>=FW*NUM.x0&&x<FW*NUM.x1)continue;
    const k=(y*FW+x)*4;v.push(d[k],d[k+1],d[k+2]);
  }
  let m=0;for(const a of v)m+=a;m/=v.length;
  let n=0;for(let i=0;i<v.length;i++){v[i]-=m;n+=v[i]*v[i]}
  n=Math.sqrt(n)||1;for(let i=0;i<v.length;i++)v[i]/=n;
  return v;
}
async function refs(){
  if(REF)return REF;
  const out=[];
  await Promise.all(UNITS.map(async u=>{try{const im=await loadImg('img/med/'+u.img+'.webp');out.push({id:u.id,f:feat(im,0,0,im.width,im.height)})}catch(e){}}));
  REF=out;return out;
}
const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};

// ---- cell detection: every cell has a thin frame -> long straight edges with a constant pitch; 4 columns ----
function gray(cv){const W=cv.width,H=cv.height,d=cv.getContext('2d').getImageData(0,0,W,H).data,G=new Float32Array(W*H);for(let i=0,k=0;i<W*H;i++,k+=4)G[i]=.299*d[k]+.587*d[k+1]+.114*d[k+2];return G}
function lines(G,W,H,vertical,T,lo,hi){ // longest straight edge run per column (vertical) or row
  const L=vertical?W:H,A=vertical?H:W,out=new Float32Array(L);
  const at=(l,a)=>vertical?G[a*W+l]:G[l*W+a];
  for(let l=2;l<L-2;l++){
    let run=0,best=0;
    for(let a=(lo||0);a<(hi||A);a++){
      let e=0;for(let o=-1;o<=1;o++){const ll=l+o,v=Math.abs(at(ll+1,a)-at(ll-1,a));if(v>e)e=v}
      if(e>T){run++;if(run>best)best=run}else run=0;
    }
    out[l]=best;
  }
  return out;
}
function cands(prof,minRun){const c=[];for(let i=1;i<prof.length-1;i++)if(prof[i]>=minRun&&prof[i]>=prof[i-1]&&prof[i]>=prof[i+1]){if(c.length&&i-c[c.length-1].p<=2){if(prof[i]>c[c.length-1].v)c[c.length-1]={p:i,v:prof[i]}}else c.push({p:i,v:prof[i]})}return c}
function near(c,x,tol){let b=null;for(const o of c)if(Math.abs(o.p-x)<=tol&&(!b||o.v>b.v))b=o;return b}
function detect(cv){
  const W=cv.width,H=cv.height,G=gray(cv),T=22;
  const V=lines(G,W,H,true,T),cv0=cands(V,H*.06);
  // 4 cells: left edges x0+k*p (k=0..3) and right edges x0+w+k*p
  let best=null;
  for(let i=0;i<cv0.length;i++)for(let j=i+1;j<cv0.length;j++){
    const p=cv0[j].p-cv0[i].p;if(p<W*.07||p>W*.4)continue;
    const tol=Math.max(2,p*.03);let sc=cv0[i].v+cv0[j].v,ok=2;
    for(const k of [2,3]){const m=near(cv0,cv0[i].p+k*p,tol);if(m){sc+=m.v;ok++}}
    if(ok<4)continue;
    // right edges
    let bw=null;
    for(let w=Math.round(p*.78);w<=Math.round(p*.99);w++){let s2=0,n=0;for(let k=0;k<4;k++){const m=near(cv0,cv0[i].p+w+k*p,1.5);if(m){s2+=m.v;n++}}if(n>=3&&(!bw||s2>bw.s))bw={w,s:s2}}
    if(!bw)continue;sc+=bw.s;
    if(!best||sc>best.sc)best={sc,x0:cv0[i].p,p,w:bw.w};
  }
  if(!best)return [];
  const {p,w}=best;
  // the found edges may belong to columns 2-5 or 0-3: try every phase that keeps 4 columns inside the picture
  const xPh=[];for(let x=best.x0-3*p;x<=best.x0+3*p;x+=p)if(x>=-w*.2&&x+3*p+w<=W+w*.2)xPh.push(Math.round(x));
  const xL=Math.max(0,Math.min(...xPh)),xR=Math.min(W,Math.max(...xPh)+3*p+w);
  const Hh=lines(G,W,H,false,T,xL,xR),ch0=cands(Hh,w*.55);
  const h=Math.round(w*119/139),q0=p-w+h; // expected row pitch
  // candidate row grids: every horizontal line may be a row top; pitch from the next line ~1-1.35 cell heights
  const filled=(x,y,hv)=>{let s=0,s2=0,c=0;for(let yy=Math.max(0,y)+4;yy<Math.min(H,y+hv)-4;yy+=2)for(let xx=x+4;xx<Math.min(W,x+w)-4;xx+=2){const v=G[yy*W+xx];s+=v;s2+=v*v;c++}if(c<20)return false;const m=s/c;return m>28&&Math.sqrt(s2/c-m*m)>12};
  const grids=[],seen=new Set();
  for(const c of ch0){
    const top=c.p,bot=near(ch0,top+h,Math.max(3,h*.08)),hh=bot?bot.p-top:h;
    const qs=[];for(const o of ch0){const dq=o.p-top;if(dq>hh*1.02&&dq<hh*1.35)qs.push(dq)}
    if(!qs.length)qs.push(Math.round(p-w+hh));
    for(const q of qs){
      // normalise the phase so equal grids are tried once
      let t0=top;while(t0-q>=-hh*.25)t0-=q;
      const key=Math.round(t0/3)+'_'+Math.round(q/3)+'_'+Math.round(hh/3);if(seen.has(key))continue;seen.add(key);
      for(const x0 of xPh){
        const rows=[];
        for(let y=t0;y+hh*.75<=H;y+=q){const row=[];for(let k=0;k<4;k++){const x=Math.round(x0+k*p);if(x>=-w*.2&&x+w<=W+w*.2&&filled(Math.max(0,x),Math.round(y),hh))row.push({x,y:Math.round(y),w,h:Math.round(hh)})}rows.push(row)}
        grids.push(rows);
      }
    }
  }
  return grids;
}
// grid from a user-drawn rectangle around all cells (fallback)
function gridFromRect(cv,R,nRows){
  const p=R.w/4.0,w=p*.93,q=nRows?R.h/nRows:p*(119/139)+p*.07,n=nRows||Math.max(1,Math.round(R.h/q)),hh=Math.min(q*.93,w*119/139+2);
  const rows=[];for(let r=0;r<n;r++){const row=[];for(let k=0;k<4;k++)row.push({x:Math.round(R.x+k*p+(p-w)/2),y:Math.round(R.y+r*(R.h/n)+(R.h/n-hh)/2),w:Math.round(w),h:Math.round(hh)});rows.push(row)}
  return rows;
}

// ---- digits: white glyphs on the black plate, matched against digit templates ----
const DW=12,DH=14;
let DT=null; // [{d, v(feature), ar}]
function glyphs(cv,b){
  const sx=Math.round(b.x+b.w*.14),sy=Math.round(b.y+b.h*.56),sw=Math.round(b.w*.72),sh=Math.round(Math.min(b.h*.44,cv.height-b.y-b.h*.56));
  const d=cv.getContext('2d').getImageData(sx,sy,sw,sh).data,on=new Uint8Array(sw*sh),L=new Float32Array(sw*sh),grey=[];
  for(let i=0,k=0;i<sw*sh;i++,k+=4){const r=d[k],g=d[k+1],bb=d[k+2];L[i]=.299*r+.587*g+.114*bb;if(Math.max(r,g,bb)-Math.min(r,g,bb)<60)grey.push(L[i])}
  grey.sort((a,b)=>a-b);const P=grey.length?grey[Math.floor(grey.length*.985)]:255,th=Math.max(55,P*.62);
  const weak=new Uint8Array(sw*sh);
  for(let i=0,k=0;i<sw*sh;i++,k+=4){const r=d[k],g=d[k+1],bb=d[k+2],grey=Math.max(r,g,bb)-Math.min(r,g,bb)<60;on[i]=L[i]>th&&grey?1:0;weak[i]=L[i]>th*.7&&grey?1:0}
  // the plate: its top frame is the longest light horizontal line; the plate is centred in the cell
  let topY=-1,lx=0,rx=0,bestLen=0;
  for(let y=0;y<sh*.6;y++){let x=0;while(x<sw){while(x<sw&&!weak[y*sw+x])x++;let a=x,gap=0,e=x;while(x<sw&&gap<=2){if(weak[y*sw+x]){gap=0;e=x}else gap++;x++}
      if(e-a>bestLen){bestLen=e-a;topY=y;lx=a;rx=e}}}
  if(topY>=0&&bestLen>sw*.3){
    const cx=sw/2,hw=Math.min(cx-lx,rx-cx);
    if(hw>sw*.12){const x0=Math.ceil(cx-hw)+2,x1=Math.floor(cx+hw)-2,y0=topY+2,y1=Math.floor(topY+hw*2*.47)-1; // plate ~0.47 as tall as wide
      for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(y<y0||y>y1||x<x0||x>x1)on[y*sw+x]=0;}
  }
  // intensity map for features: 0 = plate background, 1 = full glyph brightness
  const I=new Float32Array(sw*sh),lo=th*.45;for(let i=0;i<sw*sh;i++)I[i]=Math.max(0,Math.min(1,(L[i]-lo)/(P-lo)));
  return comps(on,sw,sh,I);
}
function comps(on,W,H,I){
  const lab=new Int32Array(W*H),cs=[];let id=0;
  for(let i=0;i<W*H;i++){if(!on[i]||lab[i])continue;id++;let x0=1e9,y0=1e9,x1=-1,y1=-1,n=0;const st=[i],px=[];lab[i]=id;
    while(st.length){const p=st.pop(),x=p%W,y=(p/W)|0;n++;px.push(p);if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(let oy=-1;oy<=1;oy++)for(let ox=-1;ox<=1;ox++){const xx=x+ox,yy=y+oy;if(xx<0||yy<0||xx>=W||yy>=H)continue;const q=yy*W+xx;if(on[q]&&!lab[q]){lab[q]=id;st.push(q)}}}
    cs.push({x0,y0,x1,y1,n,px,id});}
  if(!cs.length)return [];
  // digits: not touching the crop border, tall enough, roughly on one baseline
  let g=cs.filter(c=>c.x0>0&&c.x1<W-1&&c.y0>0&&c.y1<H-1&&c.y1-c.y0+1>=H*.14&&(c.x1-c.x0+1)/(c.y1-c.y0+1)<1.05&&c.y1-c.y0+1<H*.7);
  if(!g.length)return [];
  // typical digit height = median of the wider glyphs (thin plate-frame lines must not set the scale)
  const wide=g.filter(c=>c.x1-c.x0+1>=4);
  const mh=Math.max(...(wide.length?wide:g).map(c=>c.y1-c.y0+1));
  g=g.filter(c=>{const h=c.y1-c.y0+1;return h>=mh*.6&&h<=mh*1.25});
  const base=g.length?g.map(c=>c.y1).sort((a,b)=>a-b)[g.length>>1]:0;
  g=g.filter(c=>Math.abs(c.y1-base)<=Math.max(2,mh*.2)).sort((a,b)=>a.x0-b.x0);
  // thin glyphs that stick out of the digit band are frame edges ('1' always sits inside the band)
  {const wd=g.filter(c=>c.x1-c.x0+1>mh*.3);if(wd.length){const tops=wd.map(c=>c.y0).sort((a,b)=>a-b),bots=wd.map(c=>c.y1).sort((a,b)=>a-b);
    const mt=tops[tops.length>>1],mb=bots[bots.length>>1],tol=Math.max(1,mh*.12);
    g=g.filter(c=>c.x1-c.x0+1>mh*.3||(c.y0>=mt-tol&&c.y1<=mb+tol));}}
  // the digits form one tight cluster; drop glyphs separated from it by a wide gap (frame edges)
  while(g.length>1){
    const A=g[0],Z=g[g.length-1],gapL=g[1].x0-A.x1,gapR=Z.x0-g[g.length-2].x1;
    const far=(c,gap)=>gap>mh*1.1||(c.x1-c.x0+1<=mh*.3&&gap>mh*.75); // thousands space is narrower than the plate padding
    if(far(A,gapL)&&gapL>=gapR)g.shift();else if(far(Z,gapR))g.pop();else break;
  }
  return g.map(c=>{const w=c.x1-c.x0+1,h=c.y1-c.y0+1,m=new Float32Array(DW*DH);
    const set=new Set(c.px),sc=DH/h,off=(DW-w*sc)/2; // scale by height only, keep the glyph's width (a thin '1' stays thin)
    for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){ // area sampling
      const xa=c.x0+(x-off)/sc,xb=c.x0+(x+1-off)/sc;if(xb<=c.x0||xa>=c.x1+1){m[y*DW+x]=0;continue}
      let s=0,t=0;const ya=c.y0+y/sc,yb=c.y0+(y+1)/sc;
      for(let yy=Math.floor(ya);yy<Math.ceil(yb);yy++)for(let xx=Math.floor(Math.max(xa,c.x0));xx<Math.ceil(Math.min(xb,c.x1+1));xx++){t++;s+=I?I[yy*W+xx]:(set.has(yy*W+xx)?1:0)}
      m[y*DW+x]=t?s/t:0}
    return {v:norm(m),ar:w/h,gap:c.x0}});
}
function norm(m){let mu=0;for(const a of m)mu+=a;mu/=m.length;const v=Array.from(m,a=>a-mu);let n=0;for(const a of v)n+=a*a;n=Math.sqrt(n)||1;return v.map(a=>a/n)}
function fontTemplates(){
  const out=[];
  for(const font of ['FontinR','Georgia','Times New Roman','Alegreya'])for(const wt of ['normal','bold'])for(let dg=0;dg<10;dg++){
    const c=document.createElement('canvas');c.width=60;c.height=70;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,60,70);
    g.fillStyle='#fff';g.font=`${wt} 48px "${font}"`;g.textBaseline='alphabetic';g.fillText(String(dg),8,56);
    const d=g.getImageData(0,0,60,70).data,on=new Uint8Array(60*70),I=new Float32Array(60*70);for(let i=0,k=0;i<on.length;i++,k+=4){on[i]=d[k]>128?1:0;I[i]=d[k]/255}
    const gl=comps(on,60,70,I);if(gl.length===1)out.push({d:dg,v:gl[0].v,ar:gl[0].ar,w:.85});
  }
  return out;
}
function readNumber(cv,b){
  if(!DT){ // real samples from game screenshots; font-rendered digits only for digits without samples
    DT=(window.SHOT_DIGITS||[]).map(t=>({d:t.d,v:norm(Float32Array.from(t.m.split('').map(ch=>parseInt(ch,16)/15))),ar:t.ar,w:1}));
    const have=new Set(DT.map(t=>t.d));DT.push(...fontTemplates().filter(t=>!have.has(t.d)));
  }
  // read on a canonical cell size (digit samples come from ~100-125 px wide cells)
  const gs=glyphs(cv,b);if(!gs.length)return {n:null,conf:0};
  let txt='',conf=1;
  for(const g of gs){let best=null;for(const t of DT){const s=(dot(g.v,t.v)-Math.abs(g.ar-t.ar)*.6)*t.w;if(!best||s>best.s)best={d:t.d,s}}txt+=best.d;conf=Math.min(conf,best.s)}
  return {n:parseInt(txt,10),conf};
}

async function recognize(file,progress,opt){
  opt=opt||{};
  const url=typeof file==='string'?file:URL.createObjectURL(file);
  const im=await loadImg(url);
  const sc=Math.min(1,1400/im.width);
  const cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
  cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
  progress&&progress('detect');
  // find the grid on several scales (big or blurry captures have soft edges), boxes in full-res coordinates
  const grids=[];
  for(const f of [1,.7,.5,.36]){
    if(cv.width*f<300)break;
    let c2=cv;if(f<1){c2=document.createElement('canvas');c2.width=Math.round(cv.width*f);c2.height=Math.round(cv.height*f);const g=c2.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cv,0,0,c2.width,c2.height)}
    for(const gr of detect(c2))grids.push(f===1?gr:gr.map(row=>row.map(b=>({x:Math.round(b.x/f),y:Math.round(b.y/f),w:Math.round(b.w/f),h:Math.round(b.h/f)}))));
  }
  const R=await refs();
  const quick=b=>{const ix=b.w*.04,iy=b.h*.04,f=feat(cv,b.x+ix,b.y+iy,b.w-2*ix,b.h-2*iy);let best=-1;for(const r of R){const v=dot(f,r.f);if(v>best)best=v}return best};
  let rows=[],bestV=-1;
  for(const g of grids){let v=0;for(const row of g)for(const b of row){const s=quick(b);if(s>.6)v+=s-.6}if(v>bestV){bestV=v;rows=g}}
  const cells=[];
  rows.forEach((row,ri)=>row.forEach((b,ci)=>{
    const ix=b.w*.04,iy=b.h*.04;
    let sc=R.map(r=>({id:r.id,s:dot(feat(cv,b.x+ix,b.y+iy,b.w-2*ix,b.h-2*iy),r.f)})).sort((a,b)=>b.s-a.s);
    const top=sc.slice(0,12).map(o=>({id:o.id,s:o.s,f:R.find(r=>r.id===o.id).f}));
    const st=b.w*.02;
    for(const k of [.94,1,1.06])for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){
      const w=(b.w-2*ix)*k,h=(b.h-2*iy)*k,x=b.x+b.w/2-w/2+dx*st,y=b.y+b.h/2-h/2+dy*st;
      const f=feat(cv,x,y,w,h);for(const o of top){const v=dot(f,o.f);if(v>o.s)o.s=v}
    }
    sc=top.sort((a,b)=>b.s-a.s);
    if(sc[0].s<.6)return;
    cells.push({row:ri,col:ci,box:b,id:sc[0].id,score:sc[0].s,alt:sc.slice(1,4).map(o=>({id:o.id,s:o.s})),n:null});
  }));
  // renumber rows that kept at least one cell
  const used=[...new Set(cells.map(c=>c.row))].sort((a,b)=>a-b);cells.forEach(c=>c.row=used.indexOf(c.row));
  if(!opt.noOcr)for(const c of cells){const r=readNumber(cv,c.box);c.n=isNaN(r.n)?null:r.n;c.ocr=r.conf}
  return {url,width:cv.width,height:cv.height,scale:sc,rows:used.map(r=>cells.filter(c=>c.row===used.indexOf(r)).length),cells};
}
window.SHOT={_reset:()=>{DT=null},recognize,detect,gridFromRect,refs,glyphs,readNumber};
})();
