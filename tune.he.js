/* What Sam's first play-through taught us (Dec 31). Loaded after every scene file and before family.js.
   1: nobody is asked for an answer the game hasn't given.  2: new arrivals in the family start in English; Israelis always speak Hebrew.
   3: what people talk about is there to see.  4: tips say what a word means, with the Hebrew beside it. */
{
const P=window.PACK,L=P.L,O=P.O,S=id=>[...P.SC,...P.SIDE,...P.JOBS3,...Object.values(P.JOBSC)].find(s=>s.id==id);
const say=(who,ln,x)=>({t:'say',who,ln,...x}),doit=(who,ln,tgt,x)=>({t:'do',who,ln,tgt,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x});
const en=t=>[t.split(' ').map(w=>w.replace(/^([^.,!?]+)([.,!?]*)$/,'$1/en$2')).join(' '),'',t];
/* [now, later, all Hebrew]: the third is the line that was there before */
const mix=(k,a,b)=>{const he=L[k];if(!he)throw k;L[k]={mix:[a,b||a,he]}};
Object.assign(P.W,{riba:['רִיבָּה','ריבה','ribá','jam'],kupa:['קוּפָּה','קופה','kupá','cash register'],shimurim:['שִׁימּוּרִים','שימורים','shimurím','canned food']});delete P.W.riba;
O.cans=['אֵלֶּה/ele','שִׁימּוּרִים/shimurim','הַשִּׁימּוּרִים/shimurim','shimurím','hashimurím','cans of food','éle'];
O.oranges=['אֵלֶּה/ele','תַּפּוּזִים/tapuz','הַתַּפּוּזִים/tapuz','tapuzím','hatapuzím','oranges','éle'];
O.kupa=['זֹאת/ze','קוּפָּה/kupa','הַקּוּפָּה/kupa','kupá','hakupá','cash register','zot'];

/* ---------- landing day: the children speak English, a worker at the belt speaks Hebrew ---------- */
Object.assign(P.P,{porter:{n:'A worker at the belt',he:'',pitch:.9,rate:1}});P.STAND.porter=['airport',112,440];
Object.assign(L,{
ap_hine:['הִנֵּה/hine הַמִּזְוָודוֹת/mizvada.','Hiné hamizvadót.','Here are the suitcases.'],
ap_red:['זֹאת/ze מִזְוָודָה/mizvada אֲדוּמָּה/adom.','Zot mizvadá adumá.','This is a red suitcase.'],
ap_blue:['וְזֹאת/ze מִזְוָודָה/mizvada כְּחוּלָּה/kahol.','Vezót mizvadá k\'khulá.','And this is a blue suitcase.'],
ap_which:['אֵיזוֹ/eize מִזְוָודָה/mizvada?','Éizo mizvadá?','Which suitcase?'],
ap_r:['הָאֲדוּמָּה/adom, בְּבַקָּשָׁה/bevakasha.','Ha\'adumá, bevakashá.','The red one, please.'],ap_b:['הַכְּחוּלָּה/kahol, בְּבַקָּשָׁה/bevakasha.','Hak\'khulá, bevakashá.','The blue one, please.'],
ap_first:['קוֹדֶם/kodem הָאֲדוּמָּה/adom.','Kódem ha\'adumá.','First, the red one.'],ap_give:['בְּבַקָּשָׁה/bevakasha.','Bevakashá.','Here you are.'],
ap_bq:['וְהַכְּחוּלָּה/kahol? אֵיפֹה/efo הִיא/hu?','Vehak\'khulá? Éifo hi?','And the blue one? Where is it?'],
a_redR:en('No, the red one is mine!'),
a_ours:{mix:[['So/en, are/en we/en going/en home/en? To/en יְרוּשָׁלַיִם/yerushalayim?','Yerushaláyim','So, are we going home? To Jerusalem?'],['So/en, are/en we/en going/en הַבַּיְתָה/bayit? לִירוּשָׁלַיִם/yerushalayim?','habáyta, Lirushaláyim','So, are we going home? To Jerusalem?'],['הַבַּיְתָה/bayit? לִירוּשָׁלַיִם/yerushalayim?','Habáyta? Lirushaláyim?','Home? To Jerusalem?']]}});
mix('a_red',en('Mine\'s the red one!'),['The/en red/en מִזְוָודָה/mizvada is/en mine/en!','mizvadá','The red suitcase is mine!']);
mix('a_blue',en('And mine\'s the blue one!'),['And/en the/en blue/en מִזְוָודָה/mizvada is/en mine/en!','mizvadá','And the blue suitcase is mine!']);
mix('a_sleep',en('The baby\'s asleep.'));
{const s=S('landing'),B=s.beats,i=B.findIndex(b=>b.ln=='a_red'),j=B.findIndex(b=>b.ln=='a_sleep'),n=B.findIndex(b=>b.t=='note'&&b.set=='airport'),pp=B.find(b=>b.t=='fx'&&b.a[1]=='passport');
 pp.a=['put','passport',206,372,.95];s.cast.big=[256,456];/* in front of you, not in his hand */
 B[n]={...B[n],cast:{...B[n].cast,porter:[112,440],big:[196,462]}};
 B.splice(i,j-i,fx('put','case_red',184,336),fx('put','case_blue',250,336),
  say('porter','ap_hine',{pose:'case_red'}),
  say('porter','ap_red',{pose:'case_red',look:'case_red',hint:'He works here. Listen for which one is red and which one is blue.'}),
  say('porter','ap_blue',{pose:'case_blue',look:'case_blue'}),
  say('big','a_red',{pose:'case_red'}),
  speak('porter','ap_which',[op('ap_r',1,[['porter','ap_give']],{f:['gone','case_red']}),op('ap_b',0,[['big','a_redR']])],{pose:'you',need:1,hint:'{big} wants the red one. You\'ve just heard the word in Hebrew.'}),
  say('lil','a_blue',{pose:'case_blue'}),
  doit('porter','ap_bq','case_blue',{pose:'you',ok:'ap_give',hint:'Touch {lil.his} suitcase. Stuck? Tap Show me.',f:['gone','case_blue']}));
 const t=B.findIndex(b=>b.ln=='a_where');
 B.splice(t,0,say('tiny','a_ours',{f:['bub','jeru'],pose:'you'}));
 Object.assign(B[t+1],{need:1,hint:'The driver wants to know where you\'re going. Your new home is in Jerusalem.'});
 const old=P.SOLO.scenes;P.SOLO.scenes=c=>{const r=old(c),z=r.landing;return{...r,landing:s=>{const x=z(s),C=x.beats,a=C.findIndex(b=>b.a?.[1]=='case_red'),e=C.findIndex(b=>b.t=='note'&&b.set=='taxi'),k=s.beats.findIndex(b=>b.a?.[1]=='case_red'),q=s.beats.findIndex(b=>b.tgt=='case_blue'),hk=C.findIndex(b=>b.t=='note'&&b.set=='airport');
  C[hk]={...C[hk],cast:{...C[hk].cast,big:[196,462]}};
  C.splice(a,e-a,...s.beats.slice(k,q+1).filter(b=>b.ln!='a_red'&&b.ln!='a_blue').map(b=>b.ln=='ap_which'?{...b,hint:'You have two suitcases, a red one and a blue one. Ask for the red one first.',opts:b.opts.map(o=>o.ok?o:{...o,re:[['porter','ap_first']]})}:b.tgt=='case_blue'?{...b,hint:'That one\'s yours, too. Touch it.'}:b));
  C.forEach((b,i)=>{if(b.ln=='a_where')C[i]={...b,need:1,hint:'The driver wants to know where you\'re going. Your new home is in Jerusalem.'}});return x}}}}
mix('so_dod',en('You\'re here! You\'re here!'));

/* lines that trailed off in the middle lost a word when they were recorded */
L.notHere=['לֹא/lo, לֹא/lo פֹּה/po. אֵיפֹה/efo?','Lo, lo po. Éifo?','No, not here. Where?'];
for(const k of['milkHmm','wineHave','harbeQ'])L[k]=L[k].map(t=>t.replace(/(…|\.\.\.) ?/g,'. ').replace(/\?\. /,'? ').replace(/\. (\S)/g,(_,c)=>'. '+c.toUpperCase()));

/* ---------- the rest of the family's first weeks ---------- */
mix('u_where',['Where\'s/en the/en אוֹטוֹבּוּס/otobus?','ótobus','Where\'s the bus?'],['אֵיפֹה/efo the/en אוֹטוֹבּוּס/otobus?','éifo, ótobus','Where\'s the bus?']);
mix('u_dunno',en('I don\'t know. Ask somebody.'),['אֲנִי/ani don\'t/en know/en. Ask/en somebody/en.','aní','I don\'t know. Ask somebody.']);
mix('u_off',en('This is our stop!'),['אֲנַחְנוּ/anahnu get/en off/en here/en!','anákhnu','We get off here!']);
mix('k_need',['We/en need/en עַגְבָנִיּוֹת/agvaniya.','agvaniyót','We need tomatoes.'],['אֲנַחְנוּ/anahnu need/en עַגְבָנִיּוֹת/agvaniya.','anákhnu, agvaniyót','We need tomatoes.']);
mix('k_bread',['And/en לֶחֶם/lehem.','lékhem','And bread.']);
mix('k_want',['I/en want/en a/en תַּפּוּחַ/tapuah!','tapúakh','I want an apple!'],['אֲנִי/ani want/en a/en תַּפּוּחַ/tapuah!','aní, tapúakh','I want an apple!']);
mix('k_appR',['No/en! עַגְבָנִיּוֹת/agvaniya!','agvaniyót','No! Tomatoes!']);
mix('k_breadQ',['What/en about/en the/en לֶחֶם/lehem?','lékhem','What about the bread?']);
mix('s_where',['Where\'s/en the/en בֵּית/bayit סֵפֶר/sefer?','beit séfer','Where\'s the school?'],['אֵיפֹה/efo the/en בֵּית/bayit סֵפֶר/sefer?','éifo, beit séfer','Where\'s the school?']);
mix('s_hine',['There\'s/en the/en בֵּית/bayit סֵפֶר/sefer!','beit séfer','There\'s the school!'],['הִנֵּה/hine the/en בֵּית/bayit סֵפֶר/sefer!','hiné, beit séfer','There\'s the school!']);
mix('c_atOne',['I\'ll/en be/en back/en at/en one/en. בְּאַחַת/ahat, okay/en?','be\'akhát','I\'ll be back at one. At one, okay?']);
for(const k of['s_noR','s_noL'])if(L[k]&&!L[k].mix)mix(k,en(k=='s_noR'?'No, to the left!':'No, straight!'));

/* ---------- where's Limon? you see what Savta is talking about ---------- */
L.limName=['זֶה/ze לִימוֹן/-. הֶחָתוּל/hatul שֶׁלִּי/shel.','Ze Limón. Hekhatúl shelí.','This is Limon. My cat.'];
{const s=S('limon');s.beats.unshift(say('noam','limName',{f:['bub','limon'],pose:'you',hint:'Limon is the cat\'s name. It also means lemon.'}));s.beats.splice(1,0,fx('bub',''));
 let first=1;s.beats.forEach(b=>{if(b.ln=='sUnderChair')b.f=['spy','cat','chairUnder'];if(b.ln=='sOnTable')b.f=['spy','cat','tableOn'];if(b.ln=='sBoth')b.f=['spy','cat','chairOn','ball','tableUnder'];if(b.hear&&first){first=0;b.hint='You can see him, and you heard Savta. Noam is looking the other way. Tell him.'}})}

/* ---------- what you need to know before you answer. Each one is checked against the English it was written for ---------- */
const need=(id,i,q,hint,hear)=>{const s=S(id),e=x=>{const l=typeof x=='string'?L[x]:x;return!l?'':Array.isArray(l)?l[2]:l.m?e(l.m):l.mix?e(l.mix.at(-1)):''},is=b=>b?.t=='speak'&&b.opts.some(o=>o.ok&&e(o.ln)==q),b=is(s?.beats[i])?s.beats[i]:s?.beats.find(is);if(!b)throw new Error('need '+id+' '+i+': '+q);b.hint=hint;b.need=1;if(hear)b.hear=hear};
need('stairs',7,'The healthy one.','Going up, the healthy leg goes first.');
need('stairs',12,'The operated one.','Going down, it\'s the other way around: the operated leg goes first.');
need('jday',9,'Hello Ronen, nice to meet you.','He\'s the boss. In Israel people use first names, even with the boss.');
need('ulpan',16,'Line seven.','You took it with Ruti, in your first week. She told you the number.',['ruti','u_seven']);
need('elder',7,'When did you come?','He asked where you\'re from. Now ask him when he came here.');
/* the fact is only in the hint, so it stays even with hints turned off */
for(const [id,...i] of[['bus',6],['jcall',2],['j_tech',4],['j_cook',4],['efron',2,3],['hike',18],['hevron',4],['j_off',0],['j_nurse',1],['homework',7]])for(const n of i){const b=S(id).beats[n];if(!b?.hint)console.warn('no hint',id,n);else b.need=1}

need('ulpan',3,'From America.','In this story, you came from America.');
need('elder',6,'From America.','In this story, you came from America.');
need('teacher',10,'A new book.','Back home. Orit told you what {mid} needs. Not sure? Tap to hear her again.',['orit','t_needs']);
need('teacher',11,'There\'s a party on Tuesday, at five.','She also told you about a party. What day, and what time?',['orit','t_party']);
need('phone',4,'For my son.','It\'s {tiny} who feels sick.');
need('phone',6,'{tiny.Age}.','{tiny} just turned {tiny.age}.');
need('phone',7,'His belly hurts.','You know the problem. {tiny} woke up holding {tiny.his} stomach.');
need('phone',11,'Today, at ten.','The clinic gave you a day and a time. Not sure? Tap to hear her again.',['sec','ph_tor']);
need('doctor',1,'My belly.','You\'re {tiny}. It\'s your belly.');
need('plans',1,'Thursday\'s good for me.','You\'re free on Thursday.');
need('kotel',8,'To the left.','Men pray on the left and women on the right. {mine} is staying with you.');
need('kotel',11,'Two thousand years.','King Herod\'s builders cut these stones around the year one.');
need('masada',6,'No, it\'s only a name.','It\'s called the Snake Path because of how it twists up the mountain.');
need('tzfat',17,'In an hour.','The sun is low, but it\'s still up. It won\'t be long.');
need('knee',13,'Little by little. Stairs first.','Not yet. He can climb stairs first, and build up from there.');
need('team',1,'No. She sat and stood.','Report what happened today. Aliza sat up, and then she stood. She didn\'t walk. Six of the eight reports on your own earn the stamp.');
need('team',2,'A little. It\'s better now.','She got dizzy for a moment, and it passed.');
need('team',3,'It hurts only on the stairs.','Eli\'s knee bothers him on the stairs.');
need('team',4,'Five days now.','Eli told you it started five days ago.');
need('team',5,'Yes! And a lovely story too.','Yaakov walked, and he told you a story.');
need('back',9,'No! Walk. A little, every hour.','Lying still makes a back like his stiffer. He should get up and walk a little, every hour.');
need('jaw',10,'No gum, please.','Her jaw needs a rest from chewing.');
need('siren',15,'It\'s Limon!','You see a tail and two ears. You know that tail.');
need('rahel',0,'People are praying.','{mine} is whispering. Look around: people are praying. Whisper back.');
need('rahel',8,'I don\'t know.','People are prayed for by their mother\'s name, and you don\'t know hers.');
need('hevron',4,'Sarah!','She stops and waits for you to finish. Abraham\'s wife was Sarah.');
need('hevron',5,'Rebecca!','Isaac\'s wife was Rebecca.');
need('hevron',6,'Leah!','Careful. Jacob\'s wife Rachel is buried where you\'ve just been. Here, it\'s Leah.');
need('hevron',7,'Eve!','The tradition here goes back to the first two people.');
need('hevron',10,'A great deal.','For a field and a cave, it was a fortune.');
need('kinneret',8,'Two thousand!','It\'s from around the year one.');
need('jcall',3,'Yes, a little fever.','{lil} feels warm, but not very.');
need('j_fin',7,'By the end of the month.','There are ten days left this month. He has until they run out.');
need('j_cook',6,'You did, this morning.','In a kosher kitchen this matters. You saw him light it himself this morning.');

/* ---------- what they talk about is in the picture ---------- */
{const A=window.ART,R=A.R,D=A.D,E=A.E,G=A.G;
Object.assign(A.pics,{needlepic:()=>G(0,0,1,`<g transform="rotate(-38)">${R(-20,-7,34,14,'#dff1f5',3)+R(-20,-7,18,14,'#8fd3ea',3)+R(14,-3,7,6,'#98a3b8',1)+R(21,-1,20,2.500,'#6c748b',1)+R(-34,-2,14,4,'#98a3b8',1)+R(-38,-9,5,18,'#6c748b',2)}</g>`),
 boardpic:()=>R(-28,-32,56,62,'#cfd6e2',5)+R(-22,-26,44,50,'#fff',3)+[0,1,2].map(i=>R(-16+i*12,-12,8,20,'#3b5168',2)+R(-15+i*12,i==1?-2:-11,6,8,i==1?'#d63f50':'#2e7d46',1)).join('')+D('M2-25l-7 9h5l-2 7 8-10h-5l3-6z','#f0c23b'),
 beampic:()=>R(-1,-34,3,22,'#6c748b')+R(-34,-12,68,12,'#c98a4a',2)+R(-34,-4,68,4,'#8a5a2a',1)+D('M-14 10h10v10h8l-13 14-13-14h8z','#c01f63')});
const B=id=>S(id).beats,f=(id,i,x)=>{const b=B(id)[i];b.f=x};
 {const b=B('climb'),t=b.findIndex(x=>x.a?.[0]=='tie');b.splice(2,0,b.splice(t,1)[0])}
 {const b=B('j_teach'),p=b.findIndex(x=>x.a?.[1]=='pencil'&&x.a[0]=='put');b.unshift(b.splice(p,1)[0])}
 A.I.sakit=()=>`${E(0,0,20,3,'#0003')}${D('M-16-30h32l3 30h-38z','#f4f7fb')}${D('M-16-30h32l1 8h-34z','#dbe4ee')}<path d="M-9-30q0-16 9-16t9 16" fill="none" stroke="#b9c6d6" stroke-width="3"/>${G(-6,-36,1,`<path d="M-5-6h12v20h-12z" fill="#fff" stroke="#b9c6d6"/><path d="M-3-2h8M-3 2h6" stroke="#98a3b8" stroke-width="1.500"/>`)}${G(6,-34,1,`<path d="M-4-4h10v16h-10z" fill="#fff6d8" stroke="#d8c48a"/><path d="M-2 0h6M-2 4h4" stroke="#b59a4a" stroke-width="1.500"/>`)}${D('M-16.500-24h33l2.500 24h-38z','#eef3f8')}${D('M-8-14h16v2h-16z','#0e6f78')}`;
 B('j_fin').unshift(fx('put','sakit',176,392,1.100));
 {const b=B('j_nurse'),i=b.findIndex(x=>x.hint=='He\'s looking at the needle.');if(i<0)throw 'needle';b[i].f=['bub','needlepic'];b.splice(i+1,0,fx('bub',''))}
 {const b=B('j_fix'),i=b.findIndex(x=>x.hint?.includes('where the power comes in'));if(i<0)throw 'board';b[i].f=['bub','boardpic'];b.splice(i+1,0,fx('bub',''))}
 {const b=B('j_build'),i=b.findIndex(x=>x.hint?.includes('coming down on a rope'));if(i<0)throw 'beam';b[i].f=['bub','beampic'];b.splice(i+1,0,fx('bub',''))}}

/* ---------- tips: what it means, and the Hebrew next to it ---------- */
const TIP={
landing:'בְּבַקָּשָׁה (bevakashá) means "please". It\'s also what you say when you hand something over.',
gate:'זֶה חָתוּל (ze khatúl) is word for word "this cat", and it means "this is a cat". Hebrew has no word for "is" here.',
shop:'יֵשׁ (yesh) means "there is". אֵין (ein) means "there isn\'t". In a shop, they also mean "we have it" and "we don\'t".',
coffee:'עִם (im) means "with". בְּלִי (bli) means "without". Put either one in front of what you do or don\'t want.',
limon:'"The" is a letter added to the front of the word: כִּסֵּא (kisé) is a chair, הַכִּסֵּא (hakisé) is the chair. After "under" it changes: מִתַּחַת לַכִּסֵּא (mitákhat lakisé).',
friday:'עוֹד לֹא (od lo) means "not yet".',
bus:'Numbers have two forms: שֶׁבַע (shéva) for bus number seven, and שִׁבְעָה (shiv\'á) for seven shekels. People will understand either one.',
market:'אוּלַי (ulái) means "maybe". It\'s a polite way not to say no.',
morning:'יַאלְלָה (yálla) means "come on" or "let\'s go". It came into Hebrew from Arabic.',
street:'אָז (az) means "then". It connects one direction to the next.',
school:'קוֹרְאִים לִי (kor\'ím li) is how you say "my name is". Word for word, it\'s "they call me".',
evening:'לַ (la) at the front of a place means "to the": לַמִּיטָּה (lamitá) is "to bed", and לַשּׁוּק (lashúk) is "to the market".',
ulpan:'כָּל הַכָּבוֹד (kol hakavód) means "well done".',
homework:'שֶׁל (shel) means "of". הַסֵּפֶר שֶׁל נֹעַם (haséfer shel Nóam) is "Noam\'s book".',
teacher:'The days are numbered: יוֹם רִאשׁוֹן (yom rishón), "first day", is Sunday. Only שַׁבָּת (Shabbát) has a name.',
gym:'אֵין לִי כּוֹחַ (ein li kóakh) means "I have no strength". People say it when they\'re tired of anything.',
phone:'תּוֹר (tor) is an appointment. It\'s also a line, or your turn in it.',
doctor:'רְפוּאָה שְׁלֵמָה (refu\'á shlemá) means "a full recovery". It\'s what you say to anyone who\'s sick.',
tap:'מַפְתֵּחַ (maftéakh) is a key. It\'s also a wrench.',
check2:'נָכוֹן (nakhón) means "right". At the end of a sentence it asks "isn\'t it?"',
bars:'לְהַחֲזִיק (lehakhzík) is "to hold", לִנְשׁוֹם (linshóm) is "to breathe", and לָנוּחַ (lanú\'akh) is "to rest". Coaches use this form because it\'s the same for men and women.',
pads:'יָמִינָה (yamína) means "to the right". יָמִין (yamín) is the right side itself: יָד יָמִין (yad yamín) is the right hand.',
plans:'A man says פָּנוּי (panúi) and a woman says פְּנוּיָה (pnuyá). Both mean "free", as in "I\'m free on Thursday".',
knee:'לְכוֹפֵף (lekhoféf) is "to bend", and לְיַישֵּׁר (leyashér) is "to straighten". You can say them to anyone, man or woman.',
steps:'אָחוֹת (akhót) means "nurse". It also means "sister".',
elder:'לֹא לֶחֶם. לָלֶכֶת! (lo lékhem, lalékhet) is "not bread, walk!" When someone mishears you, say what you didn\'t mean first, with לֹא (lo).',
gefen:'כְּמוֹ (kmo) means "like": כְּמוֹ חָתוּל (kmo khatúl) is "like a cat".',
team:'You used the past tense today: הָלַךְ (halákh) is "he walked", הָלְכָה (halkhá) is "she walked".',
back:'To tell one person what to do, Israelis often use the future: תִּתְכּוֹפֵף (titkoféf), "you will bend down", means "bend down".',
jaw:'לָשׁוֹן (lashón) means "tongue". It also means "language".',
shift:'A firefighter is לוֹחֵם אֵשׁ (lokhém esh), or לוֹחֶמֶת אֵשׁ (lokhémet esh) for a woman. Word for word, it\'s "fire fighter".',
siren:'שׁוּב (shuv) means "again".',
hevron:'זוּג (zug) means "a couple", and also "a pair": a pair of shoes is זוּג נַעֲלַיִים (zug na\'aláyim).',
efron:'This story is in Genesis 23. כֶּסֶף (késef) meant "silver" then, and it means "money" now.',
hill:'הָיִיתִי (hayíti) means "I was". Shmulik is invented, but veterans do come back here with their grandchildren.',
again:'עוֹד לֹא (od lo), "not yet", was the first thing anyone said about you here.',
jday:'In Israel almost everybody uses first names: the boss, the doctor, the teacher. אָדוֹן (adón), "Mr.", sounds very formal.',
jlunch:'זֶה סוֹד (ze sod) means "it\'s a secret". You can say it, with a smile, when a question is too personal.',
jcall:'חוֹלֶה (kholé) means "sick". For a girl or a woman, it\'s חוֹלָה (kholá).',
j_tech:'Office Hebrew uses a lot of English words: bag, server, meeting. בָּאג (bag) is a bug.',
j_fin:'קַבָּלָה (kabalá) is a receipt. It also means "receiving", which is where the word Kabbalah comes from.',
j_off:'לֹא נוֹרָא (lo norá) is word for word "not terrible". It means "never mind" or "it\'s all right".',
j_build:'זְהִירוּת (zehirút) means "carefulness". Shouted, it means "look out!"'.replace('!"','"'),
j_fix:'חַשְׁמַל (khashmál) means "electricity". It\'s an old word from the Book of Ezekiel, for something that glowed.',
j_farm:'תַּפּוּז (tapúz), "orange", is short for תַּפּוּחַ זָהָב (tapúakh zaháv), "golden apple".',
j_teach:'הוּא הִתְחִיל (hu hitkhíl) means "he started it".',
j_nurse:'A male nurse is אָח (akh), which also means "brother". A female nurse is אָחוֹת (akhót), "sister".',
j_shop:'מִבְצָע (mivtsá) is a sale. It also means a military operation.',
j_cook:'בּוֹן (bon) is the order slip from the printer. It came from French.',
j_drive:'בְּתֵיאָבוֹן (bete\'avón) is what you say to someone who\'s about to eat. Word for word, it\'s "with appetite".',
j_guard:'שֶׁל מִי (shel mi) means "whose": שֶׁל מִי הַתִּיק הַזֶּה (shel mi hatík hazé) is "whose bag is this?"',
j_home:'לֹא אֲנִי (lo aní) is word for word "not I". It means "it wasn\'t me".',
j_learn:'תֵּירוּץ (terúts) is an answer to a hard question in the study hall. Everywhere else, it means "excuse".',
park:'הַבַּיְתָה (habáyta) means "home", when that\'s where you\'re going. It\'s also the name of this game.',
shark:'עֲצוֹר (atsór) means "stop".',
bike:'זְהִירוּת (zehirút) means "careful" or "look out".',
knight:'לָמָּה (láma) means "why". כִּי (ki) means "because".',
agent:'סוֹד (sod) means "a secret". שֶׁקֶט (shéket) means "quiet".',
climb:'עוֹד קְצָת (od ktsat) means "a little more".',
tzfat:'בֵּית כְּנֶסֶת (beit knéset), a synagogue, is word for word "house of gathering".',
fields:'In the 1500s people in Tzfat walked out to the fields to welcome Shabbat. The song that ends בּוֹאִי כַלָּה (bó\'i khalá), "come, bride", was written there, and it\'s sung everywhere now.',
digger:'This part is true. The inscription tells it, and it was found in 1880. Many of its words are still in use, such as גַּרְזֶן (garzén), "axe".'};
for(const k in TIP){const s=S(k);if(!s?.porch)throw new Error('tip '+k);s.porch.tip=TIP[k]}
}
