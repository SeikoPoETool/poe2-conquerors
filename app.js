(function(){
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ================= texts =================
const T={ru:{
title:'Conquerors of Wraeclast — подбор войск',
subtitle:'Path of Exile 2 · лига 1.0. Выберите вражеские войска — сайт подскажет, кого против них ставить и как расставить армию.',
myFaction:'Моя крепость:',allFac:'Все',showAll:'показывать все 77 войск (и те, что есть только у врага)',
availNote:'Доступны: все войска с ценой Atlas (их можно найти в мире за золото) и улучшения вашей фракции из крепости.',
tabOne:'Контра на войско',tabBoard:'Доска врага → найм',tabPool:'Мои войска → расстановка',tabRef:'Справочник',tabHow:'Как считается',
footer:'Данные: <a href="https://poe2db.tw/us/Conquerors_of_Wraeclast_league">poe2db</a> (статы, русские названия, портреты) и <a href="https://metabot.gg/en/path-of-exile-2/1-0/conquerors-of-wraeclast">metabot.gg</a> (свойства и уязвимости из файлов клиента 1.0). Фанатский сайт, не связан с Grinding Gear Games.',
oneH:'Контра на одно вражеское войско',oneLead:'Кого ставить против одного вражеского войска. Сравнение при равном Power.',
pickEnemy:'Выбрать вражеское войско',enemyRow:'Враг стоит:',auto:'авто',front:'передний ряд',back:'задний ряд',
worst:'Худший выбор в передний ряд',worstN:'Эти войска в колонке напротив него теряют больше всего.',
bestFront:'Передний ряд: кто встанет напротив',bestFrontN:'Один на один в колонке. Полоса — насколько больше Power выживает у вас.',
bestBack:'Задний ряд: кто лучше поддержит',bestBackN:'Стоит за средним передним строем. Полоса — сколько Power теряет враг.',
showMore:'Показать всех',showLess:'Свернуть',
wins:'Побеждает',loses:'Проигрывает',draw:'Ничья',byPts:'по очкам',left:'у вас остаётся',enLeft:'у врага остаётся',
rowBest:'лучше в',rowF:'переднем ряду',rowB:'заднем ряду',outDmg:'Ваш урон',inDmg:'Урон по вам',
boardH:'Доска врага → кого вербовать',boardLead:'Клик по клетке — войско, число под ним — количество. Свою доску можно подобрать кнопкой или собрать руками.',
enemyBoard:'Армия врага',myBoard:'Ваша армия',frontLine:'ЛИНИЯ ФРОНТА',backRow:'задний ряд',frontRow:'передний ряд',col:'колонка',
enCell:'Power в клетке врага (по умолчанию)',myPow:'Ваш Power для подбора',siege:'Осада замка (требушет в 3-й клетке заднего ряда)',unique:'Один тип войск — одна клетка',
clearEn:'Очистить врага',clearMy:'Очистить мою доску',optimise:'Подобрать армию',arrange:'Расставить',running:'Считаю…',
emptyEnemy:'Поставьте хотя бы одно вражеское войско.',
recruit:'Ваши войска в бою',perCell:'Контры на каждую клетку врага',perCellN:'Лучшие доступные войска против каждой клетки один на один при равном Power.',hits:'бьёт',takes:'получает от',
result:'Прогноз боя',treb:'Требушет',add:'+ войско',total:'Всего',
poolH:'Мои войска → расстановка',poolLead:'Ваш резерв: добавьте войска и их количество. Лучшие 8 (при осаде 7) встанут против доски врага — она общая с соседней вкладкой.',
count:'кол-во',poolTotal:'Всего Power',buy:'Что докупить',buyLead:'Какое одно новое войско (с Power как у средней вашей клетки) сильнее всего улучшит бой:',notUsed:'Не вошли в расстановку',
poolEmpty:'Добавьте хотя бы одно своё войско.',addTroop:'Добавить войско',poolSearch:'Найти войско и добавить…',noPool:'Пока пусто: найдите войско в поиске выше.',
search:'Поиск по названию (RU/EN)…',onlyMine:'только доступные мне',reset:'Сбросить',any:'все',found:'найдено',
presets:'Пресеты',presetNone:'— пресет —',pSave:'Сохранить',pSaveAs:'Сохранить как…',pRename:'Переименовать',pDel:'Удалить',pName:'Название пресета:',pDelQ:'Удалить пресет',
th:{name:'Войско',fac:'Фракция',kind:'Атака',power:'Power',life:'Жизнь',dmg:'Урон',lpp:'Жизнь /P',dpp:'Урон /P',gold:'Золото',wr:'Слабость',props:'Свойства'},
fl:{fac:'Фракция',kind:'Атака',tag:'Тип',elem:'Стихия атаки',weak:'Уязвим к',prop:'Свойство'},
fac:{ezo:'Эзомиты',mar:'Маракеты',kar:'Каруи',neu:'Нейтральные',two:'Сумеречный Орден',san:'Sanguar'},
tags:{human:'Человек',beast:'Зверь',undead:'Нежить',garg:'Исполин',light:'Легковесный'},
tagsPl:{human:'людям',beast:'зверям',undead:'нежити',garg:'исполинам',light:'легковесным'},
kind:{m:'ближний',r:'дальний',t:'метательное'},
elem:{phys:'физ.',fire:'огонь',cold:'холод',light:'молния',unholy:'нечестивая'},
upgrade:'улучшение из',goldNote:'цена Atlas — можно найти в мире',enemyOnly:'только у врага',stronghold:'улучшение в крепости',
tip:{life:'Жизнь',dmg:'Урон',lpp:'Жизнь на 1 Power',dpp:'Урон на 1 Power',gold:'Цена Atlas',weak:'Уязвим',res:'Сопротивление',src:'Где взять',x2:'×2 удара'},
assumed:'* допущение: ни один источник не указывает',
shotBtn:'Со скриншота',shotEnemy:'Враг со скриншота',shotPool:'Резерв со скриншота',shotTitle:'Заполнить со скриншота',
shotHint:'Вставьте скриншот: Ctrl+V (в Windows снимок области — Win+Shift+S), перетащите файл сюда или нажмите, чтобы выбрать.',
shotTip:'Подойдёт окно миссии (Enemy Power, 2 ряда по 4) или окно Reserve Troops. Лучше снимать только область с войсками.',
shotWork:'Распознаю…',shotNone:'Не нашёл клетки с войсками. Снимите область поближе: только сетку с портретами.',
shotFound:'Найдено клеток',shotLow:'проверьте войско',shotLowN:'проверьте число',shotSum:'должно совпасть с Enemy Power в игре',shotFix:'Клик по названию — выбрать другое войско. Числа можно исправить.',
shotToEnemy:'Заполнить доску врага',shotToPool:'Записать в мой резерв',shotReplace:'заменить текущий резерв',shotAgain:'Другой скриншот',
shotPasteHint:'Ctrl+V — вставить скриншот',
},en:{
title:'Conquerors of Wraeclast — Troop Counters',
subtitle:'Path of Exile 2 · 1.0 league. Pick enemy troops and get the troops to field against them and how to place your army.',
myFaction:'My stronghold:',allFac:'All',showAll:'show all 77 troops (incl. enemy-only)',
availNote:'Available: every troop with an Atlas cost (can be found in the world for gold) plus your faction\'s stronghold upgrades.',
tabOne:'Counter one troop',tabBoard:'Enemy board → recruit',tabPool:'My troops → placement',tabRef:'Troop list',tabHow:'How it works',
footer:'Data: <a href="https://poe2db.tw/us/Conquerors_of_Wraeclast_league">poe2db</a> (stats, portraits) and <a href="https://metabot.gg/en/path-of-exile-2/1-0/conquerors-of-wraeclast">metabot.gg</a> (properties and weaknesses from the 1.0 client). Fan site, not affiliated with Grinding Gear Games.',
oneH:'Counter a single enemy troop',oneLead:'Pick an enemy troop. Candidates are compared at <b>equal Power</b> (as in game: placements hold roughly equal power).',
pickEnemy:'Pick enemy troop',enemyRow:'Enemy stands:',auto:'auto',front:'front row',back:'back row',
worst:'Worst front-row picks',worstN:'These lose most when facing it in its column.',
bestFront:'Front row: who should face it',bestFrontN:'Melee troop in the same column at equal Power. Bar = difference of surviving Power shares.',
bestBack:'Back row: best support',bestBackN:'Troop behind a reference front line (median melee stats). Ranked by how much Power the enemy loses.',
showMore:'Show all',showLess:'Show less',
wins:'Wins',loses:'Loses',draw:'Draw',byPts:'on points',left:'you keep',enLeft:'enemy keeps',
rowBest:'best in',rowF:'front row',rowB:'back row',outDmg:'Your damage',inDmg:'Damage to you',
boardH:'Enemy board → what to recruit',boardLead:'Build the enemy board: click a cell for the troop, type the count. "Build army" fills your board with the best troops. Your board is editable too (troops and counts); the forecast updates at once.',
enemyBoard:'Enemy army',myBoard:'Your army',frontLine:'FRONT LINE',backRow:'back row',frontRow:'front row',col:'column',
enCell:'Enemy Power per cell (default)',myPow:'Your Power for the pick',siege:'Castle siege (trebuchet in back row, cell 3)',unique:'One troop type per cell',
clearEn:'Clear enemy',clearMy:'Clear my board',optimise:'Build army',arrange:'Place troops',running:'Calculating…',
emptyEnemy:'Place at least one enemy troop.',
recruit:'Your troops in battle',perCell:'Counters for each enemy cell',perCellN:'Best available troops against each cell one-on-one at equal Power.',hits:'hits',takes:'hit by',
result:'Battle forecast',treb:'Trebuchet',add:'+ troop',total:'Total',
poolH:'My troops → placement',poolLead:'Add the troops you own and their counts (as in the reserve before battle). The site picks up to 8 (7 in a siege) types and places them against the enemy board, shared with the "Enemy board" tab.',
count:'count',poolTotal:'Total Power',buy:'What to add',buyLead:'Which single new troop (with Power of your average cell) improves the fight most:',notUsed:'Not placed',
poolEmpty:'Add at least one of your troops.',addTroop:'Add troop',poolSearch:'Find a troop to add…',noPool:'Empty: find a troop in the search above.',
search:'Search by name…',onlyMine:'only available to me',reset:'Reset',any:'any',found:'found',
presets:'Presets',presetNone:'— preset —',pSave:'Save',pSaveAs:'Save as…',pRename:'Rename',pDel:'Delete',pName:'Preset name:',pDelQ:'Delete preset',
th:{name:'Troop',fac:'Faction',kind:'Attack',power:'Power',life:'Life',dmg:'Dmg',lpp:'Life /P',dpp:'Dmg /P',gold:'Gold',wr:'Weakness',props:'Properties'},
fl:{fac:'Faction',kind:'Attack',tag:'Type',elem:'Attack element',weak:'Weak to',prop:'Property'},
fac:{ezo:'Ezomyte',mar:'Maraketh',kar:'Karui',neu:'Unaligned',two:'Twilight Order',san:'Sanguar'},
tags:{human:'Human',beast:'Beast',undead:'Undead',garg:'Gargantuan',light:'Lightweight'},
tagsPl:{human:'Humans',beast:'Beasts',undead:'Undead',garg:'Gargantuan',light:'Lightweight'},
kind:{m:'melee',r:'ranged',t:'thrown'},
elem:{phys:'phys.',fire:'fire',cold:'cold',light:'lightning',unholy:'unholy'},
upgrade:'upgrade of',goldNote:'Atlas cost — can be found in the world',enemyOnly:'enemy only',stronghold:'stronghold upgrade',
tip:{life:'Life',dmg:'Damage',lpp:'Life per Power',dpp:'Damage per Power',gold:'Atlas cost',weak:'Vulnerable',res:'Resistant',src:'Source',x2:'×2 hits'},
assumed:'* assumption: no source lists it',
shotBtn:'From screenshot',shotEnemy:'Enemy from screenshot',shotPool:'Reserve from screenshot',shotTitle:'Fill from a screenshot',
shotHint:'Paste a screenshot: Ctrl+V (Windows area capture — Win+Shift+S), drop a file here or click to choose one.',
shotTip:'Works with the mission window (Enemy Power, 2 rows of 4) or the Reserve Troops window. Capture just the troop grid if you can.',
shotWork:'Recognising…',shotNone:'No troop cells found. Capture a tighter area: just the grid with portraits.',
shotFound:'Cells found',shotLow:'check troop',shotLowN:'check count',shotSum:'should equal Enemy Power in game',shotFix:'Click a name to pick another troop. Counts are editable.',
shotToEnemy:'Fill the enemy board',shotToPool:'Save as my reserve',shotReplace:'replace the current reserve',shotAgain:'Another screenshot',
shotPasteHint:'Ctrl+V — paste a screenshot',
}};
const PROPS={ru:{
eff:['Эффективен против: ','+100% урона по этому типу'],blockR:['Блок дальних атак','−75% урона от дальних атак'],breakS:['Ломает щиты','соседние враги не могут блокировать'],
sturdy:['Крепкий','−50% физического урона'],intang:['Неосязаемый','−90% физического урона'],twice:['Бьёт дважды','наносит урон два раза'],
unstop:['Неудержимый','не попадает под оцепенение'],endur:['Стойкость соседям','соседние союзники: +50% жизни'],inspire:['Воодушевление по линии','союзники в ряду и колонке: +50% урона'],
invig:['Бодрость впереди','союзник спереди: +100% урона'],siphon:['Иссушающий выстрел','враги на линии: −50% жизни'],dazeNear:['Оцепенение вблизи','ближние враги не действуют'],
dazeFar:['Оцепенение вдали','дальние враги не действуют'],unleash:['Одиночка','+100% урона и жизни, если рядом нет союзников'],martyr:['Мученик','умирает в конце боя'],
undying:['Неумирающий','не выбывает из армии при смерти'],rebirth:['Возрождение соседей','соседние союзники возрождаются один раз'],regen:['Лечит соседей','соседние союзники восстанавливают жизнь'],
vamp:['Вампир','+20% урона и жизни за каждую другую вампирскую клетку'],immUnholy:['Иммунитет к нечестивой магии','не получает урон от нечестивой магии'],
empFire:['Огонь ближнему бою','соседние бойцы ближнего боя наносят урон огнём'],empLight:['Молния ближнему бою','соседние бойцы ближнего боя наносят урон молнией'],
backline:['Бьёт по тылу','целится в задний ряд врага'],spiritGuide:['Проводник духов','союзник спереди становится неосязаемым'],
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

// ================= state =================
const DEF={lang:'ru',fac:'ezo',showAll:false,tab:'one',one:null,oneRow:'auto',
  enemy:Array(8).fill(null),enCell:2500,myPow:20000,siege:false,unique:true,
  myB:Array(8).fill(null),poolB:Array(8).fill(null),pool:{},buy:[],
  presets:{pool:{},enemy:{}},cur:{pool:'',enemy:''},
  rf:{q:'',fac:'',kind:'',tag:'',elem:'',weak:'',prop:'',mine:false},refSort:'power',refDir:-1};
let S;
try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem('cow-v2')||'{}'))}catch(e){S=Object.assign({},DEF)}
const unitN=(id,pow)=>Math.max(1,Math.round(pow/UNIT[id].power));
const fixBoard=b=>{if(!Array.isArray(b)||b.length!==8)return Array(8).fill(null);return b.map(x=>x&&typeof x==='object'&&UNIT[x.id]&&x.n>0?{id:x.id,n:Math.round(x.n)}:null)};
// migrate v1 (enemy = ids)
try{const old=JSON.parse(localStorage.getItem('cow-v1')||'null');
  if(old&&!localStorage.getItem('cow-v2')){
    if(Array.isArray(old.enemy))S.enemy=old.enemy.map(id=>id&&UNIT[id]?{id,n:unitN(id,S.enCell)}:null);
    if(old.pool)S.pool=old.pool;for(const k of ['lang','fac','one','oneRow','siege','unique','myPow'])if(old[k]!==undefined)S[k]=old[k];
  }}catch(e){}
S.enemy=fixBoard(S.enemy);S.myB=fixBoard(S.myB);S.poolB=fixBoard(S.poolB);
S.rf=Object.assign({},DEF.rf,S.rf||{});S.presets=Object.assign({pool:{},enemy:{}},S.presets||{});S.cur=Object.assign({pool:'',enemy:''},S.cur||{});
for(const id in S.pool)if(!UNIT[id]||!(S.pool[id]>0))delete S.pool[id];
const save=()=>{try{localStorage.setItem('cow-v2',JSON.stringify(S))}catch(e){}};
const t=k=>T[S.lang][k];
const ru=()=>S.lang==='ru';
const fmt=(n,d=0)=>Number(n).toLocaleString(ru()?'ru-RU':'en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const pct=x=>fmt(x*100)+'%';
const nm=u=>ru()?u.ru:u.en;
const sub=u=>ru()?u.en:'';
const img=(u,cls)=>`<span class="por${cls?' '+cls:''}" data-u="${u.id}"><img src="img/${u.img}.webp" alt="" loading="lazy"></span>`;
const RAR={ezo:'rare',mar:'unique',kar:'gem',neu:'magic',san:'unique',two:'white'};
const facChip=u=>`<span class="fac ${u.fac}">${t('fac')[u.fac]}</span>`;
const elemSpan=e=>`<span class="el-${e}">${t('elem')[e]}</span>`;
const kindTxt=u=>t('kind')[u.kind]+' · '+u.elem.map(elemSpan).join(' + ');
function propChip(p,u){
  const d=PROPS[S.lang][p];if(!d)return '';
  let name=d[0];if(p==='eff')name+=t('tags')[u.eff];
  return `<span class="tag" title="${esc(d[1])}">${esc(name)}${u.assumed.includes('props:'+p)?' *':''}</span>`;
}
const uName=u=>`<div class="uname" data-u="${u.id}">${esc(nm(u))}${sub(u)?`<small>${esc(sub(u))}</small>`:''}</div>`;
const SORTF=['ezo','mar','kar','neu','san','two'];
const isAvail=u=>u.gold>0||(['ezo','mar','kar'].includes(u.fac)&&(S.fac==='all'||S.fac===u.fac));
const available=()=>UNITS.filter(u=>S.showAll||isAvail(u));
const dmgEff=u=>u.dmg*(u.props.includes('twice')?2:1);
const srcTxt=u=>{
  const o=[];
  if(u.gold>0)o.push(`${fmt(u.gold)} ${ru()?'золота':'gold'} (${t('goldNote')})`);
  if(u.src)o.push(esc(u.src)+(u.up?` — ${t('upgrade')} «${esc(nm(UNIT[u.up]))}»`:''));
  if(!o.length)o.push(t('enemyOnly'));
  return o.join('<br>');
};
const toSim=b=>b.map(x=>x==='treb'?'treb':x?{id:x.id,pow:x.n*UNIT[x.id].power}:null);
const boardPow=b=>b.reduce((s,x)=>s+(x&&x!=='treb'?x.n*UNIT[x.id].power:0),0);

// ================= hover card =================
const tip=document.createElement('div');tip.className='tipcard';tip.hidden=true;document.body.appendChild(tip);
function cardHTML(u){
  const tt=t('tip'),L=[];
  const line=(k,v)=>`<div>${k}: <b>${v}</b></div>`;
  const sec=a=>a.filter(Boolean).length?`<div class="tt-s">${a.join('')}</div>`:'';
  const tags=u.tags.map(x=>t('tags')[x]).join(', ');
  const mods=u.props.map(p=>{const d=PROPS[S.lang][p];if(!d)return '';return `<div class="mod">${esc(d[0]+(p==='eff'?t('tags')[u.eff]:''))}${u.assumed.includes('props:'+p)?'*':''}<small>${esc(d[1])}</small></div>`});
  const wr=[...u.vuln.map(e=>`<div class="wk">${tt.weak}: ${elemSpan(e)}${u.assumed.includes('vuln:'+e)?'*':''}</div>`),...u.res.map(e=>`<div class="rs">${tt.res}: ${elemSpan(e)}</div>`)];
  return `<div class="tt-h"><span>${esc(nm(u))}</span>${sub(u)?`<span class="tt-sub">${esc(sub(u))}</span>`:''}</div>
  <div class="tt-b">${img(u,'big')}
  ${sec([line(ru()?'Фракция':'Faction',t('fac')[u.fac]),tags?line(ru()?'Тип':'Type',tags):'',line(ru()?'Атака':'Attack',kindTxt(u))])}
  ${sec([line('Power',u.power),line(tt.life,fmt(u.life)),line(tt.dmg,u.dmg+(u.props.includes('twice')?' ('+tt.x2+')':'')),line(tt.lpp,fmt(u.life/u.power)),line(tt.dpp,fmt(dmgEff(u)/u.power,1))])}
  ${sec(wr)}${sec(mods)}
  <div class="tt-s src">${srcTxt(u)}${u.assumed.length?`<br>${t('assumed')}`:''}</div></div>`;
}
let tipFor=null;
document.addEventListener('mouseover',e=>{
  const el=e.target.closest('[data-u]');
  if(!el||el.closest('.tipcard')){if(!e.target.closest('.tipcard')){tip.hidden=true;tipFor=null}return}
  const u=UNIT[el.dataset.u];if(!u||u.id==='_wall'){tip.hidden=true;return}
  if(tipFor!==u.id){tip.innerHTML=cardHTML(u);tip.className='tipcard r-'+RAR[u.fac];tipFor=u.id}
  tip.hidden=false;
});
document.addEventListener('mousemove',e=>{
  if(tip.hidden)return;
  const W=tip.offsetWidth,H=tip.offsetHeight;
  let x=e.clientX+18,y=e.clientY+14;
  if(x+W>innerWidth-8)x=e.clientX-W-18;if(x<8)x=8;
  if(y+H>innerHeight-8)y=Math.max(8,innerHeight-H-8);
  tip.style.left=x+'px';tip.style.top=y+'px';
});
document.addEventListener('scroll',()=>{tip.hidden=true;tipFor=null},true);

// ================= reason chips =================
function reasonTxt(code,f){
  const [k,v]=code.split(':');const x='×'+String(f).replace('.',ru()?',':'.');
  switch(k){
    case 'eff':return ru()?`${x} по ${t('tagsPl')[v]}`:`${x} vs ${t('tagsPl')[v]}`;
    case 'vuln':return ru()?`${t('elem')[v]} ${x} (уязвим)`:`${t('elem')[v]} ${x} (vulnerable)`;
    case 'res':return ru()?`${t('elem')[v]} ${x} (сопротивление)`:`${t('elem')[v]} ${x} (resistant)`;
    case 'immUnholy':return ru()?'×0 иммунитет к нечестивой магии':'×0 immune to unholy';
    case 'sturdy':return ru()?`${x} крепкий`:`${x} sturdy`;
    case 'intang':return ru()?`${x} неосязаемый`:`${x} intangible`;
    case 'blockR':return ru()?`${x} щит против дальних атак`:`${x} blocks ranged`;
    case 'blockBroken':return ru()?'щит сломан':'shield broken';
    case 'twice':return ru()?`${x} бьёт дважды`:`${x} hits twice`;
  }
  return code;
}
const chipsFor=(why,incoming)=>why.map(([c,f])=>{const good=incoming?f<1:f>1;return `<span class="tag ${f===1?'inf':good?'up':'dn'}">${esc(reasonTxt(c,f))}</span>`}).join('');
function noteChips(notes){
  const L=ru()?{vamp:'вампиры',unleash:'одиночка',endurance:'стойкость',inspired:'воодушевлён',invigorated:'бодрость',intangible:'неосязаем (проводник)',empFire:'бьёт огнём (шаманка рядом)',empLight:'бьёт молнией (поборник рядом)',siphoned:'иссушён'}
   :{vamp:'vampiric',unleash:'unleashed',endurance:'endurance',inspired:'inspired',invigorated:'invigorated',intangible:'intangible (guide)',empFire:'deals fire (shaman)',empLight:'deals lightning (zealot)',siphoned:'siphoned'};
  return notes.map(([k,f])=>`<span class="tag ${k==='siphoned'?'dn':'up'}">${esc(L[k]||k)}${f!==1?' ×'+fmt(f,1):''}</span>`).join('');
}
function dazeChips(me,en,myRow,enRow){
  const o=[];
  if(me.props.includes('dazeNear')&&!en.props.includes('unstop'))o.push(`<span class="tag up">${ru()?'оцепеняет врага':'dazes enemy'}</span>`);
  if(me.props.includes('dazeFar')&&!en.props.includes('unstop')&&enRow===1)o.push(`<span class="tag up">${ru()?'оцепеняет задний ряд':'dazes back row'}</span>`);
  if(en.props.includes('dazeNear')&&!me.props.includes('unstop'))o.push(`<span class="tag dn">${ru()?'враг оцепеняет':'enemy dazes you'}</span>`);
  if(en.props.includes('dazeFar')&&!me.props.includes('unstop')&&myRow===1)o.push(`<span class="tag dn">${ru()?'враг оцепеняет тыл':'enemy dazes back row'}</span>`);
  return o.join('');
}
function verdict(r){
  if(Math.abs(r.score)<0.02)return `<b>${t('draw')}</b> · ${ru()?'обе стороны':'both keep'} ${pct(r.aFrac)}`;
  const w=r.win[0]==='A',pts=r.win.endsWith('~');
  return `${w?`<b class="w">${t('wins')}</b>`:`<b class="l">${t('loses')}</b>`}${pts?' ('+t('byPts')+')':''} · ${w?t('left')+' '+pct(r.aFrac):t('enLeft')+' '+pct(r.bFrac)}`;
}
const barHTML=v=>{v=Math.max(-1,Math.min(1,v));return `<div class="bar">${v>=0?`<i class="p" style="width:${v*50}%"></i>`:`<i class="n" style="width:${-v*50}%"></i>`}</div>`};

// ================= picker =================
const dlg=$('#dlg');let pk={cb:null,list:[],fac:'',kind:''};
function openPicker(list,cb){
  pk={cb,list,fac:'',kind:''};$('#dlgQ').value='';$('#dlgQ').placeholder=t('search');renderPickerHead();renderPicker();dlg.showModal();$('#dlgQ').focus();
}
function renderPickerHead(){
  const facs=SORTF.filter(f=>pk.list.some(u=>u.fac===f));
  $('#dlgF').innerHTML=`<div class="seg">${['',...facs].map(f=>`<button data-pf="${f}" aria-pressed="${pk.fac===f}">${f?t('fac')[f]:t('any')}</button>`).join('')}</div>
   <div class="seg">${['','m','r','t'].map(k=>`<button data-pk="${k}" aria-pressed="${pk.kind===k}">${k?t('kind')[k]:t('any')}</button>`).join('')}</div>`;
}
function pickMatches(){
  const q=$('#dlgQ').value.trim().toLowerCase();
  return pk.list.filter(u=>(!pk.fac||u.fac===pk.fac)&&(!pk.kind||u.kind===pk.kind)&&(!q||u.en.toLowerCase().includes(q)||u.ru.toLowerCase().includes(q)));
}
function renderPicker(){
  const ms=pickMatches();let h='';
  for(const f of SORTF){const us=ms.filter(u=>u.fac===f);if(!us.length)continue;
    h+=`<h4>${t('fac')[f]}</h4><div class="pgrid">`+us.map(u=>`<button data-id="${u.id}" data-u="${u.id}">${img(u)}<span class="uname">${esc(nm(u))}<small>${sub(u)?esc(sub(u))+' · ':''}Power ${u.power}${u.gold?' · '+fmt(u.gold)+(ru()?' з.':' g'):''}</small></span></button>`).join('')+'</div>';}
  $('#dlgB').innerHTML=h||`<p class="note">—</p>`;
}
$('#dlgQ').addEventListener('input',renderPicker);
$('#dlgQ').addEventListener('keydown',e=>{if(e.key==='Enter'){const m=pickMatches()[0];if(m){dlg.close();pk.cb&&pk.cb(m.id)}}});
$('#dlgF').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.pf!==undefined)pk.fac=b.dataset.pf;if(b.dataset.pk!==undefined)pk.kind=b.dataset.pk;renderPickerHead();renderPicker()});
$('#dlgClose').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener('close',()=>{tip.hidden=true});
$('#dlgB').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;dlg.close();pk.cb&&pk.cb(b.dataset.id)});

