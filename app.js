(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------------- texts ----------------
const T={ru:{
title:'Conquerors of Wraeclast — подбор войск',
subtitle:'Path of Exile 2 · лига 1.0. Выберите вражеские войска — сайт подскажет, кого против них ставить и как расставить армию.',
myFaction:'Моя фракция:',allFac:'Все',optNeu:'нейтральные наёмники',optSan:'вампиры Sanguar',optTwo:'Сумеречный Орден (только враги)',
tabOne:'Контра на войско',tabBoard:'Доска врага → найм',tabPool:'Мои войска → расстановка',tabRef:'Справочник',tabHow:'Как считается',
footer:'Данные: <a href="https://poe2db.tw/us/Conquerors_of_Wraeclast_league">poe2db</a> (статы, русские названия, портреты) и <a href="https://metabot.gg/en/path-of-exile-2/1-0/conquerors-of-wraeclast">metabot.gg</a> (свойства и уязвимости из файлов клиента 1.0). Фанатский сайт, не связан с Grinding Gear Games.',
oneH:'Контра на одно вражеское войско',oneLead:'Выберите войско врага. Каждого кандидата сталкиваем с ним в одной колонке при <b>равном Power</b> (как в игре: в клетках примерно поровну силы) и сортируем по тому, сколько Power останется у вас.',
pickEnemy:'Выбрать вражеское войско',enemyRow:'Враг стоит:',auto:'авто',front:'передний ряд',back:'задний ряд',
best:'Лучшие против него',worst:'Худший выбор в передний ряд',worstN:'Эти войска в колонке напротив него теряют больше всего.',bestFront:'Передний ряд: кто встанет напротив',bestFrontN:'Войско ближнего боя в той же колонке, что и враг, при равном Power. Полоса — разница выживших долей Power.',bestBack:'Задний ряд: кто лучше поддержит',bestBackN:'Войско стоит за условным передним строем (средние статы ближнего боя). Сравниваем, сколько Power теряет враг: учитываются урон по нему, баффы строю, оцепенение.',showAll:'Показать всех',showLess:'Свернуть',
wins:'Побеждает',loses:'Проигрывает',draw:'Ничья',byPts:'по очкам',left:'у вас остаётся',enLeft:'у врага остаётся',
rowBest:'лучше в',rowF:'переднем ряду',rowB:'заднем ряду',
outDmg:'Ваш урон',inDmg:'Урон по вам',
boardH:'Доска врага → кого вербовать',boardLead:'Соберите расстановку врага (клик по клетке). Сайт подберёт лучшую армию из войск вашей фракции и покажет, кого нанять и куда поставить. Колонки стоят друг напротив друга.',
enemyBoard:'Армия врага',myBoard:'Ваша армия',frontLine:'ЛИНИЯ ФРОНТА',backRow:'задний ряд',frontRow:'передний ряд',
enPow:'Power врага',myPow:'Ваш Power',siege:'Осада замка (требушет в 3-й клетке заднего ряда)',unique:'Один тип войск — одна клетка',
clear:'Очистить',example:'Пример: вампиры Sanguar',exAzak:'Пример: Азак и родичи',placement:'Расстановка',optimise:'Подобрать армию',arrange:'Расставить',running:'Считаю…',
emptyEnemy:'Поставьте хотя бы одно вражеское войско.',
recruit:'Кого вербовать',perCell:'Контры на каждую клетку врага',hits:'бьёт',takes:'получает от',
result:'Прогноз боя',treb:'Требушет',add:'+ войско',
poolH:'Мои войска → расстановка',poolLead:'Отметьте войска, которые у вас есть, и их количество (как в резерве перед боем). Сайт выберет до 8 (при осаде 7) типов и расставит их против доски врага. Доска врага общая с вкладкой «Доска врага».',
count:'кол-во',poolTotal:'Всего Power',eqMine:'= моему',buy:'Что докупить',buyLead:'Какое одно новое войско (с Power как у средней вашей клетки) сильнее всего улучшит бой:',notUsed:'Не вошли в расстановку',
poolEmpty:'Отметьте хотя бы одно своё войско (кол-во > 0).',
search:'Поиск по названию (RU/EN)…',onlyMine:'только доступные мне',
th:{img:'',name:'Войско',fac:'Фракция',kind:'Атака',power:'Power',life:'Жизнь',dmg:'Урон',lpp:'Жизнь/Power',dpp:'Урон/Power',gold:'Золото',weak:'Уязвим',res:'Сопротивл.',props:'Свойства',src:'Где взять'},
fac:{ezo:'Эзомиты',mar:'Маракеты',kar:'Каруи',neu:'Нейтральные',two:'Сумеречный Орден',san:'Sanguar'},
tags:{human:'Человек',beast:'Зверь',undead:'Нежить',garg:'Исполин',light:'Легковесный'},
tagsPl:{human:'людям',beast:'зверям',undead:'нежити',garg:'исполинам',light:'легковесным'},
kind:{m:'ближний',r:'дальний',t:'метательное (как ближний)'},
elem:{phys:'физ.',fire:'огонь',cold:'холод',light:'молния',unholy:'нечестивая магия'},
upgrade:'улучшение из',assumed:'допущение: ни один источник не указывает',
cellPow:'Power в клетке',
},en:{
title:'Conquerors of Wraeclast — Troop Counters',
subtitle:'Path of Exile 2 · 1.0 league. Pick enemy troops and get the troops to field against them and how to place your army.',
myFaction:'My faction:',allFac:'All',optNeu:'unaligned mercenaries',optSan:'Sanguar vampires',optTwo:'Twilight Order (enemy only)',
tabOne:'Counter one troop',tabBoard:'Enemy board → recruit',tabPool:'My troops → placement',tabRef:'Troop list',tabHow:'How it works',
footer:'Data: <a href="https://poe2db.tw/us/Conquerors_of_Wraeclast_league">poe2db</a> (stats, portraits) and <a href="https://metabot.gg/en/path-of-exile-2/1-0/conquerors-of-wraeclast">metabot.gg</a> (properties and weaknesses from the 1.0 client). Fan site, not affiliated with Grinding Gear Games.',
oneH:'Counter a single enemy troop',oneLead:'Pick an enemy troop. Every candidate fights it in one column at <b>equal Power</b> (as in game: placements hold roughly equal power), ranked by how much of your Power survives.',
pickEnemy:'Pick enemy troop',enemyRow:'Enemy stands:',auto:'auto',front:'front row',back:'back row',
best:'Best against it',worst:'Worst front-row picks',worstN:'These lose most when facing it in its column.',bestFront:'Front row: who should face it',bestFrontN:'Melee troop in the same column at equal Power. Bar = difference of surviving Power shares.',bestBack:'Back row: best support',bestBackN:'Troop stands behind a reference front line (median melee stats). Ranked by how much Power the enemy loses: damage to it, buffs to the line, daze.',showAll:'Show all',showLess:'Show less',
wins:'Wins',loses:'Loses',draw:'Draw',byPts:'on points',left:'you keep',enLeft:'enemy keeps',
rowBest:'best in',rowF:'front row',rowB:'back row',
outDmg:'Your damage',inDmg:'Damage to you',
boardH:'Enemy board → what to recruit',boardLead:'Build the enemy placement (click a cell). The site picks the best army from your faction and shows whom to recruit and where to put them. Columns face each other.',
enemyBoard:'Enemy army',myBoard:'Your army',frontLine:'FRONT LINE',backRow:'back row',frontRow:'front row',
enPow:'Enemy Power',myPow:'Your Power',siege:'Castle siege (trebuchet in back row, cell 3)',unique:'One troop type per cell',
clear:'Clear',example:'Example: Sanguar vampires',exAzak:'Example: Azak and Kin',placement:'Placement',optimise:'Build army',arrange:'Place troops',running:'Calculating…',
emptyEnemy:'Place at least one enemy troop.',
recruit:'Recruit these',perCell:'Counters for each enemy cell',hits:'hits',takes:'hit by',
result:'Battle forecast',treb:'Trebuchet',add:'+ troop',
poolH:'My troops → placement',poolLead:'Mark the troops you own and their count (as in the reserve before battle). The site picks up to 8 (7 in a siege) types and places them against the enemy board, which is shared with the "Enemy board" tab.',
count:'count',poolTotal:'Total Power',eqMine:'= mine',buy:'What to add',buyLead:'Which single new troop (with Power of your average cell) improves the fight most:',notUsed:'Not placed',
poolEmpty:'Mark at least one of your troops (count > 0).',
search:'Search by name…',onlyMine:'only available to me',
th:{img:'',name:'Troop',fac:'Faction',kind:'Attack',power:'Power',life:'Life',dmg:'Damage',lpp:'Life/Power',dpp:'Dmg/Power',gold:'Gold',weak:'Weak to',res:'Resists',props:'Properties',src:'Source'},
fac:{ezo:'Ezomyte',mar:'Maraketh',kar:'Karui',neu:'Unaligned',two:'Twilight Order',san:'Sanguar'},
tags:{human:'Human',beast:'Beast',undead:'Undead',garg:'Gargantuan',light:'Lightweight'},
tagsPl:{human:'Humans',beast:'Beasts',undead:'Undead',garg:'Gargantuan',light:'Lightweight'},
kind:{m:'melee',r:'ranged',t:'thrown (counts as melee)'},
elem:{phys:'phys.',fire:'fire',cold:'cold',light:'lightning',unholy:'unholy magic'},
upgrade:'upgrade of',assumed:'assumption: no source lists it',
cellPow:'Power per cell',
}};
const PROPS={ru:{
eff:['Эффективен против: ','+100% урона по типу'],blockR:['Блок дальних атак','−75% урона от дальних атак'],breakS:['Ломает щиты','соседние враги не могут блокировать'],
sturdy:['Крепкий','−50% физического урона'],intang:['Неосязаемый','−90% физического урона'],twice:['Бьёт дважды','наносит урон два раза'],
unstop:['Неудержимый','не попадает под оцепенение'],endur:['Стойкость соседям','соседние союзники: +50% жизни'],inspire:['Воодушевление по линии','союзники на линии: +50% урона'],
invig:['Бодрость впереди','союзник впереди: +100% урона'],siphon:['Иссушающий выстрел','враги на линии: −50% жизни'],dazeNear:['Оцепенение вблизи','ближние враги не действуют'],
dazeFar:['Оцепенение вдали','дальние враги не действуют'],unleash:['Одиночка','+100% урона и жизни, если рядом нет союзников'],martyr:['Мученик','умирает в конце боя'],
undying:['Неумирающий','не выбывает из армии при смерти'],rebirth:['Возрождение соседей','соседние союзники возрождаются один раз'],regen:['Лечит соседей','соседние союзники восстанавливают жизнь'],
vamp:['Вампир','+20% урона и жизни за каждую другую вампирскую клетку'],immUnholy:['Иммунитет к нечестивой магии','не получает урон от нечестивой магии'],
empFire:['Огонь ближнему бою','соседние бойцы ближнего боя наносят урон огнём'],empLight:['Молния ближнему бою','соседние бойцы ближнего боя наносят урон молнией'],
backline:['Бьёт по тылу','целится в задний ряд врага'],spiritGuide:['Проводник духов','союзник впереди становится неосязаемым'],
explode:['Взрывает трупы','в модели не учитывается'],summon:['Поднимает трупы','в модели не учитывается']},
en:{eff:['Effective against: ','100% more damage to that type'],blockR:['Blocks Ranged Attacks','75% less damage from ranged'],breakS:['Breaks Shields','adjacent enemies cannot Block'],
sturdy:['Sturdy','50% less physical damage taken'],intang:['Intangible','90% less physical damage taken'],twice:['Hits Twice','deals damage twice'],
unstop:['Unstoppable','cannot be Dazed'],endur:['Enduring','adjacent allies: 50% more Life'],inspire:['Inspiring','aligned allies: 50% more Damage'],
invig:['Invigorating','ally in front: 100% more Damage'],siphon:['Siphoning Shot','aligned enemies: 50% less Life'],dazeNear:['Noxious Poisons','dazes close enemies'],
dazeFar:['Stupefying Swarms','dazes distant enemies'],unleash:['Unleashed','+100% Damage and Life with no adjacent allies'],martyr:['Martyr','dies at end of battle'],
undying:['Undying','not removed from army on death'],rebirth:['Rebirth','adjacent allies are reborn once'],regen:['Rejuvenation','adjacent allies regenerate Life'],
vamp:['Vampiric','+20% Damage and Life per other Vampiric placement'],immUnholy:['Immune to Unholy Magic','takes no Unholy Magic damage'],
empFire:['Melee Fire Empowerment','adjacent melee deal fire'],empLight:['Melee Lightning Empowerment','adjacent melee deal lightning'],
backline:['Targets Back Line','targets distant enemy troops'],spiritGuide:['Spirit Guide','ally in front is Intangible'],
explode:['Explodes Corpses','not modelled'],summon:['Summons from Corpses','not modelled']}};

// ---------------- state ----------------
const DEF={lang:'ru',fac:'ezo',neu:true,san:false,two:false,tab:'one',one:null,oneRow:'auto',enemy:Array(8).fill(null),enPow:20000,myPow:20000,siege:false,unique:true,pool:{},refMine:false,refSort:'power',refDir:-1};
let S;
try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('cow-v1')||'{}'))}catch(e){S=Object.assign({},DEF)}
if(!Array.isArray(S.enemy)||S.enemy.length!==8)S.enemy=Array(8).fill(null);
S.enemy=S.enemy.map(x=>x&&UNIT[x]?x:null);
const save=()=>localStorage.setItem('cow-v1',JSON.stringify(S));
const t=k=>T[S.lang][k];
const fmt=(n,d=0)=>Number(n).toLocaleString(S.lang==='ru'?'ru-RU':'en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const pct=x=>fmt(x*100)+'%';
const nm=u=>S.lang==='ru'?u.ru:u.en;
const sub=u=>S.lang==='ru'?u.en:'';
const img=u=>`<img class="uimg" src="img/${u.img}.webp" alt="" loading="lazy" width="44" height="44">`;
const facChip=u=>`<span class="fac ${u.fac}">${t('fac')[u.fac]}</span>`;
const elemSpan=e=>`<span class="el-${e}">${t('elem')[e]}</span>`;
const kindTxt=u=>t('kind')[u.kind]+' · '+u.elem.map(elemSpan).join(' + ');
function propChip(p,u){
  const d=PROPS[S.lang][p];if(!d)return '';
  let name=d[0];if(p==='eff')name+=t('tags')[u.eff];
  const as=u.assumed.includes('props:'+p)?' *':'';
  return `<span class="tag" title="${esc(d[1])}">${esc(name)}${as}</span>`;
}
const uName=u=>`<div class="uname">${esc(nm(u))}${sub(u)?`<small>${esc(sub(u))}</small>`:''}</div>`;

function candidates(){
  return UNITS.filter(u=>(['ezo','mar','kar'].includes(u.fac)&&(S.fac==='all'||S.fac===u.fac))||(S.neu&&u.fac==='neu')||(S.san&&u.fac==='san')||(S.two&&u.fac==='two'));
}

// ---------------- reason chips ----------------
function reasonTxt(code,f){
  const ru=S.lang==='ru',[k,v]=code.split(':');
  const x='×'+String(f).replace('.',ru?',':'.');
  switch(k){
    case 'eff':return (ru?`${x} по ${t('tagsPl')[v]}`:`${x} vs ${t('tagsPl')[v]}`);
    case 'vuln':return (ru?`${t('elem')[v]} ${x} (уязвим)`:`${t('elem')[v]} ${x} (vulnerable)`);
    case 'res':return (ru?`${t('elem')[v]} ${x} (сопротивление)`:`${t('elem')[v]} ${x} (resistant)`);
    case 'immUnholy':return ru?'×0 иммунитет к нечестивой магии':'×0 immune to unholy';
    case 'sturdy':return ru?`${x} крепкий`:`${x} sturdy`;
    case 'intang':return ru?`${x} неосязаемый`:`${x} intangible`;
    case 'blockR':return ru?`${x} щит против дальних атак`:`${x} blocks ranged`;
    case 'blockBroken':return ru?'щит сломан':'shield broken';
    case 'twice':return ru?`${x} бьёт дважды`:`${x} hits twice`;
  }
  return code;
}
function chipsFor(why,incoming){
  return why.map(([c,f])=>{const good=incoming?f<1:f>1;const cls=f===1?'inf':good?'up':'dn';return `<span class="tag ${cls}">${esc(reasonTxt(c,f))}</span>`}).join('');
}
function noteChips(notes){
  const ru=S.lang==='ru';
  const L={vamp:ru?'вампиры':'vampiric',unleash:ru?'одиночка':'unleashed',endurance:ru?'стойкость':'endurance',inspired:ru?'воодушевлён':'inspired',invigorated:ru?'бодрость':'invigorated',intangible:ru?'неосязаем (проводник)':'intangible (guide)',empFire:ru?'бьёт огнём (шаманка рядом)':'deals fire (shaman)',empLight:ru?'бьёт молнией (поборник рядом)':'deals lightning (zealot)',siphoned:ru?'иссушён':'siphoned'};
  return notes.map(([k,f])=>`<span class="tag ${k==='siphoned'?'dn':'up'}">${esc(L[k]||k)}${f!==1?' ×'+fmt(f,1):''}</span>`).join('');
}
function dazeChips(me,en,myRow,enRow){
  const ru=S.lang==='ru',o=[];
  const near=myRow===0||true;
  if(me.props.includes('dazeNear')&&!en.props.includes('unstop'))o.push(`<span class="tag up">${ru?'оцепеняет врага':'dazes enemy'}</span>`);
  if(me.props.includes('dazeFar')&&!en.props.includes('unstop')&&enRow===1)o.push(`<span class="tag up">${ru?'оцепеняет задний ряд':'dazes back row'}</span>`);
  if(en.props.includes('dazeNear')&&!me.props.includes('unstop'))o.push(`<span class="tag dn">${ru?'враг оцепеняет':'enemy dazes you'}</span>`);
  if(en.props.includes('dazeFar')&&!me.props.includes('unstop')&&myRow===1)o.push(`<span class="tag dn">${ru?'враг оцепеняет тыл':'enemy dazes back row'}</span>`);
  return o.join('');
}
function verdict(r){
  if(Math.abs(r.score)<0.02)return `<b>${t('draw')}</b> · ${S.lang==='ru'?'обе стороны':'both keep'} ${pct(r.aFrac)}`;
  const w=r.win[0]==='A',pts=r.win.endsWith('~');
  const head=w?`<b class="w">${t('wins')}</b>`:`<b class="l">${t('loses')}</b>`;
  const tail=w?`${t('left')} ${pct(r.aFrac)}`:`${t('enLeft')} ${pct(r.bFrac)}`;
  return `${head}${pts?' ('+t('byPts')+')':''} · ${tail}`;
}
function barHTML(score){const v=Math.max(-1,Math.min(1,score));return `<div class="bar">${v>=0?`<i class="p" style="width:${v*50}%"></i>`:`<i class="n" style="width:${-v*50}%"></i>`}</div>`}

// ---------------- picker ----------------
const dlg=$('#dlg');let pickCb=null,pickList=null;
function openPicker(list,cb){
  pickCb=cb;pickList=list;$('#dlgQ').value='';$('#dlgQ').placeholder=t('search');renderPicker();dlg.showModal();$('#dlgQ').focus();
}
function renderPicker(){
  const q=$('#dlgQ').value.trim().toLowerCase();
  const order=['ezo','mar','kar','neu','two','san'];let h='';
  for(const f of order){
    const us=pickList.filter(u=>u.fac===f&&(!q||u.en.toLowerCase().includes(q)||u.ru.toLowerCase().includes(q)));
    if(!us.length)continue;
    h+=`<h4>${t('fac')[f]}</h4><div class="pgrid">`+us.map(u=>`<button data-id="${u.id}">${img(u)}${uName(u)}</button>`).join('')+'</div>';
  }
  $('#dlgB').innerHTML=h||`<p class="note">—</p>`;
}
$('#dlgQ').addEventListener('input',renderPicker);
$('#dlgClose').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('#dlgB').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;dlg.close();pickCb&&pickCb(b.dataset.id)});

