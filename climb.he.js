/* A side quest: Eli goes back to climbing, a little at a time. He sets the pace; the player holds the rope. Same formats as city.he.js. */
{
const P=window.PACK,A=window.ART,{W,L}=P,{G,R,E,S,D}=A,g=(m,f)=>({m,f});
Object.assign(W,{letapes:['לְטַפֵּס','לטפס','letapés','to climb'],hevel:['חֶבֶל','חבל','khével','rope']});
Object.assign(L,{
cl_love:['אֲנִי/ani אוֹהֵב/ohev לְטַפֵּס/letapes.','Aní ohév letapés.','I love climbing.'],cl_but:['אֲבָל/aval הַבֶּרֶךְ/berekh עוֹד/od כּוֹאֶבֶת/koev קְצָת/ktsat.','Avál habérekh od ko\'évet ktsat.','But the knee still hurts a little.'],
cl_what:['אָז/az מָה/ma עוֹשִׂים/-?','Az ma osím?','So what do we do?'],cl_not:['אָז/az לֹא/lo לְטַפֵּס/letapes!','Az lo letapés!','Then no climbing!'],cl_notR:['לֹא/lo לְטַפֵּס/letapes? אֲנִי/ani אוֹהֵב/ohev אֶת/- זֶה/ze!','Lo letapés? Aní ohév et ze!','No climbing? I love it!'],
cl_slow:['מַתְחִילִים/lehathil לְאַט/leat.','Matkhilím le\'át.','We start slowly.'],cl_rope:g(['אַתָּה/ata מַחְזִיק/lehahzik אֶת/- הַחֶבֶל/hevel?','Atá makhzík et hakhével?','You\'re holding the rope?'],['אַתְּ/ata מַחְזִיקָה/lehahzik אֶת/- הַחֶבֶל/hevel?','At makhziká et hakhével?','You\'re holding the rope?']),
cl_here:['כֵּן/ken, אֲנִי/ani פֹּה/po.','Ken, aní po.','Yes, I\'m here.'],cl_wait:['עוֹד/od לֹא/lo!','Od lo!','Not yet!'],cl_waitR:['אָז/az רֶגַע/rega.','Az réga.','Then wait a moment.'],
cl_now:['עַכְשָׁו/akhshav מָה/ma?','Akhsháv ma?','Now what?'],cl_or:['עוֹד/od פַּעַם/paam, אוֹ/o לָנוּחַ/lanuah?','Od pá\'am, o lanú\'akh?','Again, or rest?'],cl_fast:['עַד/- לְמַעְלָה/lemala, מַהֵר/maher!','Ad lemála, mahér!','All the way up, fast!'],cl_fastR:['מַהֵר/maher? לֹא/lo. לְאַט/leat.','Mahér? Lo. Le\'át.','Fast? No. Slowly.'],
cl_rest:['קְצָת/ktsat לָנוּחַ/lanuah, וְאָז/az עוֹד/od פַּעַם/paam.','Ktsat lanú\'akh, ve\'áz od pá\'am.','A little rest, and then again.'],cl_wed:['כָּל/kol יוֹם/yom רְבִיעִי/revii, עוֹד/od קְצָת/ktsat.','Kol yom revi\'í, od ktsat.','Every Wednesday, a little more.'],
cl_knee:['אֵיךְ/eikh הַבֶּרֶךְ/berekh?','Eikh habérekh?','How\'s the knee?'],cl_good:['טוֹב/tov. רַק/rak קְצָת/ktsat כּוֹאֵב/koev, וְזֶה/ze בְּסֵדֶר/beseder.','Tov. Rak ktsat ko\'év, veze beséder.','Good. It only hurts a little, and that\'s okay.'],
cl_top:['אֲנִי/ani לְמַעְלָה/lemala!','Aní lemála!','I\'m up here!'],cl_see:['רוֹאִים/- מִפֹּה/po הַכּוֹל/kol!','Ro\'ím mipó hakól!','You can see everything from here!'],cl_big:['יֵשׁ/yesh הַר/har יוֹתֵר/yoter גָּדוֹל/gadol?','Yesh har yotér gadól?','Is there a bigger mountain?'],cl_always:['תָּמִיד/-!','Tamíd!','Always!']});
const say=(who,ln,x)=>({t:'say',who,ln,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x}),note=(set,light,x)=>({t:'note',set,light,...x});
const climb={id:'climb',name:'Eli goes back up',light:'day',set:'wall',as:'parent',side:1,after:'rahel',hook:'Eli misses the climbing wall. The wall hasn\'t gone anywhere.',cast:{eli:[128,440],me:[318,446]},props:{},
 beats:[
 say('eli','cl_love',{pose:'you'}),
 speak('eli','cl_but',[op('cl_what',1,[['eli','cl_slow']]),op('cl_not',0,[['eli','cl_notR']])],{pose:'you',hint:'It\'s his climb. What do you ask?'}),
 speak('eli','cl_rope',[op('cl_here',1,[['eli','m_go']]),op('cl_wait',0,[['eli','cl_waitR']])],{pose:'you',hint:'One end of the rope is his. The other is yours.'}),
 fx('tie','eli',196,440),
 {t:'dash',who:'eli',mv:'climb',cmds:['g_up','d_stop','g_up','g_down'],s:5.500,e:4.500,rise:26,hint:'He calls, and you work the rope. Low and slow today.'},
 fx('untie','eli',128,440),
 speak('eli','cl_now',[op('cl_or',1,[['eli','cl_rest']]),op('cl_fast',0,[['eli','cl_fastR']])],{pose:'you',hint:'He went a little way up and came down smiling.'}),
 note('wall','dusk',{cast:{eli:[128,440],me:[318,446]},props:{}}),
 say('eli','cl_wed',{hint:'The weeks go by.'}),
 speak('eli',null,[op('cl_knee',1,[['eli','cl_good']]),op('k_cost',0,[['eli','l_maQ']])],{hint:'Ask him the thing you\'re wondering.'}),
 fx('tie','eli',196,440),
 {t:'dash',who:'eli',mv:'climb',cmds:['g_up','g_up','d_stop','g_up','g_down','g_up'],s:4.200,e:3,rise:42,hint:'Higher than last time. Listen for him.'},
 note('wall','golden',{cast:{eli:[196,326],me:[318,446]},props:{top:1}}),fx('tie','eli',196,326,1),
 say('eli','cl_top',{f:['bub','up',300]}),
 speak('eli','cl_see',[op('l_bravo',1,[['eli','toda']]),op('cl_big',1,[['eli','cl_always']])],{open:1})],
 porch:{did:'You held the rope. Eli decided how far.',tip:'Od ktsat, "a little more". You\'ll hear it at the gym, over coffee and at every table with food on it.',next:''}};
P.SIDE.push(climb);
/* an indoor wall: big panels, bright holds, a thick mat */
const HL=`<defs><radialGradient id="hl"><stop stop-color="#fff6b0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient></defs>`,H=[[70,120],[118,168],[92,226],[150,250],[60,290],[128,318],[182,150],[232,196],[212,268],[176,330],[262,128],[286,238],[258,310],[330,170],[344,262],[318,334],[150,100],[366,112],[34,190],[224,92]],HC=['#d63f50','#f0c23b','#2c7fc0','#2e9d6f','#e07a4a'];
A.wall=st=>{const l=st.light;return HL+R(-400,-500,1200,1000,'#dfe5e8')+R(-400,-500,1200,884,'#e9d9bd')+D('M200-500H800V384H200z','#dfccaa')+S('M0-500V384M200-500V384M400-500V384M-400 236H800M-400 90H800','#cdb890',2)+D('M-400 384V300l70 84zM300 384l100-150 400-60v210z','#d3bd96')
 +H.map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*47%90-45})">${D('M-11 3c-3-9 5-13 12-11s13 4 10 11-18 8-22 0z',HC[i%5])+E(-1,-2,3,2,'#fff6')}</g>`).join('')
 +R(-400,376,1200,140,'#2f6f8f')+R(-400,376,1200,10,'#3f86a8')+S('M66 386L30 510M200 386v124M334 386l36 124','#275d78',3)+(l=='dusk'?R(-400,-500,1200,1020,'#2a1d5e22'):l=='golden'?R(-400,-500,1200,1020,'#ffb34722'):'')+`<g id="cast"></g><g id="stuff"></g>`};
A.rope=(x,y)=>S(`M${x} ${y}V-500`,'#d63f50',4);
/* the other end, in the player's hands */
A.belay=(x,y,p)=>{const h=y-p.h+68;return S(`M214-500L${x-38} ${h-8}L${x-30} ${h+16}q-4 34-20 54`,'#d63f50',4)+E(x-38,h-8,7,7,p.skin)+E(x-30,h+16,7,7,p.skin)}}