// ================= screenshot import =================
const shotDlg=$('#shotDlg');let SH={mode:'enemy',res:null,busy:false,replace:true};
function openShot(mode,file){SH.mode=mode;SH.res=null;renderShot();if(!shotDlg.open)shotDlg.showModal();if(file)runShot(file)}
async function runShot(file){
  SH.busy=true;SH.res=null;renderShot();
  try{SH.res=await SHOT.recognize(file);}catch(e){SH.res={cells:[],err:String(e)}}
  SH.busy=false;
  if(SH.res.cells.length&&SH.res.cells.length!==8&&SH.mode==='enemy'&&S.tab==='pool')SH.mode='pool';
  if(SH.res.cells.length===8&&SH.res.rows.length===2&&SH.mode==='pool'&&!Object.keys(S.pool).length)SH.mode='enemy';
  renderShot();
}
function renderShot(){
  $('#shotTitle').textContent=t('shotTitle');
  const B=$('#shotB');
  if(SH.busy){B.innerHTML=`<p><span class="spin"></span> ${t('shotWork')}</p>`;return}
  if(!SH.res){
    B.innerHTML=`<label class="drop" id="drop"><input type="file" accept="image/*" id="shotFile" hidden>${t('shotHint')}<span class="note">${t('shotTip')}</span></label>`;
    const d=$('#drop');
    d.ondragover=e=>{e.preventDefault();d.classList.add('over')};d.ondragleave=()=>d.classList.remove('over');
    d.ondrop=e=>{e.preventDefault();d.classList.remove('over');const f=e.dataTransfer.files[0];if(f)runShot(f)};
    $('#shotFile').onchange=e=>{const f=e.target.files[0];if(f)runShot(f)};
    return;
  }
  const r=SH.res,cs=r.cells;
  if(!cs.length){B.innerHTML=`<p class="note">${t('shotNone')}</p><p><button class="btn ghost" id="shotAgain">${t('shotAgain')}</button></p>`;$('#shotAgain').onclick=()=>{SH.res=null;renderShot()};return}
  const tot=cs.reduce((s,c)=>s+(c.n||0)*UNIT[c.id].power,0);
  const boxes=cs.map((c,i)=>`<i class="${c.score<.8?'low':''}" style="left:${c.box.x/r.width*100}%;top:${c.box.y/r.height*100}%;width:${c.box.w/r.width*100}%;height:${c.box.h/r.height*100}%"><span>${i+1}</span></i>`).join('');
  const list=cs.map((c,i)=>{const u=UNIT[c.id];return `<div class="srow"><span class="note">${i+1}</span>${img(u)}<div><div class="uname" data-pick="${i}" data-u="${u.id}">${esc(nm(u))}${sub(u)?`<small>${esc(sub(u))}</small>`:''}</div>${c.score<.8?`<span class="lowc">${t('shotLow')}</span>`:''}${c.n==null||c.ocr<.88?`<span class="lowc">${t('shotLowN')}</span>`:''}</div><input class="num${c.n==null||c.ocr<.88?' lown':''}" type="number" min="0" data-cnt="${i}" value="${c.n??''}"></div>`}).join('');
  const canEnemy=cs.length<=8;
  B.innerHTML=`<div class="shotgrid"><div class="shotimg"><img src="${r.url}" alt="">${boxes}</div>
   <div><div class="note">${t('shotFound')}: ${cs.length} · <b style="color:var(--ink2)">${fmt(tot)} Power</b>${cs.length<=8?' — '+t('shotSum'):''}. ${t('shotFix')}</div>${list}
   <div class="shotact">${canEnemy?`<button class="btn${SH.mode==='enemy'?'':' ghost'}" id="toEnemy">${t('shotToEnemy')}</button>`:''}
   <button class="btn${SH.mode==='pool'?'':' ghost'}" id="toPool">${t('shotToPool')}</button>
   <label class="ck"><input type="checkbox" id="shotRepl" ${SH.replace?'checked':''}>${t('shotReplace')}</label>
   <button class="btn ghost sm" id="shotAgain">${t('shotAgain')}</button></div></div></div>`;
  B.querySelectorAll('[data-pick]').forEach(el=>el.onclick=()=>{const i=+el.dataset.pick;openPicker(UNITS,id=>{cs[i].id=id;cs[i].score=1;renderShot()})});
  B.querySelectorAll('[data-cnt]').forEach(el=>el.onchange=()=>{const v=Math.max(0,Math.round(+el.value||0)),c=cs[+el.dataset.cnt];c.n=v;c.ocr=1;renderShot()});
  $('#shotRepl').onchange=e=>{SH.replace=e.target.checked};
  $('#shotAgain').onclick=()=>{SH.res=null;renderShot()};
  const te=$('#toEnemy');if(te)te.onclick=()=>{
    const rows=[...new Set(cs.map(c=>c.row))].sort((a,b)=>a-b),E=Array(8).fill(null);
    cs.forEach(c=>{const ri=rows.indexOf(c.row);const back=rows.length>1&&ri===0;const idx=(back?4:0)+c.col;if(idx<8&&c.n>0)E[idx]={id:c.id,n:c.n}});
    S.enemy=E;S.cur.enemy='';save();shotDlg.close();showTab();
  };
  $('#toPool').onclick=()=>{
    // replace: the screenshot is the whole reserve (same troop twice -> summed); merge: screenshot counts overwrite
    const P=SH.replace?{}:{...S.pool},seen={};
    cs.forEach(c=>{if(!(c.n>0))return;P[c.id]=(seen[c.id]?P[c.id]:0)+c.n;seen[c.id]=1});
    S.pool=P;S.cur.pool='';save();shotDlg.close();if(S.tab!=='pool'){S.tab='pool'}showTab();
  };
}
$('#shotClose').onclick=()=>shotDlg.close();
shotDlg.addEventListener('click',e=>{if(e.target===shotDlg)shotDlg.close()});
document.addEventListener('paste',e=>{
  const it=[...(e.clipboardData||{}).items||[]].find(i=>i.type.startsWith('image/'));if(!it)return;
  if(!shotDlg.open&&!['board','pool'].includes(S.tab))return;
  e.preventDefault();const f=it.getAsFile();
  if(shotDlg.open)runShot(f);else openShot(S.tab==='pool'?'pool':'enemy',f);
});