// ---------------- tab 1 ----------------
let oneAll=false;
function renderOne(){
  const el=$('#p-one');
  const en=S.one&&UNIT[S.one];
  let h=`<h2>${t('oneH')}</h2><p class="lead">${t('oneLead')}</p><div class="box"><div class="row">
    <button class="pick" id="onePick">${en?img(en)+uName(en)+' '+facChip(en):`<span class="btn">${t('pickEnemy')}</span>`}</button>
    <span>${t('enemyRow')}</span><div class="seg" id="oneRow">${['auto','front','back'].map(v=>`<button data-v="${v}" aria-pressed="${S.oneRow===v}">${t(v)}</button>`).join('')}</div>
  </div>${en?`<div style="margin-top:10px">${unitFacts(en)}</div>`:''}</div>`;
  if(en){
    const enRow=S.oneRow==='front'?0:S.oneRow==='back'?1:(en.kind==='r'?1:0);
    const P=1000;
    const res=candidates().filter(u=>u.kind!=='r').map(u=>{const r=SIM.duel(u.id,en.id,enRow,P);return {u,r}}).sort((a,b)=>b.r.score-a.r.score);
    const sup=candidates().map(u=>{const r=SIM.support(u.id,en.id,enRow,P);return {u,r}}).sort((a,b)=>b.r.score-a.r.score);
    const item=(x,i)=>{
      const me=x.r.A[4]&&x.r.A[4].u.id===x.u.id?x.r.A[4]:x.r.A.find(Boolean),foe=x.r.B.find(Boolean);
      const out=SIM.mult(me,foe,false),inc=SIM.mult(foe,me,false);
      const outBroken=me.u.props.includes('breakS')&&me.r===0&&foe.r===0;
      const o2=outBroken?SIM.mult(me,foe,true):out;
      return `<div class="ritem"><div class="rk">${i+1}</div>${img(x.u)}<div>${uName(x.u)}<div>${facChip(x.u)} <span class="note">${kindTxt(x.u)}</span></div></div>
      <div class="out">${x.sup?`<div class="bar"><i class="p" style="left:0;width:${(1-x.r.bFrac)*100}%"></i></div>`:barHTML(x.r.score)}<div class="verdict">${x.sup?`${S.lang==='ru'?'враг теряет':'enemy loses'} ${pct(1-x.r.bFrac)}`:verdict(x.r)}</div>${x.sup?'':`<div class="note">${t('rowBest')} ${x.r.myRow?t('rowB'):t('rowF')}</div>`}${x.sup&&x.r.A[0].notes.length?`<div><span class="note">${S.lang==='ru'?'строю':'to the line'}:</span> ${noteChips(x.r.A[0].notes)}</div>`:''}</div>
      <div class="why">${o2.why.length?`<div><span class="note">${t('outDmg')}:</span> ${chipsFor(o2.why,false)}</div>`:''}${inc.why.length?`<div><span class="note">${t('inDmg')}:</span> ${chipsFor(inc.why,true)}</div>`:''}<div>${dazeChips(x.u,en,x.r.myRow,enRow)}</div>
      <div class="note">${S.lang==='ru'?'на 1 Power':'per Power'}: ${S.lang==='ru'?'жизнь':'life'} ${fmt(x.u.life/x.u.power)} · ${S.lang==='ru'?'урон':'dmg'} ${fmt(x.u.dmg/x.u.power,1)}</div></div></div>`;
    };
    sup.forEach(x=>x.sup=true);
    const N=oneAll?99:8;
    h+=`<h3>${t('bestFront')}</h3><p class="note">${t('bestFrontN')}</p><div class="res">${res.slice(0,N).map(item).join('')}</div>`;
    h+=`<h3>${t('bestBack')}</h3><p class="note">${t('bestBackN')}</p><div class="res">${sup.slice(0,N).map(item).join('')}</div>`;
    h+=`<p><button class="btn ghost" id="oneMore">${oneAll?t('showLess'):t('showAll')}</button></p>`;
    if(!oneAll&&res.length>12){h+=`<h3>${t('worst')}</h3><p class="note">${t('worstN')}</p><div class="res">${res.slice(-4).reverse().map((x,i)=>item(x,res.length-1-i)).join('')}</div>`}
  }
  el.innerHTML=h;
  $('#onePick').onclick=()=>openPicker(UNITS,id=>{S.one=id;save();renderOne()});
  el.querySelectorAll('#oneRow button').forEach(b=>b.onclick=()=>{S.oneRow=b.dataset.v;save();renderOne()});
  const m=$('#oneMore');if(m)m.onclick=()=>{oneAll=!oneAll;renderOne()};
}
function unitFacts(u){
  const ru=S.lang==='ru';
  const tags=u.tags.map(x=>`<span class="tag">${t('tags')[x]}</span>`).join('');
  const w=u.vuln.map(e=>`<span class="tag dn">${ru?'уязвим: ':'weak: '}${t('elem')[e]}${u.assumed.includes('vuln:'+e)?' *':''}</span>`).join('');
  const r=u.res.map(e=>`<span class="tag up">${ru?'сопротивление: ':'resists: '}${t('elem')[e]}</span>`).join('');
  return `<div class="note">${kindTxt(u)} · Power ${u.power} · ${ru?'жизнь':'life'} ${fmt(u.life)} · ${ru?'урон':'damage'} ${u.dmg}${u.gold?` · ${fmt(u.gold)} ${ru?'золота':'gold'}`:''}</div><div>${tags}${w}${r}${u.props.map(p=>propChip(p,u)).join('')}</div>`;
}

