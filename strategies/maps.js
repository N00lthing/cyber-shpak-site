/* Maps, plans and grenades. Coordinates run 0-100 across the in-game radar, x to the right and y down.
   the ground itself is in shapes.js; `low` moves the lower floor of Nuke to a free place beside the upper one
   labels [callout, x, y], the most important first: when there is no space the later ones are hidden
   nades  id: [kind, side, name, landing point, throwing point or null, where to throw from ('' = the guides don't say), what it does, video]
          video: d: is a page on dknades.com, c: on cs2util.com; the throwing point is the one from that page; ! means filmed before the map was changed
   yt     id: 'YouTube video, seconds from-to, * when the clip shows another spot or another kind of throw'; played on the page by YouTube's own player
   plans  steps: [text, grenade ids, routes, player positions] */
const MAPS = [
{
  id:'mirage', name:'Mirage', ct:52.2, rounds:1742, view:[8,12,86,76],
  about:'Усе вирішує мід: хто його тримає, той обирає точку.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_mirage/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-mirage-guide'],['Смоки з фото, BLAST','https://blast.tv/article/cs2-mirage-smokes'],['ExpCarry','https://expcarry.com/cs2-mirage-smokes-lineups']],
  sites:[['A',54,76],['B',23,28]],
  labels:[['T респ',87.5,36],['CT респ',31,70],['Window',38,50],['Connector',50.5,54],['Short',46,34],['Top Mid',66,44],['T Ramp',76,60],['Palace',76,75],['Apps',50,23],['Jungle',42,60.5],['Market',24,43],['Stairs',53,64]],
  first:['win','jun','ct'],
  yt:{win:'UwAS-qZ7_JU', con:'CarWdxx1Xe8 434-463', jun:'9QScYttD3OE 188-223', sta:'9QScYttD3OE 221-265 *', ct:'9QScYttD3OE 127-189', fbx:'zEQ_LxHka9A', fa:'xPCYPKFG44E 529-547', fm:'Xv1IWhorWaM *', mw:'Pd_J4g_gT-0', md:'Pd_J4g_gT-0', van:'CarWdxx1Xe8 533-546', ben:'xPCYPKFG44E 766-780 *', fb:'u4iqihJis2k 180-213', ram:'x3b7pW_kgh8', apt:'hvy52GDJEjA *'},
  nades:{
    win:['smoke','T','Window',[39,52],[90.9,34.5],'З респи T. Кидок у стрибку','Закриває снайперу вікно на мід','d:window-smoke-t-spawn'],
    con:['smoke','T','Connector',[50.5,51],[90.9,32.7],'З респи T. Кидок у стрибку','Відрізає A від міду','d:connector-smoke-t-spawn'],
    jun:['smoke','T','Jungle',[43,60.5],[80.9,53.7],'Перед T Ramp, праворуч від дверей. Кидок у стрибку','Закриває Jungle і Connector','c:smoke/jungle-connector-smoke-from-a-ramp'],
    sta:['smoke','T','Stairs',[52,64],[85.5,56.6],'Перша сходинка підйому до T Ramp. Звичайний кидок','Прибирає кути, які видно з Ramp','d:default-stairs-smoke'],
    ct:['smoke','T','CT',[37,78],[80.8,53.7],'Те саме місце, що й для Jungle. Кидок у стрибку','Зупиняє ротацію з респи CT','d:ct-smoke-right-door'],
    fbx:['fire','T','Firebox',[58,73],[62.5,61.2],'З Tetris. Звичайний кидок','Виганяє гравця з-за ящиків','c:molotov/fire-box-default-molotov-from-tetris'],
    fa:['flash','T','Флешка на A',[58,70],[63.5,79.7],'З Palace. Звичайний кидок','Сліпить точку, коли Ramp і Palace виходять разом','d:flash-a-execute-palace'],
    fm:['flash','T','Флешка на Top Mid',[58,45],[72.8,21.8],'Від візка перед виходом на мід. Кидок у стрибку','Дає вийти на мід без сухого піку','c:flash/mid-flash-from-cart'],
    mw:['smoke','T','Market Window',[27,39],[60,16.1],'З будинку T, дорогою до Apps. Кидок у стрибку','Закриває вікно Market','d:default-market-window-smoke'],
    md:['smoke','T','Market Door',[18.6,40.5],[60,16.1],'Те саме місце, що й для Market Window. Кидок у стрибку','Закриває двері Market','d:default-market-main-smoke'],
    van:['fire','T','Van',[18,19],null,'','Прибирає захисника біля фургона'],
    ben:['fire','T','Bench',[13,27],[35.9,17.7],'З Apps. Звичайний кидок','Прибирає захисника біля лавки','c:molotov/bench-molotov-from-b-apartments'],
    fb:['flash','T','Флешка на B',[26,24],[59.9,22.2],'З провулка перед Apps. Два кроки розбігу і кидок у стрибку','Прикриває вихід з Apps','c:flash/air-pop-flash-for-b-rush-from-back-alley'],
    ram:['smoke','CT','T Ramp',[75,62],[41.2,63.3],'З Jungle. Кидок у стрибку','Гальмує раш через Ramp','c:smoke/ramp-smoke-from-jungle'],
    apt:['smoke','CT','Apps',[36,18.5],[15.9,35.7],'З точки B, від дверей Kitchen. Звичайний кидок','Закриває вихід з Apps','d:smoke-b-apartments-kitchen-door-behind-ct'],
    pal:['fire','CT','Вихід з Palace',[65,75],[46.8,59.3],'З Jungle, кидок з розбігу','Затримує вихід з Palace','d:molotov-palace-jungle']
  },
  plans:[
    {s:'T',t:'Контроль міду',w:'База на початок раунду, коли ще не знаєш, де слабше.',steps:[
      ['Двоє зі спавну кидають Window і Connector.',['win','con'],[]],
      ['Флешка над Top Mid, троє виходять разом і тримають дистанцію для трейду.',['fm'],['87,38 87,24 70,23 69,42 57,45']],
      ['Дивіться, де менше опору. Через Connector тиснете на A, через Short на B.',[],['57,45 50.5,46 50.5,58','57,42 46,41 46,30']]]},
    {s:'T',t:'Вихід на A: Ramp і Palace',w:'Найчастіша атака на Mirage.',steps:[
      ['Троє підходять до Ramp, двоє до Palace. Без шуму.',[],['87,40 87,54 77,55 76,60','89.5,42 89.5,61.5 83,62 83,75 72,75']],
      ['Три смоки: Jungle, Stairs і CT. Вони відрізають усі ротації.',['jun','sta','ct'],[]],
      ['Молотов у Firebox, потім флешка над точкою.',['fbx','fa'],[]],
      ['Ramp і Palace виходять одночасно. Став бомбу і тримай Ramp, Palace і Jungle.',[],['76,60 76,63.6 58,63.8 56,71','72,75 71,78.6 64.6,78.7 63.5,74 58,75']]]},
    {s:'T',t:'Спліт B: Apps і Short',w:'Після тиску на A або коли мід уже ваш.',steps:[
      ['Троє займають Apps, двоє тримають Short.',[],['87,24 74.8,20.5 74.4,17.4 60.5,17 57,22.9 42,22','66,44 47,42 46,34']],
      ['Смоки Market Window і Market Door відрізають допомогу з CT.',['mw','md'],[]],
      ['Молотови у Van і Bench, флешка над виходом.',['van','ben','fb'],[]],
      ['Apps і Short заходять разом. Гравець з Short ловить ротацію з міду.',[],['42,22 40,18.9 27.3,18.6 25.6,24','46,34 46,29.5 32,28']]]},
    {s:'CT',t:'Захист 2-1-2',w:'Базова розстановка, якщо про суперника нічого не знаєш.',steps:[
      ['Двоє на A, один на міді, двоє на B.',[],[],[[50,64],[45,80],[39,50],[22,42],[14,30]]],
      ['Гравець міду робить один постріл з Window і відходить до Connector.',[],['39,50 39,57 44,60 50,58']],
      ['Чуєш раш на A: смок на Ramp і вогонь під Palace.',['ram','pal'],[]],
      ['Чуєш раш на B: смок на Apps. Далі чекайте на ротацію, а не виходьте по одному.',['apt'],[]]]}
  ]
},
{
  id:'inferno', name:'Inferno', ct:46.5, rounds:600, view:[4,4,93,90],
  about:'Раунд починається на Banana. Хто її забрав, той диктує темп.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_inferno/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-inferno-guide'],['Смоки з фото, BLAST','https://blast.tv/article/cs2-inferno-smokes'],['ExpCarry','https://expcarry.com/cs2-inferno-smokes-lineups']],
  sites:[['A',81,68],['B',48.5,22]],
  labels:[['T респ',11,68],['CT респ',90,33],['Banana',48,43],['Top Mid',69,63],['Арка',77.5,49],['Library',91,51],['Pit',88,83],['Apps',72,83.6],['Short',74,76.5],['Мід',54,65],['Coffins',44,14],['CT',67,21.5],['Moto',87.5,61],['Second Mid',46,78.5],['Dark',43,27.5]],
  first:['ctb','cof','pit'],
  yt:{ctb:'CarWdxx1Xe8 1971-1998 *', cof:'j3bIGO6skpI', nbx:'3jFrG4xqy_c 124-176 *', drk:'O52ZVhoinz0 *', fbn:'bCuck5TrjyU 13-42 *', fbb:'dJeYXXg30PQ', mot:'CarWdxx1Xe8 2091-2113 *', arc:'xRT4CDm91Xs 348-360', pit:'oXw-8xLWJRc', fas:'CarWdxx1Xe8 2127-2153 *', ban:'mAiM0zMnfh4 1013-1042 *', car:'8UXlCgPXBeE', mid:'iNx7RfY1DHM'},
  nades:{
    ctb:['smoke','T','CT на B',[57.5,22.5],[47.5,45.7],'З Banana, біля газового щитка. Звичайний кидок','Закриває вихід CT на B і позицію з бусту','d:ct-smoke-gas-sign'],
    cof:['smoke','T','Coffins',[44,14],[49,44],'З Banana, у кутку. Кидок у стрибку','Прибирає кут Coffins','d:coffins-smoke-corner-banana'],
    nbx:['fire','T','New Box',[43.5,20.5],[51.1,36.9],'З Banana, від машини. Звичайний кидок','Виганяє з-за ящика при виході','d:molly-triple-car-cars'],
    drk:['fire','T','Dark',[43,27],[50.7,40.6],'З Banana, від низької стінки. Кидок у стрибку','Прибирає гравця в темному кутку','c:molotov/dark-molotov-from-half-wall'],
    fbn:['flash','T','Попфлешка Banana',[49,38],[41,50],'Знизу Banana, кидок з розбігу','Сліпить верх Banana перед виходом','d:flash-car-bottom-banana'],
    fbb:['flash','T','Флешка на B',[49,20],null,'','Над точкою в момент виходу'],
    mot:['smoke','T','Moto',[87.5,60],[56.1,72.3],'З міду, з-під Balcony. Кидок у стрибку','Відрізає Library і CT від точки A','d:moto-smoke-under-balcony'],
    arc:['smoke','T','Арка',[77.5,47],[57.7,82.9],'З Second Mid. Кидок у стрибку','Зупиняє ротацію через арку','d:arch-smoke-second-mid'],
    pit:['fire','T','Pit',[88,82],[72.7,84.7],'З коридору Apps, кидок з розбігу','Виганяє захисника з Pit','d:molly-pit-apps-0'],
    fas:['flash','T','Флешка на A',[80,71],[49,63.5],'З міду, кут біля стіни. Кидок у стрибку','Для спільного виходу з Balcony і Short','c:flash/a-site-flash-from-mid'],
    ban:['smoke','CT','Banana',[48,43],[61,21.7],'З боку CT. Кидок у стрибку','Зупиняє рух по Banana','d:ct-side-smoke-banana'],
    car:['fire','CT','Car',[52,37],[51.9,26],'З точки B, від першого ящика. Звичайний кидок','Виганяє з-за машини на Banana','d:molotov-car-b-site-1st-behind-ct'],
    apf:['fire','CT','Низ Apps',[64,79],[79.6,82.5],'З Balcony, кидок з розбігу','Гальмує раш через Apps','d:molly-apartments-balcony'],
    mid:['smoke','CT','Мід',[64,66.5],[73.1,53.2],'Від арки. Звичайний кидок','Сповільнює вихід на Top Mid','d:smoke-mid-arch']
  },
  plans:[
    {s:'T',t:'Banana і вихід на B',w:'Основний план: спершу Banana, потім точка.',steps:[
      ['Троє йдуть на Banana за попфлешкою. Забирайте її поступово, не бігом.',['fbn'],['11.9,68 12,72.5 16.2,72.5 17.4,66.5 25.6,66.2 35,60.7 44,59.8 45,51 49,41']],
      ['Смоки CT і Coffins.',['ctb','cof'],[]],
      ['Молотови в New Box і Dark, флешка над точкою.',['nbx','drk','fbb'],[]],
      ['Виходьте разом. Після планту тримайте Banana і CT.',[],['49,41 57,36 57,27 50,23']]]},
    {s:'T',t:'A: Apps і Short',w:'Коли захист витрачає людей і гранати на Banana.',steps:[
      ['Двоє в Apps, двоє на Top Mid, один лишається шуміти на Banana.',[],['11,70 12,79.7 16.6,80.3 18.2,84.2 24.8,84.2 34.2,78 60,78.3 65.4,80.3 66.6,83.5 78,83.5','28,67 35.4,60.7 42.8,61 46,64 68,66','44,60 45,52']],
      ['Смоки Moto і Арка відрізають Library та CT.',['mot','arc'],[]],
      ['Молотов у Pit, потім флешка.',['pit','fas'],[]],
      ['Balcony і Short виходять одночасно.',[],['78,83.5 79.9,81.1 81.4,80.3 81.1,72','68.4,66 69.8,76 78.5,75.8 80,70']]]},
    {s:'T',t:'Фейк B, перехід на A',w:'Якщо CT ротуються на перший шум.',steps:[
      ['Троє показують Banana: флешка, постріли, смок CT.',['fbn','ctb'],['28,65 35,60.7 44,59.8 45,51 48,43']],
      ['Двоє тихо стоять у Second Mid і чекають на ротацію.',[],['11,70 12,79.7 16.6,80.3 18.2,84.2 24.8,84.2 34.2,78 50,78']],
      ['Лишіть одного на Banana. Решта забирає Top Mid і виходить на A зі смоком Moto.',['mot','fas'],['44.5,57 44.3,62.5 68.7,66 70,76 79,75.5','50,78.5 58,78 58,67 68,66']]]},
    {s:'CT',t:'Захист 2-1-2',w:'Двоє на B, гравець арки допомагає обом точкам.',steps:[
      ['Двоє на B, один біля арки, двоє на A.',[],[],[[52,37],[44,16],[77.5,47],[91,50],[87,80]]],
      ['Боріться за Banana гранатами: смок і вогонь у Car.',['ban','car'],[]],
      ['На міді смок, під Apps вогонь. Не ротуйся на перший шум з Banana.',['mid','apf'],[]],
      ['Збережи один смок на ретейк.',[],['77.5,43 74.8,39 74.8,22.3 62,23']]]}
  ]
},
{
  id:'dust2', name:'Dust 2', ct:49.4, rounds:3217, view:[2,0,96,99],
  about:'Проста мапа, де вирішують тайминг і спільний вихід з двох боків.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_dust2/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-dust2-guide'],['Смоки й флешки, Sportskeeda','https://sportskeeda.com/esports/cs2-dust-2-lineup-guide-best-nades-smokes'],['ExpCarry','https://expcarry.com/fr/smokes-dust-2-cs2-guide']],
  sites:[['A',79.5,15.5],['B',20,12]],
  labels:[['T респ',38,90],['CT респ',58,20],['Long',86,38],['Short',63,35],['Мід',47,53],['Long Doors',69,60],['Upper Tunnel',14,46],['Mid Doors',45,35],['Lower',36,40.5],['Pit',88,62],['Xbox',50,41],['B Doors',26,24],['Window',26,13],['Car',89,27],['Back Plat',10,8]],
  first:['xbx','ctx','bdr'],
  yt:{xbx:'Skh6cMwNyCQ 37-72', acr:'CarWdxx1Xe8 172-191 *', ctx:'CqJlqmRx50U', car:'CarWdxx1Xe8 156-173 *', flo:'Oi3VJdUm_EE', faa:'rKWeOfcTN44 682-699 *', bdr:'QqCM9LtM4_M', bwi:'QqCM9LtM4_M', plt:'Skh6cMwNyCQ 270-305 *', fbb:'Skh6cMwNyCQ 372-402', mct:'Skh6cMwNyCQ 191-246', tun:'yQJGBU9A74w', lon:'Skh6cMwNyCQ 781-824 *', inc:'Skh6cMwNyCQ 825-850'},
  nades:{
    xbx:['smoke','T','Xbox',[47.5,40],[43.6,86.6],'З респи T, у кутку. Кидок у стрибку','Дає перейти з міду на Short','d:fast-x-box-smoke'],
    acr:['smoke','T','A Cross',[84,24],[74.9,48.1],'З Long, від синього контейнера. Звичайний кидок','Прикриває перехід з Long на точку','c:smoke/a-site-cross-smoke-from-blue-box'],
    ctx:['smoke','T','CT',[65,22],[59.3,42.2],'Зі Short. Звичайний кидок','Закриває респу CT від точки A','c:smoke/ct-spawn-smoke-for-cross-from-short'],
    car:['fire','T','Car',[90,27],[73.8,54.4],'На виході з Long Doors. Кидок у стрибку','Виганяє з-за машини','d:molotov-long-car'],
    goo:['fire','T','Goose',[80,7],[64.5,28.7],'Зі Short. Звичайний кидок','Прибирає дальній кут на A','c:molotov/goose-molotov'],
    flo:['flash','T','Флешка Long',[72,50],[71.4,64.3],'Усередині Long Doors. Звичайний кидок','Сліпить тих, хто тримає вихід з дверей','c:flash/long-doors-solo-pop-flash'],
    faa:['flash','T','Флешка на A',[78,18],[90.1,48],'З Long, під стіною. Кидок у стрибку','Для спільного виходу з Long і Short','c:flash/a-site-pop-flash-from-long-cafe'],
    bdr:['smoke','T','B Doors',[27,24],[25.4,61],'Перед входом у тунель. Кидок у стрибку','Відрізає ротацію через двері','d:default-b-doors-smoke'],
    bwi:['smoke','T','B Window',[26,13],[25.4,61],'Те саме місце, що й для B Doors. Кидок у стрибку','Закриває вікно на B','d:default-b-window-smoke'],
    plt:['fire','T','Back Plat',[10,7],[31.4,25.9],'Від B Doors, з ящика в кутку. Кидок у стрибку','Прибирає захисника в глибині точки, коли заходиш з міду','c:molotov/b-site-back-plat-molotov'],
    fbb:['flash','T','Флешка на B',[16,22],[15.4,48.9],'З Upper Tunnel, з відскоком від стіни. Звичайний кидок','Сліпить точку перед виходом','c:flash/b-rush-entry-bounce-flash'],
    mct:['smoke','T','Mid CT',[45,27],[48.8,42],'Від Xbox. Кидок у стрибку','Закриває CT на міді','d:default-mid-b-smoke'],
    tun:['smoke','CT','Вихід з тунелю',[11,35],[28.4,21],'З точки B, від дверей, кидок з розбігу','Зупиняє раш на B','d:smoke-upper-tunnel-b-doors'],
    lon:['smoke','CT','Long Doors',[69,57],[77.3,19.1],'З точки A, від переходу. Кидок у стрибку','Затримує вихід на Long','c:smoke/a-door-smoke-from-cross'],
    inc:['fire','CT','Вогонь на Long',[71,52],null,'','Збиває тайминг рашу. HE теж підходить']
  },
  plans:[
    {s:'T',t:'Спліт A: Long і Short',w:'Найчастіша атака на Dust 2.',steps:[
      ['Троє беруть Long за флешкою. Перший виходить, другий одразу трейдить.',['flo'],['48,92 58,86 66.6,73 69,62 70,51 84,49']],
      ['Смок Xbox, і двоє переходять з міду на Short.',['xbx'],['46,84 45,64 48,50 50,39 63,38']],
      ['Смоки CT і A Cross, молотови в Car і Goose.',['ctx','acr','car','goo'],[]],
      ['Флешка, і обидві групи виходять разом.',['faa'],['84,49 87,36 86,24 82,17','63,38 63,24 76,16']]]},
    {s:'T',t:'Швидкий B',w:'Коли захист тягнеться до A.',steps:[
      ['Четверо в Upper Tunnel, один тримає Lower, щоб не зайшли в спину.',[],['30,90 16,78 17,62 18,52 14,46','20,46 32,41']],
      ['Смоки B Doors і B Window.',['bdr','bwi'],[]],
      ['Молотов у Back Plat і флешка.',['plt','fbb'],[]],
      ['Заходьте разом, чистьте машину і ящики, ставте бомбу.',[],['14,46 11,38 12,26 18,14']]]},
    {s:'T',t:'Мід і B з двох боків',w:'Проти сильного гравця на B.',steps:[
      ['Забираєте мід зі смоком Mid CT.',['mct'],['46,84 45,64 46,40']],
      ['Двоє в тунелі чекають сигналу.',[],['17,62 18,52 14,46 11,40']],
      ['Мід заходить через B Doors, тунель виходить у той самий момент.',['fbb','plt'],['46,40 45,26 30,23 20,20','11,38 11,28 16,18']]]},
    {s:'CT',t:'Захист 2-1-2',w:'Двоє на A, один на міді, двоє на B.',steps:[
      ['Один тримає Long, другий Short. Мід дивиться через двері.',[],[],[[86,24],[68,15],[45,27],[23,14],[10,20]]],
      ['Вогонь або HE на Long Doors на старті, потім смок.',['inc','lon'],[]],
      ['Чуєш біг у тунелі: смок на вихід. Не пікайте тунель удвох одночасно.',['tun'],[]],
      ['Програли Long: відходь на точку, а не вертайся по одному.',[],['86,24 81,14']]]}
  ]
},
{
  id:'nuke', name:'Nuke', ct:46.9, rounds:742, view:[2,24,97,87],
  about:'Дві точки одна над одною. Контроль Outside відкриває обидві.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_nuke/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-nuke-guide'],['Смоки з фото, BLAST','https://blast.tv/article/cs2-Nuke-smokes'],['ExpCarry','https://expcarry.com/cs2-nuke-smokes-lineups']],
  note:'Нижній поверх намальовано окремо ліворуч унизу.',
  low:[-44,35],
  sites:[['A',57.5,50],['B',12.6,88]],
  labels:[['T респ',18,55],['CT респ',82,46.5],['Outside',55,69],['Lobby',46,47],['Ramp',57,35],['Garage',72,68],['Hut',54,55.5],['Heaven',65,46],['Secret',69,73],['Squeaky',50,59],['Silo',46,64],['Mini',61,63.5],['Ramp, низ',13,68],['Double Doors',28.5,89.5],['Decon',22.2,82.6],['Secret, низ',34,102]],
  first:['ws1','ws2','hea'],
  yt:{ws1:'CarWdxx1Xe8 1300-1317', ws2:'CarWdxx1Xe8 1311-1334', gar:'94OUjbRgGhU 163-187', hea:'f-Oa33TzI_A *', fhu:'f6juX7PLCCg', fra:'6_WAimVYF0I 706-734 *', lob:'CarWdxx1Xe8 1469-1488', rmf:'6_WAimVYF0I 1120-1136', sec:'6_WAimVYF0I 828-843'},
  nades:{
    ws1:['smoke','T','Стіна: Mini',[63,66],[30.5,56.5],'З виходу з респи T, біля вантажівки. Кидок у стрибку','Закриває Mini, перша половина стіни','d:first-outside-smoke-truck'],
    ws2:['smoke','T','Стіна: Garage',[64,71],[30.5,56.5],'Те саме місце, що й для першого. Кидок у стрибку','Закриває Garage, друга половина стіни','d:second-outside-smoke-truck'],
    gar:['smoke','T','Garage',[69,66],[35.4,54.1],'Одразу за виходом з респи T. Кидок у стрибку','Прибирає снайпера в Garage','d:garage-smoke-outside-t-spawn'],
    hea:['smoke','T','Heaven',[64,47],[47.9,60.7],'Зі Silo. Звичайний кидок','Гравець зверху не бачить Hut','d:heaven-smoke-silo'],
    hel:['fire','T','Hell',[64,50.5],null,'','Виганяє з кишені під Heaven'],
    fhu:['flash','T','Флешка в Hut',[56,54],[50.4,55.9],'Зсередини Hut. Звичайний кидок','Перед самим виходом з Hut і Squeaky','c:flash/a-site-flash-from-hut'],
    fra:['flash','T','Флешка на Ramp',[57,34],[51.7,46.7],'З Trophy, два кроки розбігу','Від стіни, щоб сліпила за рогом','c:flash/boost-ramp-flash'],
    dec:['smoke','T','Decon',[18.4,82.4],null,'З Trophy, два кроки розбігу','Відрізає ротацію на нижню точку','c:smoke/decon-smoke-from-trophy-room'],
    dbl:['smoke','T','Double Doors',[18.6,89],null,'','Прикриває плант і гру після нього'],
    lob:['fire','CT','Lobby або Squeaky',[50,57],[57.1,47.9],'З точки A, кидок з розбігу','Гальмує раш нагорі','d:lobby-molotov-a-site'],
    rmf:['fire','CT','Ramp',[57,40],null,'','Зупиняє першу хвилю на Ramp'],
    sec:['fire','CT','Secret',[68,73],null,'','Карає перехід за стіною смоків']
  },
  plans:[
    {s:'T',t:'Стіна на Outside і Secret',w:'База: загрожує обом точкам одразу.',steps:[
      ['Двоє кидають стіну з респи T, третій смок у Garage.',['ws1','ws2','gar'],[]],
      ['Троє переходять під смоками до Secret, двоє тримають Lobby.',[],['26,56 36,57 47,68 60,72 67,72','33,55 42,52 46,50']],
      ['Спускайтеся на B або повертайтеся на Main і тисніть на A разом із Lobby.',['dec'],['25.3,108.5 25.4,105.5 24.4,102 19.8,101.5 19.8,90 16.6,89']]]},
    {s:'T',t:'A: Hut, Squeaky і Main',w:'Найчастіша атака, бо Lobby поруч із респою.',steps:[
      ['Четверо в Lobby, один показує присутність на Outside.',[],['26,56 40,53 46,50','36,57 48,69']],
      ['Смок Heaven, молотов у Hell.',['hea','hel'],[]],
      ['Флешка, і Hut зі Squeaky відкриваються одночасно. П’ятий заходить через Main.',['fhu'],['46,52 53,55 56,51','46,56 50,59 55,58','48,69 57,64 57,58']],
      ['Став бомбу так, щоб її не бачили з Heaven. Перевір Rafters.',[],[]]]},
    {s:'T',t:'B: Ramp і Secret',w:'Коли захист зібрався на верхній точці.',steps:[
      ['Троє виграють Ramp за флешкою.',['fra'],['46,50 49,46 50,42 55,38 57,33']],
      ['Двоє в цей час спускаються через Secret.',['ws1','ws2'],['47,68 60,72 67,72']],
      ['Смоки Decon і Double Doors, вихід з двох боків.',['dec','dbl'],['13.1,67 13.9,74.2 15.8,75 15.8,77.4 13.2,82','25.3,108.5 25.4,105.5 24.4,102 19.8,101.5 19.8,90 16.6,89']],
      ['Перевір темний кут і слухай Vents: звідти стрибають CT.',[],[]]]},
    {s:'CT',t:'Захист: двоє на A і по одному далі',w:'Двоє на A, один на Outside, один на Ramp, один на B.',steps:[
      ['Займіть Hut, Heaven, Garage, Ramp і нижню точку.',[],[],[[56,57],[65,46],[70,65],[58,32],[15.5,93.5]]],
      ['Раш у Lobby або на Ramp зупиняй вогнем.',['lob','rmf'],[]],
      ['Побачив стіну смоків: не пікай, а відходь до Secret і пали перехід.',['sec'],['70,65 69,70 68,73.5']],
      ['Ротуйся через Vents і Hell. Outside для ротації занадто відкритий.',[],[]]]}
  ]
},
{
  id:'ancient', name:'Ancient', ct:49.0, rounds:502, view:[10,5,78,89],
  about:'Мід і Donut з’єднують усе. Без них атака на A йде в один вузький коридор.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_ancient/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-ancient-guide'],['Смоки з фото, BLAST','https://blast.tv/article/cs2-ancient-smokes'],['ExpCarry','https://expcarry.com/cs2-ancient-smokes-lineups']],
  sites:[['A',30,25.5],['B',74,41]],
  labels:[['T респ',48,85],['CT респ',50,14],['Мід',48,53],['Donut',31,45.5],['A Main',18.5,39.5],['Ramp',81,50],['Cave',58,57],['Top Mid',47.5,38],['House',46.5,27],['Outside',28,66],['B Main',79,67]],
  first:['top','don','bl'],
  yt:{top:'iOQgLsohcJU 20-50', don:'iOQgLsohcJU 58-86', doa:'fWDgMmXQCGQ', cta:'CarWdxx1Xe8 871-890 *', pla:'CarWdxx1Xe8 911-923 *', faa:'H9-LFlmPe4U 404-423', bl:'CarWdxx1Xe8 833-851', br:'CarWdxx1Xe8 812-834', pil:'H9-LFlmPe4U 626-637 *', fbb:'H9-LFlmPe4U 582-599', rsm:'CarWdxx1Xe8 995-1007 *', elb:'Egd2u8H4znI'},
  nades:{
    top:['smoke','T','Top Mid',[47.5,41],[45.3,82.6],'З респи T, впритул до задньої стіни. Кидок у стрибку','Закриває CT огляд униз по міду','d:default-top-mid-smoke'],
    don:['smoke','T','Donut з респи',[38,46],[45.3,82.6],'Те саме місце, що й для Top Mid. Кидок у стрибку','Гравець Donut не допомагає міду','d:default-donut-smoke-0'],
    doa:['smoke','T','Donut для A',[31,34],[21,52],'Перед A Main, стіна з ромбами. Кидок у стрибку','Відрізає Donut від точки A'],
    cta:['smoke','T','CT на A',[36,21],[19.9,59.1],'Перед A Main, у кутку. Кидок у стрибку','Зупиняє ротацію з респи CT','d:ct-smoke-main-entrance'],
    pla:['fire','T','Місце планту',[31,27],[19.2,35.6],'З A Main. Звичайний кидок','Виганяє з-за укриття на точці','c:molotov/triple-box-molotov-from-long'],
    faa:['flash','T','Флешка з A Main',[20,27],[15.3,50.9],'Перед A Main, сидячи. Звичайний кидок','У момент виходу першого гравця','c:flash/a-site-flash-from-a-main'],
    bl:['smoke','T','B, лівий бік',[67,46],[82.2,71.2],'Перед Ramp, у кутку. Кидок у стрибку','Закриває ліву половину точки B','d:default-short-smoke'],
    br:['smoke','T','B, правий бік',[81,34],[82.2,71.2],'Те саме місце, що й для лівого. Кидок у стрибку','Закриває праву половину точки B','d:default-long-smoke'],
    pil:['fire','T','Pillar',[73,37],[83.1,44.5],'З Ramp. Звичайний кидок','Виганяє з-за колони','d:molly-pillar-ramp'],
    fbb:['flash','T','Флешка на Ramp',[78,46],[82.2,71.2],'Те саме місце, що й для смоків на B. Кидок у стрибку','Дає першим двом пройти вихід','c:flash/b-site-flash-from-ruins'],
    rsm:['smoke','CT','Ramp',[81,45],[66.5,24],'З коридору за точкою B. Звичайний кидок','Сповільнює раш на B','c:smoke/ramp-smoke-from-back-halls-2'],
    amf:['fire','CT','Вихід з A Main',[18,35],null,'','Зупиняє швидкий вихід на A'],
    elb:['fire','CT','Вогонь на мід',[48,46],null,'','Затримує T на міді'],
    fmi:['flash','CT','Флешка на мід',[48,52],[40.9,47.1],'З Donut, один крок розбігу','Дає взяти інформацію без ризику','c:flash/tunnels-self-pop-flash-to-mid']
  },
  plans:[
    {s:'T',t:'Мід і Donut',w:'База: відкриває спліт на будь-яку точку.',steps:[
      ['З одного місця на респі летять смоки Top Mid і Donut.',['top','don'],[]],
      ['Троє займають мід, по одному лишаються на A Main і Ramp.',[],['47,80 41,73.6 35,70.5 35,58.4 47,57 48,50','37,72 26,69 21,60 22,48','54,78 69,78 69,72 79,68']],
      ['Через Donut тиснете на A, через Cave на B.',[],['46,46 38,46 31,48','50,58 61,58.2 62.2,52.4']]]},
    {s:'T',t:'A: A Main і Donut',w:'Найчастіша атака на Ancient.',steps:[
      ['Четверо підходять до A Main, п’ятий тисне з міду.',[],['37,72 26,69 21,60 22,48 21,40','47,57 47,46 37,46']],
      ['Смоки CT і Donut. Якщо Donut ваш, другий смок не потрібен.',['cta','doa'],[]],
      ['Молотов на місце планту і флешка.',['pla','faa'],[]],
      ['Виходьте разом і ставте бомбу за укриттям.',[],['18,38 18,28 28,25','31,42 31,28']]]},
    {s:'T',t:'B: Ramp і Cave',w:'Коли мід ваш або захист чекає на A.',steps:[
      ['Четверо біля Ramp, один тисне в Cave.',[],['54,78 69,78 69,72 79,68','50,58 61,58.2 62.2,52.4']],
      ['Два смоки з одного кута роблять коридор на точку.',['bl','br'],[]],
      ['Молотов у Pillar і флешка над Ramp.',['pil','fbb'],[]],
      ['Заходьте коридором, чистьте глибину, ставте бомбу.',[],['80,65 78.6,60.4 81.6,51 81.4,47.1 77,43','62.2,52.4 67,50.8 66.6,43']]]},
    {s:'CT',t:'Захист 2-1-2',w:'Гравець Donut вирішує, куди йти ротацією.',steps:[
      ['Двоє на A, один на міді, двоє на B.',[],[],[[20,22],[31,43],[47,33],[71.5,45.5],[80,38]]],
      ['Мід беремо з флешкою. Після смоку Top Mid відходь до Cave або Donut.',['fmi','elb'],[]],
      ['Раш на A: вогонь на вихід з A Main.',['amf'],[]],
      ['Раш на B: смок на Ramp і перехресний вогонь з двох кутів.',['rsm'],[]]]}
  ]
},
{
  id:'anubis', name:'Anubis', ct:52.5, rounds:732, view:[12,0,78,98],
  about:'Широкий мід і канал. У січні 2026 мапу змінили, тож старі відео перевіряй.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_anubis/lineups'],['Гайд MetaBot','https://metabot.gg/en/cs2/guides/cs2-anubis-guide'],['Смоки з фото, BLAST','https://blast.tv/article/cs2-anubis-smokes'],['ExpCarry','https://expcarry.com/cs2-anubis-smokes-lineups'],['Що змінили у 2026','https://neuralboost.gg/blog/counter-strike-2-anubis-rework-season-four-changes']],
  sites:[['A',75.5,26],['B',32.5,50]],
  labels:[['T респ',50,91],['CT респ',42,22],['Мід',51,52],['Canal',70.5,53],['Connector',63,37.5],['A Main',79,60],['B Main',28,65],['Mid Doors',57,48],['Heaven',71,21.5],['Window',51,46],['Bridge',58,58],['Street',63,80],['Fountain',82,30],['Back of B',38,46]],
  first:['win','hea','bl'],
  yt:{win:'CarWdxx1Xe8 1048-1066', wif:'CarWdxx1Xe8 1066-1092', hea:'g1jYVHvj2w8 454-483', cta:'et6AZ5a5k3I 235-259 *', faa:'CarWdxx1Xe8 1158-1175 *', bl:'CarWdxx1Xe8 1174-1197', bcr:'g1jYVHvj2w8 262-298', bob:'CarWdxx1Xe8 1194-1218 *', fbb:'g1jYVHvj2w8 352-386', mds:'ZMzsbaTLptQ 315-336', tst:'ZMzsbaTLptQ 261-284', ams:'ZMzsbaTLptQ 284-311'},
  nades:{
    win:['smoke','T','Window',[51.5,50.5],[46.7,94.5],'З респи T. Кидок у стрибку','CT не бачать мід з вікна','d:default-window-smoke'],
    wif:['fire','T','Window',[52.5,46],[34.5,79.5],'З боку респи T, кидок з розбігу','Випалює позицію у вікні','d:molly-mid-window-t-spawn'],
    hea:['smoke','T','Heaven',[71,22],[73.8,50.8],'З каналу. Кидок у стрибку','Закриває верхній кут на точці A','d:heaven-smoke-water'],
    cta:['smoke','T','A Connector',[64,36.5],[75.8,47.3],'З каналу, від човна. Затисни обидві кнопки миші, кидок у стрибку','Відрізає ротацію з боку CT','c:smoke/a-coonection-smoke-from-boat!'],
    fou:['fire','T','Fountain',[82,31],[78.2,47.3],'З A Main, два кроки розбігу','Прибирає захисника і звільняє місце планту','c:molotov/fountain-molotov-from-main!'],
    faa:['flash','T','Флешка на A',[77,30],[76.1,52.8],'З Upper, над каналом. Звичайний кидок','Для виходу з Main і Connector','d:flash-upper-platform'],
    bl:['smoke','T','B, лівий бік',[26,50],[28.6,68.2],'Біля Ruins, у кутку. Кидок у стрибку','Ділить захист B навпіл','d:b-site-left-smoke-ruins'],
    bcr:['smoke','T','B, правий бік',[36,45],[28.6,68.1],'Те саме місце, що й для лівого. Кидок у стрибку','Закриває вихід з Connector на B','d:b-connector-exit-smoke-ruins'],
    bob:['fire','T','Back of B',[39,48],[35.1,57.6],'З точки B, від колони. Звичайний кидок','Виганяє гравців з глибини','c:molotov/ninja-molotov-from-pillar!'],
    fbb:['flash','T','Флешка на B',[32,48],[28.6,65.5],'З B Main. Кидок у стрибку','У момент виходу','c:flash/b-site-flash-from-b-long!'],
    mds:['smoke','CT','Mid Doors',[57,48],[47,21],'З CT, верхній бік, у кутку. Кидок у стрибку','Закриває двері на мід'],
    tst:['smoke','CT','T Stairs',[67.5,66],[40.9,19.8],'З респи CT. Кидок у стрибку','Гальмує вихід до каналу','c:smoke/t-stairs-smoke-from-ct-spawn!'],
    ams:['smoke','CT','A Main',[79,52],[35.6,21.9],'З респи CT. Кидок у стрибку','Затримує раш на A','c:smoke/main-smoke-from-ct-spawn!'],
    cof:['fire','CT','Низ Connector',[61,37.5],null,'','Зупиняє вихід з міду на A']
  },
  plans:[
    {s:'T',t:'Мід і канал',w:'База: звідси видно обидві точки.',steps:[
      ['Смок і молотов у Window.',['win','wif'],[]],
      ['Троє беруть мід і Bridge, один іде каналом, один лишається на B Main.',[],['52,90 60,90 63,85 63,74 57,70 51,66 51,54','63,74 65,73.8 69.2,70.6 67.6,65.5 67.8,58 70,53','42,91.5 36.8,87.8 31.8,81.5 38,74.5 33,71 28,65']],
      ['Пробийте Connector і дивіться, куди зсунувся захист.',[],['51,54 52,48 57,46 57,38 63,37.5']]]},
    {s:'T',t:'A: Main і Connector',w:'Коли мід уже ваш.',steps:[
      ['Троє на A Main, двоє біля Connector.',[],['63,86 63.6,75 72,70 78.6,68 79,55','57,46 57,38 62,37.5']],
      ['Смоки Heaven і A Connector.',['hea','cta'],[]],
      ['Молотов у Fountain і флешка.',['fou','faa'],[]],
      ['Обидві групи виходять одночасно. Ставте бомбу так, щоб її не бачили з Heaven.',[],['79,55 77,52 75.6,51.6 74.3,48 76.4,45.9 81,45.7 83.6,41 83.4,35 77,29','62,37.5 68,36 73,29']]]},
    {s:'T',t:'B: Main і мід',w:'Повільніший план, який карає ротацію на A.',steps:[
      ['Троє на B Main, двоє на міді.',[],['42,91.5 36.8,87.8 31.8,81.5 38,74.5 33,71 27,65','57,70 51,66 51,54']],
      ['Смоки на лівий і правий бік точки.',['bl','bcr'],[]],
      ['Молотов у Back of B, флешка над виходом.',['bob','fbb'],[]],
      ['B Main виходить, мід заходить збоку і ловить ротацію.',[],['27,64 20.5,59.5 21,56.5 28,51.8','51,58 47.6,58.8 42.8,60 37.2,55.8 35.6,55.6 35.6,52.6']]]},
    {s:'CT',t:'Захист 2-1-2',w:'Тримайте перехресні кути, а не одну купу.',steps:[
      ['Двоє на A, один на міді, двоє на B.',[],[],[[72,22],[83,40],[55,33],[38,46],[25,50]]],
      ['Гравець міду дивиться Mid Doors, потім кидає туди смок і відходить до Connector.',['mds'],['55,33 57,36 62,37.5']],
      ['Стримуйте гранатами канал, A Main і низ Connector.',['tst','ams','cof'],[]],
      ['Ротуйтеся тунелями CT, а не через мід.',[],['38,45 35.5,44.4 35.5,41.6 47,42 48.5,33 48,20 48,8 58.5,8 58.5,26 66,26.5 69,28']]]}
  ]
},
{
  id:'cache', name:'Cache', ct:null, view:[1,15,95,72],
  about:'Нова в пулі з липня 2026. Мід через Garage відкриває і A, і B.',
  links:[['Розкидки на радарі','https://metabot.gg/en/cs2/map/de_cache/lineups'],['Гайд Eloking','https://eloking.com/blog/how-to-play-cs2-cache-callouts-smokes-positions-and-premier'],['Усі смоки, Profilerr','https://profilerr.net/cache-smokes-in-cs2/'],['ExpCarry','https://expcarry.com/cs2-cache-smokes-lineups']],
  sites:[['A',32,25],['B',34,81]],
  labels:[['T респ',89,58],['CT респ',9,49],['Garage',58,54],['A Main',47,32],['Highway',32,43],['Мід',40,54],['B Main',60,70],['Squeaky',55,25],['Vents',35,63.5],['Connector',24,57],['Heaven',25,69],['Sun Room',50,81.5],['Forklift',40,30],['Truck',19,41],['Tree',20,74],['Checkers',43,76]],
  first:['con','hea','hig'],
  yt:{con:'CarWdxx1Xe8 2244-2265', mid:'5gbIC3igve8 37-53 *', fmi:'CarWdxx1Xe8 2292-2307', hig:'CarWdxx1Xe8 2345-2364 *', crs:'0_klMH393qo 179-203', frk:'5gbIC3igve8 238-246', qua:'z2OtECDTxFI 411-453', faa:'z2OtECDTxFI 453-497 *', hea:'CarWdxx1Xe8 2459-2479', tre:'CarWdxx1Xe8 2420-2445', chk:'5uZWw1DuQCM', fbb:'0_klMH393qo 366-399 *', ams:'CarWdxx1Xe8 2536-2547', bms:'CarWdxx1Xe8 2545-2558 *'},
  nades:{
    con:['smoke','T','Connector',[26,56],[76.7,55.8],'З респи T. Крок уперед і кидок у стрибку','Закриває снайперу мід','c:smoke/connector-smoke-from-T-spawn'],
    mid:['smoke','T','Лівий бік міду',[33,57],[83.4,55.8],'З респи T. Кидок у стрибку','Безпечніший вихід на мід','c:smoke/left-side-mid-smoke-for-vent'],
    fmi:['flash','T','Флешка на мід',[40,52],[56,54],'З Garage, над дверима','Перед виходом на мід'],
    hig:['smoke','T','Highway',[32,38],[62.9,42.9],'Ззовні A, від вантажівки T. Кидок у стрибку','Відрізає допомогу з міду','c:smoke/highway-smoke-from-t-truck'],
    crs:['smoke','T','A Cross',[24,33],[58.9,29.5],'Ззовні A, перед Squeaky. Звичайний кидок','Закриває Truck і вихід з CT','d:default-site-cross-smoke'],
    frk:['fire','T','Forklift',[40,31],null,'','Виганяє з-за навантажувача'],
    qua:['fire','T','Quad',[33,20],null,'','Виганяє з-за ящиків на точці'],
    faa:['flash','T','Флешка на A',[42,25],[58.9,33.9],'Ззовні A. Кидок у стрибку','Перед виходом з A Main','c:flash/a-site-flash'],
    hea:['smoke','T','Heaven',[26,69],[45.8,83.5],'Із Sun Room, у кутку. Звичайний кидок','Закриває верхній кут над B','d:default-heaven-smoke'],
    tre:['smoke','T','Tree',[23,75],[45.8,83.5],'Те саме місце, що й для Heaven. Затисни обидві кнопки миші, кидок у стрибку','Зупиняє ротацію з CT','d:default-ct-smoke'],
    chk:['fire','T','Місце планту',[38.5,80.5],[52.6,83.5],'Із Sun Room. Звичайний кидок','Виганяє захисника з місця планту на B','d:molotov-b-default-sunroom'],
    fbb:['flash','T','Флешка на B',[36,74],[55.3,78.6],'Від входу в B Main. Звичайний кидок','Перед спільним виходом','c:flash/b-site-pop-flash'],
    ams:['smoke','CT','A Main',[47,38],[19.2,38.3],'Від вантажівки. Звичайний кидок','Зупиняє швидкий вихід на A','d:smoke-a-main-truck-ct-side'],
    bms:['smoke','CT','B Main',[52,70],[32,78],'З точки B. Звичайний кидок','Затримує раш на B'],
    bmf:['fire','CT','Вхід на B',[42,69],null,'','Разом зі смоком B Main']
  },
  plans:[
    {s:'T',t:'Мід через Garage',w:'База: 1 на A Main, 3 на міді, 1 на B Main.',steps:[
      ['Смоки Connector і лівий бік міду.',['con','mid'],[]],
      ['Флешка, і троє виходять з Garage.',['fmi'],['86,58 72,56 58,54 42,54','72,46 49,44.8 47.3,42','78,64 75,68.2 69.7,70 56,70']],
      ['Через Highway тиснете на A, через Vents на B.',[],['42,54 32,50 32,40','44,57 45,61.8 44,62.7 34,63.5']]]},
    {s:'T',t:'A: A Main і Squeaky',w:'Коли Highway закрито смоком або вашим гравцем.',steps:[
      ['Троє на A Main, двоє біля Squeaky.',[],['86,56 72,52 70,45 58,45 48,45 47,40','57,45 56,34 55,25']],
      ['Смоки Highway і A Cross.',['hig','crs'],[]],
      ['Молотови у Forklift і Quad, потім флешка.',['frk','qua','faa'],[]],
      ['Виходьте разом. Перевір Balcony над собою.',[],['47,38 47,28 38,26','55,25 47,25 40,21']]]},
    {s:'T',t:'B: B Main і Vents',w:'Найсильніший варіант, якщо мід ваш.',steps:[
      ['Троє беруть B Main і Sun Room, двоє йдуть до Vents.',[],['78,64 75,68.2 69.7,70 55.7,70.2 48.6,78','58,54 45,55.5 45,61.5']],
      ['Смоки Heaven і Tree з Sun Room.',['hea','tre'],[]],
      ['Молотов на місце планту і флешка.',['chk','fbb'],[]],
      ['B Main і Vents заходять одночасно, щоб захист дивився у два боки.',[],['48.6,78 45,73.6 41,70 38.5,70.3 36,75','44.6,62.5 33,63.5 33,74']]]},
    {s:'CT',t:'Захист 1-2-2',w:'Один на A, двоє на міді, двоє на B.',steps:[
      ['Займіть A, Highway, Connector, B і Heaven.',[],[],[[36,20],[32,42],[25,55],[33,82],[26,70]]],
      ['Раш на A: смок з вантажівки, гравець Highway допомагає.',['ams'],['32,42 32,34']],
      ['Раш на B: смок і вогонь на вхід.',['bms','bmf'],['25,55 21.4,55.4 21,62 22,72']],
      ['Втратили мід: відійдіть до точок і чекайте на спліт.',[],[]]]}
  ]
}
];