// ================= presets =================
function presetBar(kind,get,set,after){
  const P=S.presets[kind],names=Object.keys(P).sort((a,b)=>a.localeCompare(b));
  const cur=S.cur[kind]&&P[S.cur[kind]]?S.cur[kind]:'';
  const id='pb-'+kind;
  const html=`<div class="row presets" id="${id}"><b>${t('presets')}:</b><select>${`<option value="">${t('presetNone')}</option>`+names.map(n=>`<option ${n===cur?'selected':''}>${esc(n)}</option>`).join('')}</select>
   <button class="btn ghost" data-a="save" ${cur?'':'disabled'}>${t('pSave')}</button><button class="btn ghost" data-a="saveas">${t('pSaveAs')}</button>
   <button class="btn ghost" data-a="ren" ${cur?'':'disabled'}>${t('pRename')}</button><button class="btn ghost" data-a="del" ${cur?'':'disabled'}>${t('pDel')}</button></div>`;
  const bind=root=>{
    const el=root.querySelector('#'+id);if(!el)return;
    el.querySelector('select').onchange=e=>{const n=e.target.value;S.cur[kind]=n;if(n)set(JSON.parse(JSON.stringify(P[n])));save();after()};
    el.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{
      const a=b.dataset.a;
      if(a==='save'&&cur){P[cur]=JSON.parse(JSON.stringify(get()))}
      else if(a==='saveas'){const n=(prompt(t('pName'),cur||'')||'').trim();if(!n)return;P[n]=JSON.parse(JSON.stringify(get()));S.cur[kind]=n}
      else if(a==='ren'&&cur){const n=(prompt(t('pName'),cur)||'').trim();if(!n||n===cur)return;P[n]=P[cur];delete P[cur];S.cur[kind]=n}
      else if(a==='del'&&cur){if(!confirm(t('pDelQ')+' «'+cur+'»?'))return;delete P[cur];S.cur[kind]=''}
      save();after();
    });
  };
  return {html,bind};
}