// ---------------- boards ----------------
const usableCells=()=>S.siege?[0,1,2,3,4,5,7]:[0,1,2,3,4,5,6,7];
function enemySide(){
  const n=S.enemy.filter(Boolean).length;const pw=n?S.enPow/n:0;
  return S.enemy.map(id=>id?{id,pow:pw}:null);
}
function cellHTML(x,i,kind,editable,stacks){
  if(x==='treb')return `<div class="cell treb">${t('treb')}</div>`;
  if(!x)return `<div class="cell ${kind}${editable?'':' ro'}" data-i="${i}">${editable?`<span class="note">${t('add')}</span>`:''}</div>`;
  const u=UNIT[x.id],s=stacks&&stacks[i];
  const hp=s?`<div class="hp"><i style="width:${Math.max(0,s.hp/s.max*100)}%"></i></div>`:'';
  return `<div class="cell full ${kind}${editable?'':' ro'}" data-i="${i}" title="${esc(u.en)}">${editable?`<button class="x" data-x="${i}" aria-label="remove">×</button>`:''}${img(u)}<div class="nm">${esc(nm(u))}</div><div class="pw">${fmt(x.pow)} Power</div>${hp}</div>`;
}
function boardHTML(enemy,my,opt){
  opt=opt||{};
  const rowE=r=>`<div class="grid4">${[0,1,2,3].map(c=>cellHTML(enemy[r*4+c],r*4+c,'en',opt.editE,opt.stE)).join('')}</div>`;
  const rowM=r=>`<div class="grid4">${[0,1,2,3].map(c=>cellHTML(my?my[r*4+c]:null,r*4+c,'my',opt.editM,opt.stM)).join('')}</div>`;
  return `<div class="boards" ${opt.id?`id="${opt.id}"`:''}>
   <div class="side-lbl"><span>${t('enemyBoard')}</span><span>${t('backRow')}</span></div>${rowE(1)}${rowE(0)}
   <div class="front">${t('frontLine')}</div>
   ${my?`${rowM(0)}${rowM(1)}<div class="side-lbl"><span>${t('myBoard')}</span><span>${t('backRow')}</span></div>`:''}</div>`;
}
function bindEnemyEditor(root,rerender){
  root.querySelectorAll('.cell.en').forEach(c=>c.addEventListener('click',e=>{
    if(e.target.closest('[data-x]'))return;
    const i=+c.dataset.i;openPicker(UNITS,id=>{S.enemy[i]=id;save();rerender()});
  }));
  root.querySelectorAll('.cell.en [data-x]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();S.enemy[+b.dataset.x]=null;save();rerender()}));
}
function myBoardFrom(board){const b=board.slice();if(S.siege)b[6]='treb';return b}
function summaryHTML(r){
  return `<div class="summary"><span class="big">${verdict(r)}</span><span class="note">${t('result')} · ${S.lang==='ru'?'у вас':'you'} ${pct(r.aFrac)} · ${S.lang==='ru'?'у врага':'enemy'} ${pct(r.bFrac)}</span></div>`;
}
// explain each placed troop: main target and main attacker
function explainHTML(res,board){
  const A=res.A,B=res.B,log=res.log;let h='<div class="res">';
  const order=[0,1,2,3,4,5,6,7].filter(i=>A[i]);
  order.forEach((i,n)=>{
    const s=A[i];let bt=null,bv=0,at=null,av=0;
    for(const [k,v] of log){const m=k.match(/^(\d)>(\d)([AB])$/);if(!m)continue;
      if(m[3]==='A'&&+m[1]===i&&v>bv){bv=v;bt=B[+m[2]]}
      if(m[3]==='B'&&+m[2]===i&&v>av){av=v;at=B[+m[1]]}}
    const [r,c]=SIM.rc(i);
    const pos=`${r?t('backRow'):t('frontRow')}, ${S.lang==='ru'?'колонка':'column'} ${c+1}`;
    const out=bt?SIM.mult(s,bt,false):null,inc=at?SIM.mult(at,s,false):null;
    h+=`<div class="ritem"><div class="rk">${n+1}</div>${img(s.u)}<div>${uName(s.u)}<div>${facChip(s.u)} <span class="note">${pos}</span></div><div class="note">${fmt(s.pow)} Power ≈ ${fmt(s.cnt)} ${S.lang==='ru'?'шт.':'units'}</div></div>
    <div class="out"><div class="hp" style="height:6px;background:#2a1b17;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;background:var(--good);width:${Math.max(0,s.hp/s.max*100)}%"></i></div><div class="note">${S.lang==='ru'?'выживает':'survives'} ${pct(Math.max(0,s.hp/s.max))}</div>${noteChips(s.notes)}</div>
    <div class="why">${bt?`<div><span class="note">${t('hits')}:</span> <b>${esc(nm(bt.u))}</b> ${chipsFor(out.why,false)}</div>`:''}${at?`<div><span class="note">${t('takes')}:</span> <b>${esc(nm(at.u))}</b> ${chipsFor(inc.why,true)}</div>`:''}</div></div>`;
  });
  return h+'</div>';
}
function powInputs(withMy){
  return `<label class="ck">${t('enPow')} <input class="num" type="number" min="0" step="500" id="enPow" value="${S.enPow}"></label>
  ${withMy?`<label class="ck">${t('myPow')} <input class="num" type="number" min="0" step="500" id="myPow" value="${S.myPow}"></label>`:''}
  <label class="ck"><input type="checkbox" id="siege" ${S.siege?'checked':''}>${t('siege')}</label>`;
}
function bindPow(root,rerender){
  const e=root.querySelector('#enPow');if(e)e.onchange=()=>{S.enPow=Math.max(0,+e.value||0);save();rerender&&rerender()};
  const m=root.querySelector('#myPow');if(m)m.onchange=()=>{S.myPow=Math.max(0,+m.value||0);save()};
  const g=root.querySelector('#siege');if(g)g.onchange=()=>{S.siege=g.checked;save();rerender&&rerender()};
}
const EXAMPLES={vamp:['blood_horde','bb_soldier','wyvern','blood_army','bb_archer','bb_officer','winged','bb_axe'],azak:['azak_mauler','lm_brute','osseodon','azak_spear','shaman_kin','azak_shaman','wardrum','gem_sniper']}; // 0-3 front, 4-7 back

// ---------------- tab 2 ----------------
let boardRes=null;
function renderBoard(){
  const el=$('#p-board');
  const myB=boardRes?myBoardFrom(boardRes.board):(S.siege?myBoardFrom(Array(8).fill(null)):Array(8).fill(null));
  let h=`<h2>${t('boardH')}</h2><p class="lead">${t('boardLead')}</p>
  <div class="box"><div class="row">${powInputs(true)}<label class="ck"><input type="checkbox" id="uniq" ${S.unique?'checked':''}>${t('unique')}</label></div>
  <div class="row" style="margin-top:10px"><button class="btn" id="go">${t('optimise')}</button><button class="btn ghost" id="clr">${t('clear')}</button><button class="btn ghost" data-ex="azak">${t('exAzak')}</button><button class="btn ghost" data-ex="vamp">${t('example')}</button><span id="st" class="note"></span></div></div>
  <div class="cols2"><div>${boardHTML(enemySide(),myB,{editE:true,stE:boardRes&&boardRes.res.B,stM:boardRes&&boardRes.res.A})}</div><div>${boardRes?summaryHTML(boardRes.res):''}<p class="note">${t('cellPow')}: ${S.lang==='ru'?'враг':'enemy'} ${fmt(S.enemy.filter(Boolean).length?S.enPow/S.enemy.filter(Boolean).length:0)} · ${S.lang==='ru'?'вы':'you'} ${fmt(S.myPow/usableCells().length)}</p></div></div><div id="bOut">${boardRes?boardOut():''}</div>`;
  el.innerHTML=h;
  bindEnemyEditor(el,()=>{boardRes=null;renderBoard()});
  bindPow(el,()=>{boardRes=null;renderBoard()});
  $('#uniq').onchange=e=>{S.unique=e.target.checked;save()};
  $('#clr').onclick=()=>{S.enemy=Array(8).fill(null);boardRes=null;save();renderBoard()};
  el.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{S.enemy=EXAMPLES[b.dataset.ex].slice();boardRes=null;save();renderBoard()});
  $('#go').onclick=()=>{
    if(!S.enemy.some(Boolean)){$('#st').textContent=t('emptyEnemy');return}
    $('#st').innerHTML=`<span class="spin"></span> ${t('running')}`;
    setTimeout(()=>{
      const cells=usableCells(),pw=S.myPow/cells.length;
      const cands=candidates().map(u=>({id:u.id,pow:pw}));
      boardRes=SIM.optimise(cands,cells,enemySide(),{unique:S.unique,base:myBoardFrom(Array(8).fill(null))});
      renderBoard();
    },30);
  };
}
function boardOut(){
  const r=boardRes.res;
  let h=`<h3>${t('recruit')}</h3>`+explainHTML(r,boardRes.board);
  // per enemy cell counters
  const cands=candidates();
  h+=`<h3>${t('perCell')}</h3><div class="res">`;
  S.enemy.forEach((id,i)=>{if(!id)return;const en=UNIT[id];
    const top=cands.map(u=>({u,r:SIM.duel(u.id,id,i>>2,1000)})).sort((a,b)=>b.r.score-a.r.score).slice(0,3);
    h+=`<div class="box" style="margin:0"><div class="row">${img(en)}${uName(en)}<span class="note">${(i>>2)?t('backRow'):t('frontRow')}, ${S.lang==='ru'?'колонка':'column'} ${(i&3)+1}</span></div><div style="margin-top:6px">${top.map(x=>`<span class="tag ${x.r.score>0?'up':'dn'}" style="font-size:13.5px">${esc(nm(x.u))} · ${x.r.score>0?(S.lang==='ru'?'остаётся ':'keeps ')+pct(x.r.aFrac):t('loses')}</span>`).join(' ')}</div></div>`;
  });
  return h+'</div>';
}

