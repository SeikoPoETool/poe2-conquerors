// Conquerors of Wraeclast (PoE2 1.0) troop data.
// Stats (Power / Life / Damage / Gold): poe2db.tw/us/Conquerors_of_Wraeclast_league
// Properties, elements, Vulnerable/Resistant: metabot.gg (1.0.0 client data) + poe2db ability text
// RU names: poe2db.tw/ru (game localisation). "*" in note = value assumed, not listed by any source.
//
// U(id, en, ru, fac, tags, kind, power, life, dmg, gold, elem, vuln, res, props, img, src, extra)
//  fac:  ezo | mar | kar | neu (unaligned, hireable) | two (Twilight Order, enemy only) | san (Sanguar)
//  tags: human beast undead garg light
//  kind: m melee | r ranged | t thrown (limited range, counts as melee)
//  elem: phys fire cold light unholy (zealot: light + unholy)
//  props: see PROPS in app.js
(function(){
const L=[];
function U(id,en,ru,fac,tags,kind,power,life,dmg,gold,elem,vuln,res,props,img,src,extra){
  L.push(Object.assign({id,en,ru,fac,tags:tags?tags.split(' '):[],kind,power,life,dmg,gold:gold||0,
    elem:elem.split('+'),vuln:vuln?vuln.split(' '):[],res:res?res.split(' '):[],props:props?props.split(' '):[],img,src:src||''},extra||{}));
}
// ---------- Unaligned (hire from Varek / recruitment outposts) ----------
U('azak_spear','Azak Spearfighter','Азакский копьеметатель','neu','human','m',7,611,57,350,'phys','fire','','eff:garg','Neutral-SavageSpear');
U('azak_throat','Azak Throatcutter','Азакский горлорез','neu','human','m',3,336,27,150,'phys','fire','','','Neutral-SavageDagger');
U('azak_mauler','Azak Mauler','Азакский костолом','neu','human garg','m',11,1360,95,550,'phys','fire','','','Neutral-SavageGiant');
U('azak_shaman','Azak Shaman','Азакская шаманка','neu','human','r',7,184,21,350,'phys','fire','','empFire','Neutral-SavageShaman');
U('tortoise','Elephant Tortoise','Слоновая черепаха','neu','beast garg','m',32,3392,120,1600,'phys','light','','eff:light','Neutral-Rhino');
U('quadrilla','Quadrilla','Квадрилла','neu','beast','m',10,816,87,500,'phys','light','','breakS','Neutral-Quadrilla');
U('lm_brute','Lost Men Brute','Громила заблудших','neu','human','m',6,789,38,300,'phys','fire','','blockR','Neutral-BoneCultistShield');
U('lm_zealot','Lost Men Zealot','Поборник заблудших','neu','human','r',7,184,14,350,'light+unholy','fire','','empLight','Neutral-BoneCultistZealot');
U('osseodon','Drudge Osseodon','Тягловой остеодонт','neu','beast garg','m',12,2368,76,600,'phys','light','','','Neutral-BoneCultistBeast');
U('wardrum','Wardrum Kin','Родич-барабанщик','neu','light','m',9,144,8,450,'phys','','','inspire','Neutral-GoblinDrummer');
U('shaman_kin','Shaman Kin','Родич-шаман','neu','light','r',5,128,13,250,'light','','','','Neutral-GoblinShaman');
U('feral_kin','Feral Kin','Дикий родич','neu','light','m',2,288,8,100,'phys','','','twice','Neutral-GoblinStabber3');
U('behemoth','Subdued Behemoth','Укрощённый исполин','neu','beast garg','m',18,1216,37,900,'phys','light','','','Neutral-GoblinBeast');
U('gargoyle','Gargoyle Demon','Демон-гаргулья','neu','','m',8,825,42,400,'phys','','','sturdy blockR','Neutral-Gargoyle');
U('necro','Spined Necromancer','Хребетный некромант','neu','','m',6,672,54,300,'unholy','','','summon','Neutral-SpinedNecromancer');
U('gem_sniper','Gemling Sniper','Каменит-снайпер','neu','human','r',9,144,18,450,'phys','fire','','backline*','Neutral-GemlingArcher');
U('gem_shield','Gemling Shieldbearer','Каменит-щитоносец','neu','human','m',11,2038,42,550,'phys','fire','','blockR','Neutral-GemlingShield');
U('ghoul','Skulking Ghoul','Таящийся упырь','neu','undead','m',1,144,8,50,'phys','','','vamp','Neutral-Ghoul');
// ---------- Twilight Order (enemy only, no recruit cost on any source) ----------
U('to_archer','Faithful Archer','Верующая лучница','two','human','r',9,144,24,0,'fire','fire','','','TwilightOrder-Archer');
U('to_axe','Righteous Axewielder','Праведник с топором','two','human','m',9,672,61,0,'fire','fire','','','TwilightOrder-Axe');
U('to_priest','Twilight Order Priest','Жрец Сумеречного Ордена','two','human','r',7,1168,17,0,'phys','fire','','regen','TwilightOrder-Cleric');
U('to_officer','Twilight Order Officer','Офицер Сумеречного Ордена','two','human','m',8,736,52,0,'phys','fire','','endur','TwilightOrder-Officer');
U('to_soldier','Twilight Order Soldier','Солдат Сумеречного Ордена','two','human','m',6,533,50,0,'phys','fire','','blockR','TwilightOrder-Soldier');
// ---------- Ezomyte ----------
U('ezo_soldier','Ezomyte Soldier','Эзомитский солдат','ezo','human','m',4,512,26,200,'phys','fire','','blockR','Ezomyte-GuardSword','Barracks I');
U('ezo_champion','Ezomyte Champion','Эзомитский чемпион','ezo','human','m',8,1024,52,0,'phys','fire','','blockR','Ezomyte-GuardSwordUpgrade','Barracks III',{up:'ezo_soldier'});
U('ezo_sharp','Ezomyte Sharpshooter','Эзомитский стрелок','ezo','human','r',4,160,10,200,'fire','fire','','','Ezomyte-GuardArcher','Archery Range I');
U('hedge_knight','Hedge Knight','Вольный рыцарь','ezo','human','m',8,608,54,400,'phys','fire','','eff:undead','Ezomyte-Knight','Iron Hall I');
U('royal_knight','Royal Knight','Королевский рыцарь','ezo','human','m',12,912,73,0,'phys','fire','','eff:undead immUnholy','Ezomyte-KnightUpgrade','Iron Hall II',{up:'hedge_knight'});
U('longbow','Ezomyte Longbowman','Эзомитский лучник','ezo','human','r',9,144,12,0,'fire','fire','','backline','Ezomyte-GuardArcherUpgrade','Archery Range III',{up:'ezo_sharp'});
U('cult_archer','Cultist Archer','Культистка-лучница','ezo','human light','r',7,64,19,350,'phys','fire','','eff:beast','Ezomyte-PictBow','Clanless Thicket');
U('cleaver','Ezomyte Cleaver','Рубайла эзомитов','ezo','human','m',6,736,52,300,'phys','fire','','','Ezomyte-MercenaryAxe','Tavern I');
U('adventurer','Adventurer','Приключенец','ezo','human','m',9,1208,56,0,'phys','fire','','endur','Ezomyte-MercenaryAxeUpgrade',"Adventurer's Guild",{up:'cleaver'});
U('thaum','Iron Thaumaturgist','Железная колдунья','ezo','human','r',8,176,21,400,'fire','fire','','','Ezomyte-FireMage','Mage Academy I');
U('pyro','Iron Pyromancer','Железный пиромант','ezo','human','r',13,298,33,0,'fire','','fire','','Ezomyte-FireMageUpgrade','Thaumaturgic Wing',{up:'thaum'});
U('seraph','Seraph of Blind Devotion','Серафим слепой веры','ezo','','m',40,9000,200,2000,'phys','','','endur rebirth','Ezomyte-Angel','Cathedral');
U('spriggan','Skeleton Spriggan','Спригган-скелет','ezo','','r',6,192,23,300,'phys','fire','','regen','Ezomyte-TwigMonster','Draiocht Grove I');
U('druid_spr','Druidic Spriggans','Спригганы друидов','ezo','','r',9,192,35,0,'phys','fire','','regen','Ezomyte-SeidrOracle','Draiocht Grove II',{up:'spriggan'});
U('cult_witch','Cultist Witch','Культистка-ведьма','ezo','human','r',6,96,24,300,'phys','fire','','explode','Ezomyte-PictShaman',"Witchdoctor's Hut");
U('soothsayer','Cultist Soothsayer','Культистка-прорицательница','ezo','human','r',10,128,32,0,'phys','fire','','invig explode','Ezomyte-PictShamanUpgrade','Occult Altar',{up:'cult_witch'});
// ---------- Maraketh ----------
U('far_spear','Faridun Spearwoman','Фаридунская копейщица','mar','human light','m',5,464,32,250,'phys','fire','','eff:beast','Maraketh-FaridunSpearwoman','Spearfighter Garrison I');
U('javelin','Faridun Javelineer','Фаридунская метательница дротиков','mar','human','t',5,464,24,250,'phys','fire','','','Maraketh-FaridunJavelineer','Javelin Range I');
U('impaler','Faridun Impaler','Фаридунская пронзательница','mar','human','m',11,752,76,0,'light','fire*','','','Maraketh-FaridunImpaler','Dekharas Arsenal',{up:'far_spear'});
U('heavy_inf','Faridun Heavy Infantry','Фаридунский тяжёлый пехотинец','mar','human','m',7,1163,33,0,'phys','fire','','blockR','Maraketh-FaridunHeavyInfantry','Red Guard Barracks I',{up:'far_spear'});
U('swordsman','Faridun Swordsman','Фаридунский мечник','mar','human','m',6,352,32,300,'phys','fire','','twice','Maraketh-FaridunSwordsman','Crimson Blade Hall I');
U('butcher','Faridun Butcher','Фаридунский мясник','mar','human','m',13,400,100,0,'phys','fire','','eff:human','Maraketh-FaridunButcher',"Sekhema's Keep",{up:'swordsman'});
U('corpse_strider','Faridun Corpse Strider','Фаридунская трупная наездница','mar','undead','t',21,2448,62,0,'light','','','','Maraketh-FaridunCorpseStrider','Blasphemous Spire',{up:'javelin'});
U('tormentor','Faridun Tormentor','Фаридунский истязатель','mar','undead','r',7,80,10,350,'unholy','','','dazeFar','Maraketh-FaridunPlaguebringer','Lost Men Haven I');
U('plaguebringer','Faridun Plaguebringer','Фаридунский носитель чумы','mar','undead','r',11,144,18,0,'unholy','','','dazeFar summon','Maraketh-FaridunPlaguebringerUpgrade','Mescaline Den',{up:'tormentor'});
U('serpent','Serpent Clan','Змеиная соплеменница','mar','beast','m',6,704,28,300,'phys','light','','dazeNear','Maraketh-SerpentClan','Kabala Clan Hatchery I');
U('bew_serpent','Bewitching Serpent','Змея-ворожея','mar','beast','m',11,1360,70,0,'phys','light*','','dazeNear','Maraketh-BewitchingSerpent','Kabala Spirit Lodge',{up:'serpent'});
U('chimera','Chained Chimera','Химера на цепи','mar','beast garg','m',31,4912,78,1550,'fire','light','','twice','Maraketh-ChainedChimera','Chimera Rookery');
// ---------- Karui ----------
U('trawler','Tasalio Trawler','Тральщик Тасалио','kar','human','m',7,592,46,350,'cold','fire','','eff:beast','Karui-TasalioTrawler','Naval Outpost I');
U('warmaster','Honoured Warmaster','Почётная воительница','kar','','m',13,1568,89,0,'phys','','light','','Karui-HonouredWarmaster','Naval Outpost II',{up:'trawler'});
U('spearfisher','Spearfisher','Рыбак с острогой','kar','human','t',7,304,26,350,'phys','fire','','eff:beast','Karui-Spearfisher','Fishing Village I');
U('jade_spear','Jade Spearwoman','Нефритовая копейщица','kar','','t',15,587,80,0,'phys','','light','','Karui-JadeSpearwoman','Fishing Village III',{up:'spearfisher'});
U('karui_warrior','Karui Warrior','Воин каруи','kar','human','m',6,1376,32,300,'phys','fire','','','Karui-KaruiWarrior','Pā Stronghold I');
U('jade_warrior','Jade Warrior','Нефритовый воин','kar','','m',11,1995,44,0,'phys','','light','','Karui-JadeSpearman','Pā Stronghold III',{up:'karui_warrior'});
U('hornbearer','Ancestral Hornbearer','Рог войны предков','kar','human','m',7,720,40,350,'phys','fire','','inspire','Karui-AncestralHornbearer','Pā Stronghold II');
U('anc_warrior','Ancestral Warrior','Воин предков','kar','human','m',9,1760,45,450,'phys','fire','','breakS','Karui-AncestralWarrior','Pā Bulwark I');
U('blackbark','Blackbark Demolisher','Разрушитель чёрной коры','kar','','m',16,2928,64,0,'fire','','','breakS','Karui-BlackbarkDemolisher','Temple of Ngamahu',{up:'anc_warrior'});
U('channeler','Ancestral Channeler','Шаман предков','kar','','r',8,224,31,400,'cold','fire cold light','','intang','Karui-AncestralChanneler','Ancestral Shrine I');
U('guide','Ancestral Guide','Проводник предков','kar','','r',14,480,45,0,'cold','fire cold light','','intang spiritGuide','Karui-AncestralChannelerUpgrade','Sanctum of Hinekora',{up:'channeler'});
U('primal','Primal Spirit','Первобытный дух','kar','beast','m',10,1560,70,500,'phys','light','','unstop','Karui-PrimalSpirit','Forest of Tawhoa');
U('ravager','Ngamahu Ravager','Разоритель Нгамаху','kar','beast','m',16,1880,90,0,'fire','light','','unstop','Karui-NgamahuRavager','Volcano I',{up:'primal'});
U('devastator','Ngamahu Devastator','Опустошитель Нгамаху','kar','beast','m',26,1936,152,0,'fire','light','fire','unstop','Karui-NgamahuRavagerUpgrade','Volcano II',{up:'ravager'});
// ---------- Sanguar (vampire army) ----------
U('winged','Winged Horror','Крылатый ужас','san','undead','r',4,64,16,200,'light','','','vamp','Vampires-Winged');
U('blood_horde','Blood Horde','Кровавая орда','san','undead','m',7,1392,44,350,'phys','','','vamp','Vampires-Cretin');
U('blood_army','Blood Army','Кровавая армия','san','undead','m',14,2304,103,700,'phys','','','vamp','Vampires-CourtesanUpgrade');
U('san_chimera','Sanguar Chimera','Сангуарская химера','san','undead','m',36,3600,125,1800,'phys','','','vamp unleash','Vampires-Chimera');
U('bb_archer','Bloodbound Archer','Верующая лучница (вампир)','san','undead','r',13,160,40,650,'phys','','','vamp siphon','Vampires-Archer');
U('poleaxe','Execratus Poleaxe','Клеймённая алебардистка','san','undead','m',7,328,21,350,'phys','','','vamp undying','Vampires-Spearwoman');
U('bb_axe','Bloodbound Axewielder','Праведник с топором (вампир)','san','undead','m',13,1616,280,650,'phys','','','vamp martyr','Vampires-Axe');
U('bb_priest','Bloodbound Priest','Жрец Сумеречного Ордена (вампир)','san','undead','r',15,2160,40,0,'phys','','','vamp','Vampires-Cleric');
U('bb_officer','Bloodbound Officer','Офицер Сумеречного Ордена (вампир)','san','undead','m',10,1664,48,500,'phys','','','vamp endur','Vampires-Officer');
U('bb_retinue','Bloodbound Retinue','Офицер Сумеречного Ордена (вампир, свита)','san','undead','m',15,2800,100,750,'phys','','','vamp endur','Vampires-KnightUpgrade');
U('bb_soldier','Bloodbound Soldier','Солдат Сумеречного Ордена (вампир)','san','undead','m',6,918,32,0,'phys','','','vamp blockR','Vampires-Soldier');
U('wyvern','Wyvern Bat','Виверновая летучая мышь','san','undead','m',25,2816,87,1250,'phys','','','vamp dazeNear','Vampires-Bat');

// normalise "assumed" markers (*) into a list
for(const u of L){
  u.assumed=[];
  for(const k of ['vuln','props']) u[k]=u[k].map(x=>{if(x.endsWith('*')){x=x.slice(0,-1);u.assumed.push(k+':'+x)}return x});
  u.eff=null;
  u.props=u.props.filter(p=>{if(p.startsWith('eff:')){u.eff=p.slice(4);return false}return true});
  if(u.eff) u.props.unshift('eff');
}
window.UNITS=L;
// synthetic reference line (not a real troop): median melee life/Power and damage/Power, used to test back-row support
const W={id:'_wall',en:'Reference front line',ru:'Условный передний строй',fac:'neu',tags:[],kind:'m',power:1,life:110,dmg:6,gold:0,elem:['phys'],vuln:[],res:[],props:[],img:'Ezomyte-GuardSword',src:'',assumed:[],eff:null};
window.UNIT=Object.fromEntries(L.map(u=>[u.id,u]));
window.UNIT._wall=W;
})();