// ================= boards =================
const usableCells=()=>S.siege?[0,1,2,3,4,5,7]:[0,1,2,3,4,5,6,7];
const withTreb=b=>{b=b.slice();if(S.siege)b[6]='treb';else if(b[6]==='treb')b[6]=null;return b};
function cellHTML(x,i,side,st){
  if(x==='treb')return `<div class="cell treb">${t('treb')}</div>`;
  if(!x)return `<div class="cell ${side}" data-side="${side}" data-i="${i}"><span class="note">${t('add')}</span></div>`;
  const u=UNIT[x.id],s=st&&st[i];
  const hp=s?`<div class="hp"><i style="width:${Math.max(0,s.hp/s.max*100)}%"></i></div>`:'';
  return `<div class="cell full ${side}" data-side="${side}" data-i="${i}"><button class="x" data-x="${i}" aria-label="remove">×</button>${img(u)}<div class="nm" data-u="${u.id}">${esc(nm(u))}</div>
   <label class="cn"><input type="number" min="1" step="1" value="${x.n}" data-n="${i}"><span>× ${u.power}</span></label><div class="pw">${fmt(x.n*u.power)} Power</div>${hp}</div>`;
}
function boardHTML(en,my,res){
  const row=(b,r,side,st)=>`<div class="grid4">${[0,1,2,3].map(c=>cellHTML(b[r*4+c],r*4+c,side,st)).join('')}</div>`;
  return `<div class="boards">
   <div class="side-lbl"><span>${t('enemyBoard')} · ${fmt(boardPow(en))} Power</span><span>${t('backRow')}</span></div>${row(en,1,'en',res&&res.B)}${row(en,0,'en',res&&res.B)}
   <div class="front">${t('frontLine')}</div>
   ${row(my,0,'my',res&&res.A)}${row(my,1,'my',res&&res.A)}<div class="side-lbl"><span>${t('myBoard')} · ${fmt(boardPow(my))} Power</span><span>${t('backRow')}</span></div></div>`;
}
// binds cell clicks/inputs. getMy/setMy: accessors of the player's board in this tab
function bindBoards(root,getMy,setMy,rerender){
  root.querySelectorAll('.cell[data-side]').forEach(c=>c.addEventListener('click',e=>{
    if(e.target.closest('[data-x],input,label'))return;
    const i=+c.dataset.i,side=c.dataset.side;
    if(side==='en')openPicker(UNITS,id=>{const o=S.enemy[i];S.enemy[i]={id,n:o&&o.id===id?o.n:unitN(id,S.enCell)};save();rerender()});
    else openPicker(available(),id=>{const b=getMy().slice(),o=b[i];const pw=o?o.n*UNIT[o.id].power:S.myPow/usableCells().length;b[i]={id,n:unitN(id,pw)};setMy(b);save();rerender()});
  }));
  root.querySelectorAll('.cell[data-side] [data-x]').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();const c=b.closest('.cell'),i=+b.dataset.x;
    if(c.dataset.side==='en')S.enemy[i]=null;else{const m=getMy().slice();m[i]=null;setMy(m)}
    save();rerender();
  }));
  root.querySelectorAll('.cell[data-side] input[data-n]').forEach(inp=>inp.addEventListener('change',()=>{
    const c=inp.closest('.cell'),i=+inp.dataset.n,v=Math.max(1,Math.round(+inp.value||1));
    if(c.dataset.side==='en'){S.enemy[i]={...S.enemy[i],n:v}}else{const m=getMy().slice();m[i]={...m[i],n:v};setMy(m)}
    save();rerender();
  }));
}
function summaryHTML(r){
  const lost=r.totA-r.aRem,enLost=r.totB-r.bRem,lose=r.win[0]!=='A'&&Math.abs(r.score)>=0.02;
  let warn='';
  if(lose)warn=ru()?`⚠ По прогнозу бой проигран: у врага останется ${fmt(r.bRem)} Power. Не хватает силы — смените расстановку или добавьте войска.`:`⚠ Forecast: defeat, the enemy keeps ${fmt(r.bRem)} Power. Not enough strength — change the placement or add troops.`;
  else if(r.totA>0&&lost/r.totA>0.5)warn=ru()?`⚠ Тяжёлая победа: вы потеряете больше половины армии.`:`⚠ Costly win: you lose more than half of the army.`;
  else if(r.totB>r.totA*1.15)warn=ru()?`Враг сильнее по Power (${fmt(r.totB)} против ${fmt(r.totA)}).`:`Enemy has more Power (${fmt(r.totB)} vs ${fmt(r.totA)}).`;
  const pts=r.win.endsWith('~'),draw=Math.abs(r.score)<0.02;
  const head=draw?t('draw'):lose?(ru()?'Поражение':'Defeat'):(ru()?'Победа':'Victory');
  return `<div class="summary${lose?' bad':''}"><div class="big ${lose?'lose':''}">${head}${pts&&!draw?` <small>(${t('byPts')})</small>`:''}</div>
  <div class="loss">${ru()?'У вас остаётся':'You keep'} <b class="w">${fmt(r.aRem)}</b> Power (${pct(r.aFrac)}) · ${ru()?'у врага':'enemy'} <b class="l">${fmt(r.bRem)}</b> (${pct(r.bFrac)})</div>
  <div class="loss">${ru()?'Ваши потери':'Your losses'}: <b class="l">${fmt(lost)}</b> Power · ${ru()?'враг теряет':'enemy loses'}: <b class="w">${fmt(enLost)}</b></div>
  ${warn?`<div class="warn${lose?' bad':''}">${warn}</div>`:''}</div>`;
}
function explainHTML(res){
  const A=res.A,B=res.B,log=res.log;let h='<div class="res">';
  [0,1,2,3,4,5,6,7].filter(i=>A[i]).forEach((i,n)=>{
    const s=A[i];let bt=null,bv=0,at=null,av=0;
    for(const [k,v] of log){const m=k.match(/^(\d)>(\d)([AB])$/);if(!m)continue;
      if(m[3]==='A'&&+m[1]===i&&v>bv){bv=v;bt=B[+m[2]]}
      if(m[3]==='B'&&+m[2]===i&&v>av){av=v;at=B[+m[1]]}}
    const [r,c]=SIM.rc(i);
    const out=bt?SIM.mult(s,bt,false):null,inc=at?SIM.mult(at,s,false):null;
    h+=`<div class="ritem"><div class="rk">${n+1}</div>${img(s.u)}<div>${uName(s.u)}<div>${facChip(s.u)} <span class="note">${r?t('backRow'):t('frontRow')}, ${t('col')} ${c+1}</span></div><div class="note">${fmt(Math.round(s.cnt))} × ${s.u.power} = ${fmt(s.pow)} Power</div></div>
    <div class="out"><div class="bar"><i class="p" style="left:0;width:${Math.max(0,s.hp/s.max*100)}%"></i></div><div class="note">${ru()?'выживает':'survives'} ${pct(Math.max(0,s.hp/s.max))}</div>${noteChips(s.notes)}</div>
    <div class="why">${bt?`<div><span class="note">${t('hits')}:</span> <b data-u="${bt.u.id}">${esc(nm(bt.u))}</b> ${chipsFor(out.why,false)}</div>`:''}${at?`<div><span class="note">${t('takes')}:</span> <b data-u="${at.u.id}">${esc(nm(at.u))}</b> ${chipsFor(inc.why,true)}</div>`:''}</div></div>`;
  });
  return h+'</div>';
}
function forecast(my){
  if(!S.enemy.some(Boolean)||!my.some(x=>x&&x!=='treb'))return null;
  return SIM.simulate(toSim(withTreb(my)),toSim(S.enemy),{log:true});
}