// ---------------- tab 3 ----------------
let poolRes=null;
function poolSide(){return Object.entries(S.pool).filter(([id,n])=>UNIT[id]&&n>0).map(([id,n])=>({id,pow:n*UNIT[id].power}))}
function renderPool(){
  const el=$('#p-pool');
  const cands=candidates();
  const mine=poolSide(),tot=mine.reduce((s,x)=>s+x.pow,0);
  const myB=poolRes?myBoardFrom(poolRes.board):(S.siege?myBoardFrom(Array(8).fill(null)):Array(8).fill(null));
  let h=`<h2>${t('poolH')}</h2><p class="lead">${t('poolLead')}</p>
  <div class="box"><div class="row">${powInputs(false)}<button class="btn ghost" id="eqm">${t('enPow')} ${t('eqMine')}</button><b>${t('poolTotal')}: <span id="ptot">${fmt(tot)}</span></b></div>
  <div class="row" style="margin-top:10px"><button class="btn" id="go2">${t('arrange')}</button><button class="btn ghost" id="pclr">${t('clear')}</button><span id="st2" class="note"></span></div></div>
  <div class="pool">${cands.map(u=>{const n=S.pool[u.id]||0;return `<div class="pi ${n>0?'on':''}">${img(u)}${uName(u)}<input class="num" type="number" min="0" step="1" data-id="${u.id}" value="${n||''}" placeholder="${t('count')}" title="Power ${u.power} / 1"></div>`}).join('')}</div>
  <div class="cols2" style="margin-top:18px"><div>${boardHTML(enemySide(),myB,{editE:true,stE:poolRes&&poolRes.res.B,stM:poolRes&&poolRes.res.A})}</div><div>${poolRes?summaryHTML(poolRes.res):''}</div></div>${poolRes?poolOut():''}`;
  el.innerHTML=h;
  bindEnemyEditor(el,()=>{poolRes=null;renderPool()});
  bindPow(el,()=>{poolRes=null;renderPool()});
  el.querySelectorAll('.pool input').forEach(inp=>inp.onchange=()=>{const v=Math.max(0,Math.floor(+inp.value||0));if(v)S.pool[inp.dataset.id]=v;else delete S.pool[inp.dataset.id];save();poolRes=null;renderPool()});
  $('#eqm').onclick=()=>{S.enPow=poolSide().reduce((s,x)=>s+x.pow,0);save();poolRes=null;renderPool()};
  $('#pclr').onclick=()=>{S.pool={};save();poolRes=null;renderPool()};
  $('#go2').onclick=()=>{
    const mine=poolSide();
    if(!S.enemy.some(Boolean)){$('#st2').textContent=t('emptyEnemy');return}
    if(!mine.length){$('#st2').textContent=t('poolEmpty');return}
    $('#st2').innerHTML=`<span class="spin"></span> ${t('running')}`;
    setTimeout(()=>{
      const cells=usableCells(),en=enemySide();
      poolRes=SIM.optimise(mine,cells,en,{unique:true,allowEmpty:true,base:myBoardFrom(Array(8).fill(null))});
      // what to add: one new troop at average cell power, tried in every cell (empty or replacing)
      const avg=mine.reduce((s,x)=>s+x.pow,0)/Math.min(mine.length,cells.length);
      const have=new Set(mine.map(x=>x.id)),base=poolRes.score,sug=[];
      for(const u of candidates()){if(have.has(u.id))continue;let best=-9,bi=-1;
        for(const i of cells){const b=poolRes.board.slice();b[i]={id:u.id,pow:avg};const s=SIM.simulate(b,en).score;if(s>best){best=s;bi=i}}
        if(best>base+0.005)sug.push({u,d:best-base,i:bi});}
      poolRes.buy=sug.sort((a,b)=>b.d-a.d).slice(0,5);
      renderPool();
    },30);
  };
}
function poolOut(){
  const r=poolRes.res;
  let h=`<h3>${t('placement')}</h3>`+explainHTML(r,poolRes.board);
  const placed=new Set(poolRes.board.filter(x=>x&&x!=='treb').map(x=>x.id));
  const left=poolSide().filter(x=>!placed.has(x.id));
  if(left.length)h+=`<h3>${t('notUsed')}</h3><div>${left.map(x=>`<span class="tag inf">${esc(nm(UNIT[x.id]))} · ${fmt(x.pow)}</span>`).join(' ')}</div>`;
  if(poolRes.buy&&poolRes.buy.length){
    h+=`<h3>${t('buy')}</h3><p class="note">${t('buyLead')}</p><div class="res">`+poolRes.buy.map((x,n)=>{const [rr,c]=SIM.rc(x.i);return `<div class="ritem" style="grid-template-columns:30px 48px minmax(0,1fr) auto"><div class="rk">${n+1}</div>${img(x.u)}<div>${uName(x.u)}${facChip(x.u)} <span class="note">${rr?t('backRow'):t('frontRow')}, ${S.lang==='ru'?'колонка':'column'} ${c+1}</span></div><span class="tag up">+${fmt(x.d*100)}</span></div>`}).join('')+'</div>';
  }
  return h;
}

