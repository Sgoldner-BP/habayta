/* Chapter three, first part: homework, the teacher, the gym. Same formats as story.he.js. */
{
const P=window.PACK,{W,L}=P,g=(m,f)=>({m,f}),by=(b,m,f)=>({m,f,by:b});
Object.assign(W,{
shiur:['שִׁיעוּר','שיעור','shi\'úr','lesson (shi\'uréi báyit: homework)'],ezra:['עֶזְרָה','עזרה','ezrá','help'],sheela:['שְׁאֵלָה','שאלה','she\'elá','question'],siyamti:['סִיַּימְתִּי','סיימתי','siyámti','I finished'],
talmid:['תַּלְמִיד','תלמיד','talmíd','student (a girl: talmidá)'],meod:['מְאוֹד','מאוד','me\'ód','very'],medaber:['מְדַבֵּר','מדבר','medabér','speaks, speak (a girl: medabéret)'],haver:['חָבֵר','חבר','khavér','friend (a girl: khaverá)'],
leat:['לְאַט','לאט','le\'át','slowly'],mesiba:['מְסִיבָּה','מסיבה','mesibá','party'],kita:['כִּיתָּה','כיתה','kitá','class, classroom'],shlishi:['שְׁלִישִׁי','שלישי','shlishí','third (yom shlishí: Tuesday)'],shishi:['שִׁישִׁי','שישי','shishí','sixth (yom shishí: Friday)'],yom:['יוֹם','יום','yom','day'],
lemata:['לְמַטָּה','למטה','lemáta','down'],lemala:['לְמַעְלָה','למעלה','lemála','up'],rishon:['רִאשׁוֹן','ראשון','rishón','first (she-word: rishoná)'],arbaim:['אַרְבָּעִים','ארבעים','arba\'ím','forty'],koah:['כּוֹחַ','כוח','kóakh','strength'],mitamen:['מִתְאַמֵּן','מתאמן','mit\'amén','works out (a woman: mit\'aménet)'],kaful:['כָּפוּל','כפול','kafúl','times (two times three)'],ahlan:['אַהְלָן','אהלן','áhlan','hi there']});
Object.assign(L,{
h_have:{mix:[['I/en have/en שִׁיעוּרֵי/shiur בַּיִת/bayit.','shi\'uréi báyit','I have homework.'],['יֵשׁ/yesh לִי/li homework/en.','yesh li','I have homework.'],['יֵשׁ/yesh לִי/li שִׁיעוּרֵי/shiur בַּיִת/bayit.','Yesh li shi\'uréi báyit.','I have homework.']]},
h_helpS:['אֲנִי/ani צְרִיכָה/tsarikh עֶזְרָה/ezra!','Aní tsrikhá ezrá!','I need help!'],h_help:{mix:[['I/en need/en עֶזְרָה/ezra!','ezrá','I need help!'],['אֲנִי/ani need/en עֶזְרָה/ezra!','aní need ezrá','I need help!'],by('mid',['אֲנִי/ani צָרִיךְ/tsarikh עֶזְרָה/ezra!','Aní tsaríkh ezrá!','I need help!'],['אֲנִי/ani צְרִיכָה/tsarikh עֶזְרָה/ezra!','Aní tsrikhá ezrá!','I need help!'])]},
h_here:['אֲנִי/ani פֹּה/po. מָה/ma הַשְּׁאֵלָה/sheela?','Aní po. Ma hashe\'elá?','I\'m here. What\'s the question?'],h_moment:['רֶגַע/rega אֶחָד/ahat.','Réga ekhád.','One moment.'],h_pls:['בְּבַקָּשָׁה/bevakasha!','Bevakashá!','Please!'],
h_add1:['שְׁתַּיִים/shtayim וְעוֹד/od שָׁלוֹשׁ/shalosh זֶה/ze שֵׁשׁ/shesh?','Shtáyim ve\'ód shalósh ze shesh?','Two plus three is six?'],h_five:['לֹא/lo, חָמֵשׁ/hamesh.','Lo, khamésh.','No, five.'],h_yes6:['כֵּן/ken, שֵׁשׁ/shesh.','Ken, shesh.','Yes, six.'],h_noFive:['לֹא/lo! חָמֵשׁ/hamesh!','Lo! Khamésh!','No! Five!'],h_add2:['וְשָׁלוֹשׁ/shalosh וְעוֹד/od שָׁלוֹשׁ/shalosh?','Veshalósh ve\'ód shalósh?','And three plus three?'],h_sum1:['שְׁתַּיִים/shtayim כָּפוּל/kaful שָׁלוֹשׁ/shalosh זֶה/ze שֶׁבַע/sheva?','Shtáyim kafúl shalósh ze shéva?','Two times three is seven?'],h_six:['לֹא/lo, שֵׁשׁ/shesh.','Lo, shesh.','No, six.'],h_yes7:['כֵּן/ken, שֶׁבַע/sheva.','Ken, shéva.','Yes, seven.'],h_noSix:['לֹא/lo! שֵׁשׁ/shesh!','Lo! Shesh!','No! Six!'],h_sum2:['וְשָׁלוֹשׁ/shalosh כָּפוּל/kaful שָׁלוֹשׁ/shalosh?','Veshalósh kafúl shalósh?','And three times three?'],
h_word:['מַה/ma זֶּה/ze ״עֲגָלָה״/agala?','Ma ze "agalá"?','What\'s "agalá"?'],h_agala:['הָעֲגָלָה/agala שֶׁל/shel {baby}/-!','Ha\'agalá shel {baby}!','{baby}\'s stroller!'],h_word2:['מַה/ma זֶּה/ze ״מִזְוָודָה״/mizvada?','Ma ze "mizvadá"?','What\'s "mizvadá"?'],h_case:['הַמִּזְוָודָה/mizvada שֶׁל/shel {lil}/-!','Hamizvadá shel {lil}!','{lil}\'s suitcase!'],h_food:['זֶה/ze אוֹכֶל/ohel.','Ze ókhel.','It\'s food.'],h_noDad:by('parent',['לֹא/lo, אַבָּא/aba!','Lo, ába!','No, Dad!'],['לֹא/lo, אִמָּא/ima!','Lo, íma!','No, Mom!']),
h_me2:['גַּם/gam לִי/li יֵשׁ/yesh שִׁיעוּרֵי/shiur בַּיִת/bayit!','Gam li yesh shi\'uréi báyit!','I have homework too!'],h_done:['סִיַּימְתִּי/siyamti!','Siyámti!','I finished!'],
t_who:g(['שָׁלוֹם/shalom! אַתָּה/ata אַבָּא/aba שֶׁל/shel {mid}/-?','Shalóm! Atá ába shel {mid}?','Hello! Are you {mid}\'s dad?'],['שָׁלוֹם/shalom! אַתְּ/ata אִמָּא/ima שֶׁל/shel {mid}/-?','Shalóm! At íma shel {mid}?','Hello! Are you {mid}\'s mom?']),
t_good:by('mid',['{mid}/- תַּלְמִיד/talmid טוֹב/tov מְאוֹד/meod.','{mid} talmíd tov me\'ód.','{mid}\'s a very good student.'],['{mid}/- תַּלְמִידָה/talmid טוֹבָה/tov מְאוֹד/meod.','{mid} talmidá tová me\'ód.','{mid}\'s a very good student.']),t_but:by('mid',['אֲבָל/aval הוּא/hu לֹא/lo מְדַבֵּר/medaber הַרְבֵּה/harbe.','Avál hu lo medabér harbé.','But he doesn\'t talk much.'],['אֲבָל/aval הִיא/hu לֹא/lo מְדַבֶּרֶת/medaber הַרְבֵּה/harbe.','Avál hi lo medabéret harbé.','But she doesn\'t talk much.']),
t_home:by('mid',['בַּבַּיִת/bayit הוּא/hu מְדַבֵּר/medaber עִבְרִית/ivrit?','Babáyit hu medabér ivrít?','Does he speak Hebrew at home?'],['בַּבַּיִת/bayit הִיא/hu מְדַבֶּרֶת/medaber עִבְרִית/ivrit?','Babáyit hi medabéret ivrít?','Does she speak Hebrew at home?']),t_some:['כֵּן/ken, קְצָת/ktsat.','Ken, ktsat.','Yes, a little.'],t_eng:['אֲנַחְנוּ/anahnu מְדַבְּרִים/medaber גַּם/gam אַנְגְּלִית/anglit.','Anákhnu medabrím gam anglít.','We speak English too.'],t_slow:['בְּסֵדֶר/beseder. לְאַט/leat לְאַט/leat.','Beséder. Le\'át le\'át.','That\'s fine. Little by little.'],
t_friends:by('mid',['יֵשׁ/yesh לוֹ/li חֲבֵרִים/haver?','Yesh lo khaverím?','Does he have friends?'],['יֵשׁ/yesh לָהּ/li חֲבֵרוֹת/haver?','Yesh la khaverót?','Does she have friends?']),t_mate:by('mid',['כֵּן/ken! {mate}/- חָבֵר/haver שֶׁלּוֹ/shel.','Ken! {mate} khavér sheló.','Yes! {mate}\'s his friend.'],['כֵּן/ken! {mate}/- חֲבֵרָה/haver שֶׁלָּהּ/shel.','Ken! {mate} khaverá shelá.','Yes! {mate}\'s her friend.']),
t_needs:by('mid',['הוּא/hu צָרִיךְ/tsarikh סֵפֶר/sefer חָדָשׁ/hadash.','Hu tsaríkh séfer khadásh.','He needs a new book.'],['הִיא/hu צְרִיכָה/tsarikh סֵפֶר/sefer חָדָשׁ/hadash.','Hi tsrikhá séfer khadásh.','She needs a new book.']),
t_party:['יֵשׁ/yesh מְסִיבָּה/mesiba בַּכִּיתָּה/kita, בְּיוֹם/yom שְׁלִישִׁי/shlishi בְּחָמֵשׁ/hamesh.','Yesh mesibá bakitá, beyóm shlishí bekhamésh.','There\'s a class party on Tuesday at five.'],t_slowP:['לְאַט/leat, בְּבַקָּשָׁה/bevakasha.','Le\'át, bevakashá.','Slowly, please.'],t_party2:['יוֹם/yom שְׁלִישִׁי/shlishi. בְּחָמֵשׁ/hamesh.','Yom shlishí. Bekhamésh.','Tuesday. At five.'],
t_when:['מָתַי/matai הַמְּסִיבָּה/mesiba?','Matái hamesibá?','When\'s the party?'],t_tue:['בְּיוֹם/yom שְׁלִישִׁי/shlishi, בְּחָמֵשׁ/hamesh.','Beyóm shlishí, bekhamésh.','On Tuesday, at five.'],t_fri:['בְּיוֹם/yom שִׁישִׁי/shishi, בְּשָׁלוֹשׁ/shalosh.','Beyóm shishí, beshalósh.','On Friday, at three.'],t_friR:['יוֹם/yom שִׁישִׁי/shishi? לֹא/lo.','Yom shishí? Lo.','Friday? No.'],
t_more:['מָה/ma עוֹד/od?','Ma od?','What else?'],t_partyT:['יֵשׁ/yesh מְסִיבָּה/mesiba בְּיוֹם/yom שְׁלִישִׁי/shlishi, בְּחָמֵשׁ/hamesh.','Yesh mesibá beyóm shlishí, bekhamésh.','There\'s a party on Tuesday, at five.'],t_partyF:['יֵשׁ/yesh מְסִיבָּה/mesiba בְּיוֹם/yom שִׁישִׁי/shishi, בְּחָמֵשׁ/hamesh.','Yesh mesibá beyóm shishí, bekhamésh.','There\'s a party on Friday, at five.'],t_friR2:['בְּיוֹם/yom שִׁישִׁי/shishi? זֶה/ze עֶרֶב/erev שַׁבָּת/shabat!','Beyóm shishí? Ze érev shabát!','On Friday? That\'s right before Shabbat!'],t_what:by('mid',['מָה/ma הוּא/hu צָרִיךְ/tsarikh?','Ma hu tsaríkh?','What does he need?'],['מַה/ma הִיא/hu צְרִיכָה/tsarikh?','Ma hi tsrikhá?','What does she need?']),t_book:['סֵפֶר/sefer חָדָשׁ/hadash.','Séfer khadásh.','A new book.'],t_bag:['תִּיק/tik חָדָשׁ/hadash.','Tik khadásh.','A new bag.'],t_bagR:by('mid',['תִּיק/tik? יֵשׁ/yesh לוֹ/li תִּיק/tik!','Tik? Yesh lo tik!','A bag? He has a bag!'],['תִּיק/tik? יֵשׁ/yesh לָהּ/li תִּיק/tik!','Tik? Yesh la tik!','A bag? She has a bag!']),
g_first:['אַהְלָן/ahlan! פַּעַם/paam רִאשׁוֹנָה/rishon?','Áhlan! Pá\'am rishoná?','Hi there! First time?'],g_yes:['כֵּן/ken, פַּעַם/paam רִאשׁוֹנָה/rishon.','Ken, pá\'am rishoná.','Yes, first time.'],g_lots:g(['לֹא/lo, אֲנִי/ani מִתְאַמֵּן/mitamen הַרְבֵּה/harbe.','Lo, aní mit\'amén harbé.','No, I work out a lot.'],['לֹא/lo, אֲנִי/ani מִתְאַמֶּנֶת/mitamen הַרְבֵּה/harbe.','Lo, aní mit\'aménet harbé.','No, I work out a lot.']),
g_kilo:['כַּמָּה/kama קִילוֹ/kilo?','Káma kílo?','How many kilos?'],g_20:['עֶשְׂרִים/esrim.','Esrím.','Twenty.'],g_40:['אַרְבָּעִים/arbaim.','Arba\'ím.','Forty.'],g_wow:['וָואוּ/-! טוֹב/tov.','Wáu! Tov.','Wow! All right.'],
g_down:['לְמַטָּה/lemata.','Lemáta.','Down.'],g_up:['לְמַעְלָה/lemala.','Lemála.','Up.'],g_one:['עוֹד/od אַחַת/ahat!','Od akhát!','One more!'],g_weak:['אֵין/ein לִי/li כּוֹחַ/koah!','Ein li kóakh!','I have no strength left!'],g_strong:['יֵשׁ/yesh, יֵשׁ/yesh! עוֹד/od אַחַת/ahat!','Yesh, yesh! Od akhát!','You do, you do! One more!'],g_tmrw:['מָחָר/mahar?','Makhár?','Tomorrow?']});
P.P.ron={n:'Ron',he:'רון',pitch:.75,rate:1.05};
const say=(who,ln,x)=>({t:'say',who,ln,...x}),doit=(who,ln,tgt,x)=>({t:'do',who,ln,tgt,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x}),note=(set,light,x)=>({t:'note',set,light,...x});
const homework={id:'homework',name:'Homework',light:'dusk',set:'kitchen',as:'parent',hook:'{mid}\'s homework is in Hebrew. So is the help.',
 cast:{mid:[134,398],lil:[338,386]},props:{home:1,plain:1},
 beats:[
 say('mid','h_have',{f:['put','notebook',106,350,.8]}),
 say('mid','h_help',{shake:1}),
 speak('mid',null,[op('h_here',1,[]),op('h_moment',1,[['mid','h_pls']])],{open:1,hint:'{mid.He}\'s asking you.'}),
 fx('put','n4',170,352,.72),fx('put','n9',210,352,.72),fx('put','n6',250,352,.72),fx('put','n7',290,352,.72),
 speak('mid','h_sum1',[op('h_six',1,[['mid','toda']]),op('h_yes7',0,[['lil','h_noSix']])],{if:'old',pose:'you',hint:'Check {mid.his} work.'}),
 speak('mid','h_add1',[op('h_five',1,[['mid','toda']]),op('h_yes6',0,[['lil','h_noFive']])],{if:'young',pose:'you',hint:'Check {mid.his} work.'}),
 doit('mid','h_sum2','n9',{if:'old',ok:'yofi',hint:'The number cards are on the table.'}),
 doit('mid','h_add2','n6',{if:'young',ok:'yofi',hint:'The number cards are on the table.'}),
 fx('gone','n4'),fx('gone','n9'),fx('gone','n6'),fx('gone','n7'),
 speak('mid','h_word',[op('h_agala',1,[['mid','yofi']]),op('h_food',0,[['mid','h_noDad']])],{if:'baby',pose:'you',f:['bub','stroller']}),
 speak('mid','h_word2',[op('h_case',1,[['mid','yofi']]),op('h_food',0,[['mid','h_noDad']])],{if:'caseB',pose:'you',f:['bub','caseB']}),
 speak('mid','h_word2',[op('h_case',1,[['mid','yofi']]),op('h_food',0,[['mid','h_noDad']])],{if:'caseR',pose:'you',f:['bub','caseR']}),
 say('lil','h_me2',{if:'two',shake:1}),
 speak('lil','maze',[op({thisIs:'cat'},1,[['lil','yes']]),op({thisIs:'apples'},0,[['lil','no']])],{f:['bub','drawing',300],pose:'you',hint:'{lil} drew it {lil.himself}.'}),
 fx('bub',''),
 say('mid','h_done',{pose:'wave'})],
 porch:{did:'You helped with homework in a language you\'re still learning, and {mid.he} knew some of it better than you did.',tip:'Shi\'uréi báyit are "house lessons". Shel is "of": séfer shel {mid} is {mid}\'s book.',next:'Orit, {mid}\'s teacher, would like to talk.'}};
const talk={id:'teacher',name:'A talk with Orit',light:'day',set:'klass',as:'parent',hook:'Orit has a few things to tell you about {mid}, and you have a question of your own.',
 cast:{orit:[120,404],me:[330,440]},props:{},
 beats:[
 speak('orit','t_who',[op('yes',1,[['orit','k_ok']]),op('no',0,[['orit','a_noQ']])],{pose:'you'}),
 say('orit','t_good',{pose:'wave'}),say('orit','t_but',{sad:1}),
 speak('orit','t_home',[op('t_some',1,[['orit','t_slow']]),op('t_eng',1,[['orit','t_slow']])],{open:1,pose:'you',hint:'Tell her how it is at home.'}),
 speak('orit',null,[op('t_friends',1,[['orit','t_mate']]),op('u_where',0,[['orit','l_maQ']])],{hint:'Ask what you really want to know.'}),
 say('orit','t_needs',{f:['bub','book']}),fx('bub',''),
 speak('orit','t_party',[op('t_slowP',1,[['orit','t_party2']]),op('k_ok',1,[['orit','yofi']])],{open:1,pose:'you',fast:1,hint:'She said that quickly. Did you get it? You\'ll have to tell them at home.'}),
 speak('orit','k_bye',[op('k_bye',1,[]),op('toda',1,[])],{open:1,pose:'wave'}),
 note('kitchen','dusk',{cast:{spouse:[205,404]},props:{home:1}}),
 speak('spouse','t_what',[op('t_book',1,[['spouse','k_ok']]),op('t_bag',0,[['spouse','t_bagR']])],{pose:'you',hint:'Back home. What did Orit say?'}),
 speak('spouse','t_more',[op('t_partyT',1,[['spouse','yofi']]),op('t_partyF',0,[['spouse','t_friR2']])],{pose:'you'})],
 porch:{did:'You sat through a whole parent-teacher talk, asked your own question, and carried the answers home.',tip:'Days have numbers: yom rishón is Sunday, the first day. Only Shabbat has a name.',next:'You need to move. There\'s a gym down the street.'}};
const gym={id:'gym',name:'The gym',light:'day',set:'gym',as:'parent',hook:'Iron sounds the same in every language. The coach doesn\'t.',
 cast:{ron:[92,436],me:[232,440]},props:{},
 beats:[
 speak('ron','g_first',[op('g_yes',1,[['ron','yofi']]),op('g_lots',1,[['ron','yofi']])],{open:1,pose:'you'}),
 speak('ron','g_kilo',[op('g_20',1,[['ron','k_ok']],{f:['put','bar20',232,348,1]}),op('g_40',1,[['ron','g_wow']],{f:['put','bar40',232,348,1]})],{open:1,pose:'you',hint:'Be honest.'}),
 say('ron','g_down',{f:['bub','arD']}),say('ron','g_up',{f:['bub','arS']}),fx('bub',''),
 {t:'dash',who:'ron',mv:'bar',cmds:['g_down','g_up','g_down','g_up'],s:5.500,e:4.500,hint:'Move when he calls it.'},
 {t:'dash',who:'ron',mv:'bar',cmds:['g_down','d_stop','g_up','g_down','g_up','g_down','d_stop','g_up'],s:4,e:2.400,hint:'Now with a hold. When he says stop, hold it where it is.'},
 speak('ron','g_one',[op('m_go',1,[]),op('g_weak',1,[['ron','g_strong']])],{open:1,pose:'you'}),
 {t:'dash',who:'ron',mv:'bar',cmds:['g_down','g_up'],s:4,e:4},
 say('ron','l_bravo',{pose:'wave'}),
 speak('ron','g_tmrw',[op('yes',1,[['ron','yofi']]),op('k_tmrw',1,[['ron','k_bye']])],{open:1,pose:'you'})],
 porch:{did:'You trained by ear, in Hebrew, and negotiated the last rep.',tip:'Ein li kóakh, "I have no strength", works for the last set, the dishes and Sunday morning.',next:'More of this chapter is on the way: the doctor, a phone call, and something that breaks at home.'}};
P.SC.push(homework,talk,gym);P.CH.push({n:'3. Settling in',ids:['homework','teacher','gym']});
P.STAND.ron=['gym',92,436];
Object.assign(P.BACK,{homework:[['mid','h_word','h_agala','stroller','baby'],['mid','h_word2','h_case','caseB','caseB'],['mid','h_word2','h_case','caseR','caseR'],['lil','maze',{thisIs:'cat'},'drawing']],teacher:[['orit','t_home','t_some','ktsat',{t_eng:'both'}],['spouse','t_more','t_partyT','party']],gym:[['ron','g_kilo','g_20','kilo20',{g_40:'kilo40'}],['ron','g_one','g_weak','tired',{m_go:'strong'}]]});
P.STAND.mid=['kitchen',205,402];
}