// ================= tab 1 =================
let oneAll=false;
function renderOne(){
  const el=$('#p-one'),en=S.one&&UNIT[S.one];
  let h=`<h2>${t('oneH')}</h2><p class="lead">${t('oneLead')}</p><div class="box"><div class="row">
    <button class="pick" id="onePick">${en?img(en)+uName(en)+' '+facChip(en):`<span class="btn">${t('pickEnemy')}</span>`}</button>
    <span>${t('enemyRow')}</span><div class="seg" id="oneRow">${['auto','front','back'].map(v=>`<button data-v="${v}" aria-pressed="${S.oneRow===v}">${t(v)}</button>`).join('')}</div></div></div>`;
  if(en){
    const enRow=S.oneRow==='front'?0:S.oneRow==='back'?1:(en.kind==='r'?1:0),P=1000,av=available();
    const res=av.filter(u=>u.kind!=='r').map(u=>({u,r:SIM.duel(u.id,en.id,enRow,P)})).sort((a,b)=>b.r.score-a.r.score);
    const sup=av.map(u=>({u,r:SIM.support(u.id,en.id,enRow,P),sup:true})).sort((a,b)=>b.r.score-a.r.score);
    const item=(x,i)=>{
      const me=x.sup?x.r.A[4]:x.r.A.find(Boolean),foe=x.r.B.find(Boolean);
      const out=SIM.mult(me,foe,me.u.props.includes('breakS')&&me.r===0),inc=SIM.mult(foe,me,false);
      return `<div class="ritem"><div class="rk">${i+1}</div>${img(x.u)}<div>${uName(x.u)}<div>${facChip(x.u)} <span class="note">${kindTxt(x.u)}</span></div></div>
      <div class="out">${x.sup?`<div class="bar"><i class="p" style="left:0;width:${(1-x.r.bFrac)*100}%"></i></div><div class="verdict">${ru()?'враг теряет':'enemy loses'} ${pct(1-x.r.bFrac)}</div>${x.r.A[0].notes.length?`<div><span class="note">${ru()?'строю':'to the line'}:</span> ${noteChips(x.r.A[0].notes)}</div>`:''}`
        :`${barHTML(x.r.score)}<div class="verdict">${verdict(x.r)}</div><div class="note">${t('rowBest')} ${x.r.myRow?t('rowB'):t('rowF')}</div>`}</div>
      <div class="why">${out.why.length?`<div><span class="note">${t('outDmg')}:</span> ${chipsFor(out.why,false)}</div>`:''}${inc.why.length?`<div><span class="note">${t('inDmg')}:</span> ${chipsFor(inc.why,true)}</div>`:''}<div>${dazeChips(x.u,en,x.r.myRow,enRow)}</div>
      <div class="note">${ru()?'на 1 Power: жизнь':'per Power: life'} ${fmt(x.u.life/x.u.power)} · ${ru()?'урон':'dmg'} ${fmt(dmgEff(x.u)/x.u.power,1)}</div></div></div>`;
    };
    const N=oneAll?999:8;
    h+=`<h3>${t('bestFront')}</h3><p class="note">${t('bestFrontN')}</p><div class="res">${res.slice(0,N).map(item).join('')}</div>`;
    h+=`<h3>${t('bestBack')}</h3><p class="note">${t('bestBackN')}</p><div class="res">${sup.slice(0,N).map(item).join('')}</div>`;
    h+=`<p><button class="btn ghost" id="oneMore">${oneAll?t('showLess'):t('showMore')}</button></p>`;
    if(!oneAll&&res.length>12)h+=`<h3>${t('worst')}</h3><p class="note">${t('worstN')}</p><div class="res">${res.slice(-4).reverse().map((x,i)=>item(x,res.length-1-i)).join('')}</div>`;
  }
  el.innerHTML=h;
  $('#onePick').onclick=()=>openPicker(UNITS,id=>{S.one=id;save();renderOne()});
  el.querySelectorAll('#oneRow button').forEach(b=>b.onclick=()=>{S.oneRow=b.dataset.v;save();renderOne()});
  const m=$('#oneMore');if(m)m.onclick=()=>{oneAll=!oneAll;renderOne()};
}