// ---------------- tab 4 ----------------
function renderRef(){
  const el=$('#p-ref');const th=t('th');
  let list=S.refMine?candidates():UNITS.slice();
  const key={name:u=>nm(u),fac:u=>u.fac,kind:u=>u.kind,power:u=>u.power,life:u=>u.life,dmg:u=>u.dmg*(u.props.includes('twice')?2:1),lpp:u=>u.life/u.power,dpp:u=>u.dmg*(u.props.includes('twice')?2:1)/u.power,gold:u=>u.gold}[S.refSort]||(u=>u.power);
  list.sort((a,b)=>{const x=key(a),y=key(b);return (x>y?1:x<y?-1:0)*S.refDir});
  const ru=S.lang==='ru';
  const srcTxt=u=>{let s=u.src?esc(u.src):'';if(u.up)s+=(s?' · ':'')+t('upgrade')+' '+esc(nm(UNIT[u.up]));if(!s&&u.gold)s=ru?'найм за золото':'hire for gold';return s||'—'};
  el.innerHTML=`<h2>${t('tabRef')}</h2><p class="lead">${ru?'Все 77 войск. Клик по заголовку — сортировка. «Урон» у войск с «Бьёт дважды» удвоен в колонке «Урон/Power». * — допущение: ни один источник не указывает.':'All 77 troops. Click a header to sort. Dmg/Power is doubled for Hits Twice. * — assumption, no source lists it.'}</p>
  <div class="row" style="margin-bottom:10px"><label class="ck"><input type="checkbox" id="refMine" ${S.refMine?'checked':''}>${t('onlyMine')}</label></div>
  <div class="scroll"><table class="t"><thead><tr>${['img','name','fac','kind','power','life','dmg','lpp','dpp','gold','weak','res','props','src'].map(k=>`<th data-k="${k}">${th[k]}${S.refSort===k?(S.refDir>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>
  ${list.map(u=>`<tr><td>${img(u)}</td><td>${uName(u)}<div>${u.tags.map(x=>`<span class="tag">${t('tags')[x]}</span>`).join('')}</div></td><td>${facChip(u)}</td><td>${kindTxt(u)}</td>
  <td class="n">${u.power}</td><td class="n">${fmt(u.life)}</td><td class="n">${u.dmg}</td><td class="n">${fmt(u.life/u.power)}</td><td class="n">${fmt(u.dmg*(u.props.includes('twice')?2:1)/u.power,1)}</td><td class="n">${u.gold?fmt(u.gold):'—'}</td>
  <td>${u.vuln.map(e=>elemSpan(e)+(u.assumed.includes('vuln:'+e)?' *':'')).join(', ')||'—'}</td><td>${u.res.map(elemSpan).join(', ')||'—'}</td><td>${u.props.map(p=>propChip(p,u)).join('')||'—'}</td><td class="note">${srcTxt(u)}</td></tr>`).join('')}
  </tbody></table></div>`;
  el.querySelectorAll('th[data-k]').forEach(h=>h.onclick=()=>{const k=h.dataset.k;if(k==='img'||k==='weak'||k==='res'||k==='props'||k==='src')return;if(S.refSort===k)S.refDir*=-1;else{S.refSort=k;S.refDir=['name','fac','kind'].includes(k)?1:-1}save();renderRef()});
  $('#refMine').onchange=e=>{S.refMine=e.target.checked;save();renderRef()};
}

// ---------------- tab 5 ----------------
function renderHow(){
  const el=$('#p-how');
  if(S.lang==='en'){el.innerHTML=`<h2>How it works</h2>
  <h3>Game rules (from game data)</h3><ul>
  <li>Board: 2 rows × 4 cells per side. Enemy is always 2×4. In a castle siege your back-row cell 3 holds the trebuchet. One troop type per cell; placements hold roughly equal Power.</li>
  <li><b>Effective against X</b>: 100% more damage to Humans / Beasts / Undead / Gargantuan / Lightweight.</li>
  <li><b>Fire / Cold / Lightning damage</b>: 100% more to troops Vulnerable to it, 50% less to troops Resistant. Nearly all humans are vulnerable to fire, beasts to lightning; only Ancestral Channeler/Guide are vulnerable to cold.</li>
  <li><b>Blocks Ranged Attacks</b>: 75% less damage from ranged troops. <b>Breaks Shields</b>: adjacent enemies cannot block. Thrown weapons count as melee, so shields do not stop them.</li>
  <li><b>Sturdy</b> −50%, <b>Intangible</b> −90% physical damage taken. <b>Hits Twice</b> doubles damage.</li>
  <li>Adjacent = directly in front, behind, left or right. Aligned = anywhere on the same row or column. Endurance +50% life (adjacent), Inspired +50% damage (aligned), Invigorated +100% damage (ally in front), Siphoned −50% life (enemies in the archer's column), Vampiric +20% per other vampiric placement, Unleashed ×2 with no adjacent allies.</li></ul>
  <h3>Model (our assumptions)</h3><ul>
  <li>Battle is simulated in small time steps. Each cell is a stack: count = cell Power ÷ troop Power; damage scales with survivors.</li>
  <li>Troops hit the nearest enemy in their own column, front row first; then neighbouring columns. Targets Back Line hits the back row first. Back-row melee waits until the front cell of its column falls; ranged and thrown attack from the back.</li>
  <li>Daze: dazed troops act at 50% rate (Noxious = facing front troops, Stupefying = back-row troops in the column). Healers restore 50% of their damage to adjacent allies. Rebirth revives once at 50% life. Shaman/Zealot turn adjacent melee damage into fire/lightning.</li>
  <li>The forecast compares surviving Power fractions. The player's own fighting, corpse effects, siege gates and troop ranks are not modelled.</li></ul>`;return}
  el.innerHTML=`<h2>Как считается</h2>
  <h3>Правила игры (из данных игры)</h3><ul>
  <li>Поле: 2 ряда по 4 клетки у каждой стороны. У врага всегда 2×4. При осаде замка в 3-й клетке вашего заднего ряда стоит требушет, войскам остаётся 7 клеток. В клетку ставится один тип войск, Power в клетках примерно равный.</li>
  <li><span class="k">Эффективен против X</span>: +100% урона по людям, зверям, нежити, исполинам (Gargantuan) или легковесным (Lightweight).</li>
  <li><span class="k">Урон огнём / холодом / молнией</span>: +100% по уязвимым к этой стихии, −50% по сопротивляющимся. Почти все люди уязвимы к огню, почти все звери — к молнии. К холоду уязвимы только «Шаман предков» и «Проводник предков». Вампиры Sanguar и родичи (Kin) ни к чему не уязвимы.</li>
  <li><span class="k">Блок дальних атак</span>: −75% урона от дальнего боя. <span class="k">Ломает щиты</span>: соседние враги не блокируют. Метательное оружие считается ближним боем, поэтому щиты его не блокируют.</li>
  <li><span class="k">Крепкий</span>: −50% физического урона. <span class="k">Неосязаемый</span>: −90% физического урона, стихии проходят полностью. <span class="k">Бьёт дважды</span>: урон ×2.</li>
  <li>«Соседние» — клетки спереди, сзади, слева и справа. «На линии» — весь ряд и вся колонка. Эффекты:
    <ul>
      <li>Стойкость: +50% жизни соседям.</li>
      <li>Воодушевление: +50% урона союзникам на линии.</li>
      <li>Бодрость: +100% урона союзнику спереди.</li>
      <li>Иссушение: −50% жизни врагам в колонке лучника.</li>
      <li>Вампир: +20% за каждую другую вампирскую клетку.</li>
      <li>Одиночка: ×2, если рядом нет союзников.</li>
    </ul>
  </li>
  <li>Русские названия свойств — наш перевод, в игре могут называться иначе. Названия войск — из русской версии игры (poe2db/ru).</li></ul>
  <h3>Модель боя (наши допущения — проверяйте в игре)</h3><ul>
  <li>Бой считается мелкими шагами по времени. Клетка — это отряд: число бойцов = Power клетки ÷ Power войска. Урон отряда падает вместе с числом выживших.</li>
  <li>Каждый бьёт ближайшего врага в своей колонке: сначала передний ряд, потом задний, потом соседние колонки. «Бьёт по тылу» начинает с заднего ряда. Ближний бой из заднего ряда ждёт, пока не падёт передняя клетка его колонки. Дальний бой и метатели бьют из заднего ряда сразу.</li>
  <li>Оцепенение: цель действует вдвое реже. «Вблизи» действует на передний ряд напротив, «вдали» — на задний ряд в колонке.</li>
  <li>Лекари восстанавливают соседям 50% своего урона. Возрождение срабатывает один раз и возвращает 50% жизни. Шаманка и поборник переводят урон соседей ближнего боя в огонь или молнию.</li>
  <li>Прогноз сравнивает, какая доля Power выжила у каждой стороны. Не учтены: ваш персонаж (в игре вы сами добиваете тыл врага), взрывы и подъём трупов, ворота при осаде, ранги войск.</li>
  <li>Две уязвимости помечены * — их нет ни в одном источнике, они взяты по аналогии: «Фаридунская пронзательница» уязвима к огню, как другие фаридунцы-люди; «Змея-ворожея» уязвима к молнии, как «Змеиная соплеменница». То, что «Каменит-снайпер» бьёт по тылу, взято из описания войска.</li></ul>`;
}

// ---------------- shell ----------------
function applyStatic(){
  document.documentElement.lang=S.lang;
  document.querySelectorAll('[data-t]').forEach(e=>{e.innerHTML=t(e.dataset.t)});
  document.title=t('title')+' · PoE2';
  document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.lang));
  document.querySelectorAll('#faction button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.fac));
  $('#optNeu').checked=S.neu;$('#optSan').checked=S.san;$('#optTwo').checked=S.two;
}
function showTab(){
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===S.tab));
  document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!=='p-'+S.tab);
  ({one:renderOne,board:renderBoard,pool:renderPool,ref:renderRef,how:renderHow})[S.tab]();
}
function rerenderAll(){applyStatic();showTab()}
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{S.lang=b.dataset.v;save();rerenderAll()});
document.querySelectorAll('#faction button').forEach(b=>b.onclick=()=>{S.fac=b.dataset.v;boardRes=poolRes=null;save();rerenderAll()});
for(const [id,k] of [['optNeu','neu'],['optSan','san'],['optTwo','two']])$('#'+id).onchange=e=>{S[k]=e.target.checked;boardRes=poolRes=null;save();showTab()};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;save();showTab()});
rerenderAll();
})();