// ================= tab 2 =================
function settingsHTML(withMy){
  return `<div class="row"><label class="ck">${t('enCell')} <input class="num" type="number" min="1" step="100" id="enCell" value="${S.enCell}"></label>
   ${withMy?`<label class="ck">${t('myPow')} <input class="num" type="number" min="1" step="500" id="myPow" value="${S.myPow}"></label>`:''}
   <label class="ck"><input type="checkbox" id="siege" ${S.siege?'checked':''}>${t('siege')}</label>
   ${withMy?`<label class="ck"><input type="checkbox" id="uniq" ${S.unique?'checked':''}>${t('unique')}</label>`:''}</div>`;
}
function bindSettings(root,rerender){
  const g=(id,f)=>{const e=root.querySelector('#'+id);if(e)e.onchange=()=>{f(e);save();rerender()}};
  g('enCell',e=>S.enCell=Math.max(1,+e.value||1));g('myPow',e=>S.myPow=Math.max(1,+e.value||1));
  g('siege',e=>S.siege=e.checked);g('uniq',e=>S.unique=e.checked);
}
const enemyPresets=after=>presetBar('enemy',()=>S.enemy,v=>{S.enemy=fixBoard(v)},after);
function renderBoard(){
  const el=$('#p-board');const my=withTreb(S.myB);const res=forecast(my);
  const pb=enemyPresets(renderBoard);
  el.innerHTML=`<h2>${t('boardH')}</h2><p class="lead">${t('boardLead')}</p>
  <div class="box">${settingsHTML(true)}${pb.html}
  <div class="row" style="margin-top:10px"><button class="btn" id="go">${t('optimise')}</button><button class="btn ghost" id="shotE">${t('shotEnemy')}</button><button class="btn ghost" id="clrE">${t('clearEn')}</button><button class="btn ghost" id="clrM">${t('clearMy')}</button><span id="st" class="note"></span></div></div>
  <div class="cols2"><div>${boardHTML(S.enemy,my,res)}</div><div>${res?summaryHTML(res):''}</div></div>
  ${res?`<h3>${t('recruit')}</h3>${explainHTML(res)}`:''}<div id="perCell"></div>`;
  pb.bind(el);bindSettings(el,renderBoard);
  bindBoards(el,()=>S.myB,b=>{S.myB=b},renderBoard);
  $('#clrE').onclick=()=>{S.enemy=Array(8).fill(null);S.cur.enemy='';save();renderBoard()};
  $('#shotE').onclick=()=>openShot('enemy');
  $('#clrM').onclick=()=>{S.myB=Array(8).fill(null);save();renderBoard()};
  $('#go').onclick=()=>{
    if(!S.enemy.some(Boolean)){$('#st').textContent=t('emptyEnemy');return}
    $('#st').innerHTML=`<span class="spin"></span> ${t('running')}`;
    setTimeout(()=>{
      const cells=usableCells(),pw=S.myPow/cells.length;
      const r=SIM.optimise(available().map(u=>u.id),cells,toSim(S.enemy),pw,S.unique,withTreb(Array(8).fill(null)));
      S.myB=r.assign.map(x=>x&&x!=='treb'?{id:x,n:unitN(x,pw)}:null);save();renderBoard();
    },30);
  };
  // per enemy cell counters (deferred so the board shows first)
  if(S.enemy.some(Boolean))setTimeout(()=>{
    const box=$('#perCell');if(!box)return;const av=available();
    let h=`<h3>${t('perCell')}</h3><p class="note">${t('perCellN')}</p><div class="res">`;
    S.enemy.forEach((x,i)=>{if(!x)return;const en=UNIT[x.id];
      const top=av.map(u=>({u,r:SIM.duel(u.id,x.id,i>>2,1000)})).sort((a,b)=>b.r.score-a.r.score).slice(0,4);
      h+=`<div class="box" style="margin:0"><div class="row">${img(en)}${uName(en)}<span class="note">${(i>>2)?t('backRow'):t('frontRow')}, ${t('col')} ${(i&3)+1}</span></div><div style="margin-top:6px">${top.map(y=>`<span class="tag ${y.r.score>0?'up':'dn'}" data-u="${y.u.id}" style="font-size:13.5px">${esc(nm(y.u))} · ${y.r.score>0?(ru()?'остаётся ':'keeps ')+pct(y.r.aFrac):t('loses')}</span>`).join(' ')}</div></div>`;
    });
    box.innerHTML=h+'</div>';
  },20);
}

// ================= tab 3 =================
const poolPresets=after=>presetBar('pool',()=>S.pool,v=>{S.pool={};for(const id in v)if(UNIT[id]&&v[id]>0)S.pool[id]=v[id]},after);
function poolSide(){return Object.entries(S.pool).filter(([id,n])=>UNIT[id]&&n>0).map(([id,n])=>({id,pow:n*UNIT[id].power}))}
function renderPool(){
  const el=$('#p-pool');
  const ids=Object.keys(S.pool).filter(id=>UNIT[id]).sort((a,b)=>SORTF.indexOf(UNIT[a].fac)-SORTF.indexOf(UNIT[b].fac)||nm(UNIT[a]).localeCompare(nm(UNIT[b])));
  const tot=poolSide().reduce((s,x)=>s+x.pow,0);
  const my=withTreb(S.poolB),res=forecast(my);
  const pb=poolPresets(renderPool),eb=enemyPresets(renderPool);
  el.innerHTML=`<h2>${t('poolH')}</h2><p class="lead">${t('poolLead')}</p>
  <div class="box">${pb.html}
   <div class="row" style="gap:10px;align-items:center"><div class="srch" style="flex:1;margin:12px 0 10px"><input type="search" id="poolQ" placeholder="${t('poolSearch')}" autocomplete="off"><div class="sugg" id="sugg" hidden></div></div><button class="btn ghost" id="shotP">${t('shotPool')}</button></div>
   ${ids.length?`<div class="scroll"><table class="t pt"><tbody>${ids.map(id=>{const u=UNIT[id],n=S.pool[id];return `<tr><td>${img(u)}</td><td>${uName(u)}</td><td>${facChip(u)}</td><td class="n"><input class="num" type="number" min="0" step="1" data-id="${id}" value="${n}"> × ${u.power}</td><td class="n">${fmt(n*u.power)} Power</td><td><button class="btn ghost sm" data-rm="${id}">×</button></td></tr>`}).join('')}
   <tr><td></td><td colspan="3"><b>${t('poolTotal')}</b></td><td class="n"><b>${fmt(tot)}</b></td><td></td></tr></tbody></table></div>`:`<p class="note">${t('noPool')}</p>`}
  </div>
  <div class="box">${settingsHTML(false)}${eb.html}
  <div class="row" style="margin-top:10px"><button class="btn" id="go2">${t('arrange')}</button><button class="btn ghost" id="shotE2">${t('shotEnemy')}</button><button class="btn ghost" id="clrE2">${t('clearEn')}</button><span id="st2" class="note"></span></div></div>
  <div class="cols2"><div>${boardHTML(S.enemy,my,res)}</div><div>${res?summaryHTML(res):''}</div></div>
  ${res?`<h3>${ru()?'Расстановка':'Placement'}</h3>${explainHTML(res)}`:''}${poolExtra()}`;
  pb.bind(el);eb.bind(el);bindSettings(el,renderPool);
  bindBoards(el,()=>S.poolB,b=>{S.poolB=b},renderPool);
  // search & add
  const q=$('#poolQ'),sg=$('#sugg');
  const show=()=>{const v=q.value.trim().toLowerCase();if(!v){sg.hidden=true;return}
    const ms=available().filter(u=>!S.pool[u.id]&&(u.en.toLowerCase().includes(v)||u.ru.toLowerCase().includes(v))).slice(0,10);
    sg.innerHTML=ms.length?ms.map(u=>`<button data-add="${u.id}" data-u="${u.id}">${img(u)}<span class="uname">${esc(nm(u))}<small>${sub(u)?esc(sub(u))+' · ':''}${t('fac')[u.fac]} · Power ${u.power}</small></span></button>`).join(''):`<p class="note" style="margin:6px 10px">—</p>`;sg.hidden=false};
  q.addEventListener('input',show);
  q.addEventListener('keydown',e=>{if(e.key==='Enter'){const b=sg.querySelector('[data-add]');if(b)b.click()}if(e.key==='Escape'){q.value='';sg.hidden=true}});
  sg.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;S.pool[b.dataset.add]=100;save();renderPool();setTimeout(()=>{const i=document.querySelector(`#p-pool input[data-id="${b.dataset.add}"]`);if(i){i.focus();i.select()}},0)});
  el.querySelectorAll('input[data-id]').forEach(inp=>inp.onchange=()=>{const v=Math.max(0,Math.floor(+inp.value||0));if(v)S.pool[inp.dataset.id]=v;else delete S.pool[inp.dataset.id];save();renderPool()});
  el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{delete S.pool[b.dataset.rm];save();renderPool()});
  $('#clrE2').onclick=()=>{S.enemy=Array(8).fill(null);S.cur.enemy='';save();renderPool()};
  $('#shotE2').onclick=()=>openShot('enemy');$('#shotP').onclick=()=>openShot('pool');
  $('#go2').onclick=()=>{
    const mine=poolSide();
    if(!S.enemy.some(Boolean)){$('#st2').textContent=t('emptyEnemy');return}
    if(!mine.length){$('#st2').textContent=t('poolEmpty');return}
    $('#st2').innerHTML=`<span class="spin"></span> ${t('running')}`;
    setTimeout(()=>{
      const cells=usableCells(),en=toSim(S.enemy);
      const r=SIM.optimisePool(S.pool,cells,en,withTreb(Array(8).fill(null)));
      // split each type's count between the cells it occupies
      const occ={},seen={};cells.forEach(i=>{const x=r.assign[i];if(x)occ[x]=(occ[x]||0)+1});
      S.poolB=r.assign.map((x,i)=>{if(!x||x==='treb')return null;seen[x]=(seen[x]||0)+1;const tot=S.pool[x],k=occ[x],base=Math.floor(tot/k);return {id:x,n:Math.max(1,seen[x]===1?tot-base*(k-1):base)}});
      const side=toSim(withTreb(S.poolB)),base=SIM.simulate(side,en).obj;
      const avg=mine.reduce((s,x)=>s+x.pow,0)/cells.length,have=new Set(mine.map(x=>x.id)),sug=[];
      for(const u of available()){if(have.has(u.id))continue;let best=-1e9,bi=-1;
        for(const i of cells){const b=side.slice();b[i]={id:u.id,pow:avg};const v=SIM.simulate(b,en).obj;if(v>best){best=v;bi=i}}
        if(best>base+0.005)sug.push({id:u.id,d:best-base,i:bi});}
      S.buy=sug.sort((a,b)=>b.d-a.d).slice(0,5);save();renderPool();
    },30);
  };
}
function poolExtra(){
  let h='';
  const placed=new Set(S.poolB.filter(Boolean).map(x=>x.id));
  const left=poolSide().filter(x=>!placed.has(x.id));
  if(S.poolB.some(Boolean)&&left.length)h+=`<h3>${t('notUsed')}</h3><div>${left.map(x=>`<span class="tag inf" data-u="${x.id}">${esc(nm(UNIT[x.id]))} · ${fmt(x.pow)}</span>`).join(' ')}</div>`;
  const buy=(S.buy||[]).filter(x=>UNIT[x.id]);
  if(S.poolB.some(Boolean)&&buy.length)h+=`<h3>${t('buy')}</h3><p class="note">${t('buyLead')}</p><div class="res">`+buy.map((x,n)=>{const u=UNIT[x.id],[rr,c]=SIM.rc(x.i);return `<div class="ritem buy"><div class="rk">${n+1}</div>${img(u)}<div>${uName(u)}${facChip(u)} <span class="note">${rr?t('backRow'):t('frontRow')}, ${t('col')} ${c+1}</span></div><span class="tag up">+${fmt(x.d*100)}</span></div>`}).join('')+'</div>';
  return h;
}

// ================= tab 4 =================
function renderRef(){
  const el=$('#p-ref'),th=t('th'),fl=t('fl'),F=S.rf;
  const q=F.q.trim().toLowerCase();
  let list=UNITS.filter(u=>(!F.mine||isAvail(u))&&(!q||u.en.toLowerCase().includes(q)||u.ru.toLowerCase().includes(q))&&(!F.fac||u.fac===F.fac)&&(!F.kind||u.kind===F.kind)
    &&(!F.tag||u.tags.includes(F.tag))&&(!F.elem||u.elem.includes(F.elem))&&(!F.weak||u.vuln.includes(F.weak))&&(!F.prop||u.props.includes(F.prop)));
  const KEYS={name:u=>nm(u),fac:u=>SORTF.indexOf(u.fac),power:u=>u.power,life:u=>u.life,dmg:dmgEff,lpp:u=>u.life/u.power,dpp:u=>dmgEff(u)/u.power,gold:u=>u.gold};
  const key=KEYS[S.refSort]||KEYS.power;
  list.sort((a,b)=>{const x=key(a),y=key(b);return (x>y?1:x<y?-1:0)*S.refDir||a.power-b.power});
  const sel=(k,opts)=>`<label class="fl"><span>${fl[k]}</span><select data-f="${k}"><option value="">${t('any')}</option>${opts.map(([v,l])=>`<option value="${v}" ${F[k]===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
  const propKeys=[...new Set(UNITS.flatMap(u=>u.props))];
  const sortOpts=['power','life','dmg','lpp','dpp','gold','name','fac'];
  const head=(k,cls)=>`<th data-k="${k}" class="${cls||''}${S.refSort===k?' on':''}">${th[k]}${S.refSort===k?`<i class="ar">${S.refDir>0?'▲':'▼'}</i>`:''}</th>`;
  const mods=u=>u.props.map(p=>{const d=PROPS[S.lang][p];return `<span class="mod" title="${esc(d[1])}">${esc(d[0]+(p==='eff'?t('tags')[u.eff]:''))}${u.assumed.includes('props:'+p)?'*':''}</span>`}).join('');
  el.innerHTML=`<h2>${t('tabRef')}</h2>
  <div class="box filters"><input type="search" id="rfq" placeholder="${t('search')}" value="${esc(F.q)}">
   ${sel('fac',SORTF.map(f=>[f,t('fac')[f]]))}${sel('kind',['m','r','t'].map(k=>[k,t('kind')[k]]))}${sel('tag',Object.keys(t('tags')).map(k=>[k,t('tags')[k]]))}
   ${sel('elem',['phys','fire','cold','light','unholy'].map(k=>[k,t('elem')[k]]))}${sel('weak',['fire','cold','light'].map(k=>[k,t('elem')[k]]))}
   ${sel('prop',propKeys.map(p=>[p,PROPS[S.lang][p][0].replace(/: $/,'')]))}
   <label class="fl"><span>${ru()?'Сортировка':'Sort'}</span><select id="rfs">${sortOpts.map(k=>`<option value="${k}" ${S.refSort===k?'selected':''}>${th[k]}</option>`).join('')}</select></label>
   <label class="ck"><input type="checkbox" id="rfm" ${F.mine?'checked':''}>${t('onlyMine')}</label><button class="btn ghost sm" id="rfr">${t('reset')}</button>
   <span class="note">${t('found')}: ${list.length}</span></div>
  <table class="t ref"><colgroup><col class="c-name"><col class="c-kind"><col class="c-num"><col class="c-num"><col class="c-num"><col class="c-num c-x"><col class="c-num c-x"><col class="c-num c-g"><col class="c-wr"><col class="c-props"></colgroup>
  <thead><tr>${head('name')}<th>${th.kind}</th>${head('power','n')}${head('life','n')}${head('dmg','n')}${head('lpp','n c-x')}${head('dpp','n c-x')}${head('gold','n c-g')}<th>${th.wr}</th><th>${th.props}</th></tr></thead><tbody>
  ${list.map(u=>`<tr data-u="${u.id}"><td class="nmc">${img(u)}<div>${uName(u)}<div class="meta"><span class="fac ${u.fac}">${t('fac')[u.fac]}</span>${u.tags.map(x=>' · '+t('tags')[x]).join('')}</div></div></td>
  <td class="kind">${kindTxt(u)}</td>
  <td class="n" data-l="Power">${u.power}</td><td class="n" data-l="${th.life}">${fmt(u.life)}</td><td class="n" data-l="${th.dmg}">${u.dmg}${u.props.includes('twice')?'×2':''}</td><td class="n c-x" data-l="${th.lpp}">${fmt(u.life/u.power)}</td><td class="n c-x" data-l="${th.dpp}">${fmt(dmgEff(u)/u.power,1)}</td><td class="n c-g" data-l="${th.gold}">${u.gold?fmt(u.gold):'—'}</td>
  <td class="wr">${u.vuln.map(e=>`<div class="wk">${elemSpan(e)}${u.assumed.includes('vuln:'+e)?'*':''}</div>`).join('')}${u.res.map(e=>`<div class="rs">${ru()?'защ.':'res.'} ${elemSpan(e)}</div>`).join('')}${u.vuln.length||u.res.length?'':'<span class="note">—</span>'}</td>
  <td class="mods">${mods(u)||'<span class="note">—</span>'}</td></tr>`).join('')}
  </tbody></table><p class="note">${t('assumed')}</p>`;
  const setSort=k=>{if(S.refSort===k)S.refDir*=-1;else{S.refSort=k;S.refDir=['name','fac'].includes(k)?1:-1}save();renderRef()};
  el.querySelectorAll('th[data-k]').forEach(h=>h.onclick=()=>setSort(h.dataset.k));
  $('#rfs').onchange=e=>{S.refSort=e.target.value;S.refDir=['name','fac'].includes(S.refSort)?1:-1;save();renderRef()};
  el.querySelectorAll('select[data-f]').forEach(s=>s.onchange=()=>{F[s.dataset.f]=s.value;save();renderRef()});
  const qi=$('#rfq');qi.oninput=()=>{F.q=qi.value;save();const pos=qi.selectionStart;renderRef();const n=$('#rfq');n.focus();n.setSelectionRange(pos,pos)};
  $('#rfm').onchange=e=>{F.mine=e.target.checked;save();renderRef()};
  $('#rfr').onclick=()=>{S.rf=Object.assign({},DEF.rf);save();renderRef()};
}

// ================= tab 5 =================
function renderHow(){
  const el=$('#p-how');
  if(!ru()){el.innerHTML=`<h2>How it works</h2>
  <h3>Game rules (from game data)</h3><ul>
  <li>Board: 2 rows × 4 cells per side. Enemy is always 2×4. In a castle siege your back-row cell 3 holds the trebuchet. One troop type per cell, any amount; placements usually hold roughly equal Power. Cell Power = count × troop Power.</li>
  <li>Available troops: everything with an Atlas cost (found in the world for gold) plus your faction's stronghold upgrades. Twilight Order and a few Sanguar troops have no cost and appear only as enemies.</li>
  <li><b>Effective against X</b>: 100% more damage to Humans / Beasts / Undead / Gargantuan / Lightweight.</li>
  <li><b>Fire / Cold / Lightning damage</b>: 100% more to troops Vulnerable to it, 50% less to Resistant ones. Nearly all humans are vulnerable to fire, beasts to lightning; only Ancestral Channeler/Guide to cold.</li>
  <li><b>Blocks Ranged Attacks</b>: 75% less ranged damage. <b>Breaks Shields</b>: adjacent enemies cannot block. Thrown weapons count as melee.</li>
  <li><b>Sturdy</b> −50%, <b>Intangible</b> −90% physical damage taken. <b>Hits Twice</b> doubles damage.</li>
  <li>Adjacent = directly in front, behind, left or right. Aligned = same row or column. Endurance +50% life, Inspired +50% damage, Invigorated +100% damage, Siphoned −50% life, Vampiric +20% per other vampiric placement, Unleashed ×2 with no adjacent allies.</li></ul>
  <h3>Model (our assumptions)</h3><ul>
  <li>Battle runs in small time steps. Each cell is a stack; damage scales with survivors.</li>
  <li>Troops hit the nearest enemy in their own column, front row first, then neighbouring columns. Targets Back Line starts with the back row. Back-row melee waits until the front cell of its column falls; ranged and thrown attack from the back.</li>
  <li>Daze = target acts at 50% rate. Healers restore 50% of their damage to adjacent allies. Rebirth revives once at 50% life. Shaman/Zealot turn adjacent melee damage into fire/lightning.</li>
  <li>Not modelled: your character, corpse effects, siege gates, troop ranks.</li></ul>`;return}
  el.innerHTML=`<h2>Как считается</h2>
  <h3>Правила игры (из данных игры)</h3><ul>
  <li>Поле: 2 ряда по 4 клетки у каждой стороны. У врага всегда 2×4. При осаде замка в 3-й клетке вашего заднего ряда стоит требушет, войскам остаётся 7 клеток. В клетку ставится один тип войск в любом количестве, обычно Power в клетках примерно равный. Power клетки = количество × Power войска.</li>
  <li>Доступные вам войска: всё, у чего есть цена Atlas (такие войска можно найти в мире за золото), и улучшения вашей фракции из крепости. Сумеречный Орден и несколько войск Sanguar цены не имеют и встречаются только у врага.</li>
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
  <li>Бой считается мелкими шагами по времени. Клетка — это отряд, его урон падает вместе с числом выживших.</li>
  <li>Каждый бьёт ближайшего врага в своей колонке: сначала передний ряд, потом задний, потом соседние колонки. «Бьёт по тылу» начинает с заднего ряда. Ближний бой из заднего ряда ждёт, пока не падёт передняя клетка его колонки. Дальний бой и метатели бьют из заднего ряда сразу.</li>
  <li>Оцепенение: цель действует вдвое реже. «Вблизи» действует на передний ряд напротив, «вдали» — на задний ряд в колонке.</li>
  <li>Лекари восстанавливают соседям 50% своего урона. Возрождение срабатывает один раз и возвращает 50% жизни. Шаманка и поборник переводят урон соседей ближнего боя в огонь или молнию.</li>
  <li>Не учтены: ваш персонаж (в игре вы сами добиваете тыл врага), взрывы и подъём трупов, ворота при осаде, ранги войск.</li>
  <li>Две уязвимости помечены * — их нет ни в одном источнике, они взяты по аналогии: «Фаридунская пронзательница» уязвима к огню, «Змея-ворожея» уязвима к молнии. То, что «Каменит-снайпер» бьёт по тылу, взято из описания войска.</li></ul>`;
}

// ================= shell =================
function applyStatic(){
  document.documentElement.lang=S.lang;
  document.querySelectorAll('[data-t]').forEach(e=>{e.innerHTML=t(e.dataset.t)});
  document.title=t('title')+' · PoE2';
  document.querySelectorAll('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.lang));
  document.querySelectorAll('#faction button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.fac));
  $('#optAll').checked=S.showAll;
}
function showTab(){
  tip.hidden=true;
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===S.tab));
  document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!=='p-'+S.tab);
  ({one:renderOne,board:renderBoard,pool:renderPool,ref:renderRef,how:renderHow})[S.tab]();
}
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>{S.lang=b.dataset.v;tipFor=null;save();applyStatic();showTab()});
document.querySelectorAll('#faction button').forEach(b=>b.onclick=()=>{S.fac=b.dataset.v;save();applyStatic();showTab()});
$('#optAll').onchange=e=>{S.showAll=e.target.checked;save();showTab()};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;save();showTab()});
applyStatic();showTab();
})();
