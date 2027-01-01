/* The rest of chapter three, chapter four, and more side quests. Same formats as story.he.js.
   New on a line: easy, another line that says the same thing in simpler Hebrew when the player asks "What?". */
{
const P=window.PACK,{W,O,L}=P,g=(m,f)=>({m,f}),by=(b,m,f)=>({m,f,by:b});
Object.assign(W,{
mirpaa:['מִרְפָּאָה','מרפאה','mirpa\'á','clinic'],baaya:['בְּעָיָה','בעיה','be\'ayá','problem'],koev:['כּוֹאֵב','כואב','ko\'év','hurts (she-word: ko\'évet)'],beten:['בֶּטֶן','בטן','béten','belly'],tor:['תּוֹר','תור','tor','appointment, turn, line'],rofe:['רוֹפֵא','רופא','rofé','doctor (a woman: rof\'á)'],
rosh:['רֹאשׁ','ראש','rosh','head'],yad:['יָד','יד','yad','hand, arm'],regel:['רֶגֶל','רגל','régel','leg, foot'],ozen:['אוֹזֶן','אוזן','ózen','ear'],pe:['פֶּה','פה','pe','mouth'],dubi:['דּוּבִּי','דובי','dúbi','teddy bear'],shena:['שֵׁינָה','שינה','sheiná','sleep'],refua:['רְפוּאָה','רפואה','refu\'á','medicine, healing (refu\'á shlemá: get well soon)'],
berez:['בֶּרֶז','ברז','bérez','tap','valve'],ritspa:['רִצְפָּה','רצפה','ritspá','floor'],magevet:['מַגֶּבֶת','מגבת','magévet','towel','towel'],dli:['דְּלִי','דלי','dli','bucket','bucket'],yakar:['יָקָר','יקר','yakár','expensive, dear'],mea:['מֵאָה','מאה','me\'á','a hundred'],hamishim:['חֲמִישִּׁים','חמישים','khamishím','fifty'],metaken:['מְתַקֵּן','מתקן','metakén','fixes, fix (a woman: metakénet)'],bishvil:['בִּשְׁבִיל','בשביל','bishvíl','for'],patish:['פַּטִּישׁ','פטיש','patísh','hammer','hammer'],
aharei:['אַחֲרֵי','אחרי','akharéi','after'],nakhon:['נָכוֹן','נכון','nakhón','right, correct'],hodesh:['חוֹדֶשׁ','חודש','khódesh','month'],zman:['זְמַן','זמן','zman','time'],arets:['אָרֶץ','ארץ','árets','country, land (ba\'árets: in Israel)'],kvar:['כְּבָר','כבר','kvar','already'],lehahzik:['לְהַחְזִיק','להחזיק','lehakhzík','to hold'],linshom:['לִנְשׁוֹם','לנשום','linshóm','to breathe'],lanuah:['לָנוּחַ','לנוח','lanú\'akh','to rest'],
yamin:['יָמִין','ימין','yamín','right side'],smol:['שְׂמֹאל','שמאל','smol','left side'],beita:['בְּעִיטָה','בעיטה','be\'itá','kick'],hagana:['הֲגָנָה','הגנה','haganá','defense, guard'],avoda:['עֲבוֹדָה','עבודה','avodá','work'],berekh:['בֶּרֶךְ','ברך','bérekh','knee'],etmol:['אֶתְמוֹל','אתמול','etmól','yesterday'],elay:['אֵלַי','אליי','elái','to me'],
panui:['פָּנוּי','פנוי','panúi','free, available (a woman: pnuyá)'],revii:['רְבִיעִי','רביעי','revi\'í','fourth (yom revi\'í: Wednesday)'],hamishi:['חֲמִישִׁי','חמישי','khamishí','fifth (yom khamishí: Thursday)'],lehavi:['לְהָבִיא','להביא','lehaví','to bring'],yeladim:['יְלָדִים','ילדים','yeladím','children'],lehaim:['לְחַיִּים','לחיים','lekháyim','cheers, to life'],
shvil:['שְׁבִיל','שביל','shvil','path, trail'],kova:['כּוֹבַע','כובע','kóva','hat','hat'],yafe:['יָפֶה','יפה','yafé','beautiful, nice'],har:['הַר','הר','har','mountain'],ofanayim:['אוֹפַנַּיִים','אופניים','ofanáyim','bicycle','bike'],zehirut:['זְהִירוּת','זהירות','zehirút','careful'],
abir:['אַבִּיר','אביר','abír','knight (a girl: abirá)'],drakon:['דְּרָקוֹן','דרקון','drakón','dragon','dragon'],melekh:['מֶלֶךְ','מלך','mélekh','king','crown'],keter:['כֶּתֶר','כתר','kéter','crown','crown'],sokhen:['סוֹכֵן','סוכן','sokhén','agent (a woman: sokhénet)'],sod:['סוֹד','סוד','sod','secret'],ohev:['אוֹהֵב','אוהב','ohév','loves, love (a woman: ohévet)'],lama:['לָמָּה','למה','láma','why'],ki:['כִּי','כי','ki','because']});
W.lo[3]='no, not';W.mafteah[3]='key (also a wrench)';W.li[3]='to me, for me (to him: lo, to her: la)';
const o=(id,ze,n,the,sn,sthe,en,k)=>O[id]=[ze,n,the,sn,sthe,en,k];
o('rosh','זֶה/ze','רֹאשׁ/rosh','הָרֹאשׁ/rosh','rosh','harósh','head','ze');o('yad','זֹאת/ze','יָד/yad','הַיָּד/yad','yad','hayád','hand','zot');o('beten','זֹאת/ze','בֶּטֶן/beten','הַבֶּטֶן/beten','béten','habéten','belly','zot');o('regel','זֹאת/ze','רֶגֶל/regel','הָרֶגֶל/regel','régel','harégel','foot','zot');o('ozen','זֹאת/ze','אוֹזֶן/ozen','הָאוֹזֶן/ozen','ózen','ha\'ózen','ear','zot');
o('towel','זֹאת/ze','מַגֶּבֶת/magevet','הַמַּגֶּבֶת/magevet','magévet','hamagévet','towel','zot');o('bucket','זֶה/ze','דְּלִי/dli','הַדְּלִי/dli','dli','hadlí','bucket','ze');o('wrench','זֶה/ze','מַפְתֵּחַ/mafteah','הַמַּפְתֵּחַ/mafteah','maftéakh','hamaftéakh','wrench','ze');o('hammer','זֶה/ze','פַּטִּישׁ/patish','הַפַּטִּישׁ/patish','patísh','hapatísh','hammer','ze');
o('hat','זֶה/ze','כּוֹבַע/kova','הַכּוֹבַע/kova','kóva','hakóva','hat','ze');o('sign_green','זֶה/ze','שְׁבִיל/shvil יָרוֹק/yarok','הַשְּׁבִיל/shvil הַיָּרוֹק/yarok','shvil yarók','hashvíl hayarók','green trail','ze');o('sign_red','זֶה/ze','שְׁבִיל/shvil אָדוֹם/adom','הַשְּׁבִיל/shvil הָאָדוֹם/adom','shvil adóm','hashvíl ha\'adóm','red trail','ze');o('sign_blue','זֶה/ze','שְׁבִיל/shvil כָּחוֹל/kahol','הַשְּׁבִיל/shvil הַכָּחוֹל/kahol','shvil kakhól','hashvíl hakakhól','blue trail','ze');
o('apple','זֶה/ze','תַּפּוּחַ/tapuah','הַתַּפּוּחַ/tapuah','tapúakh','hatapúakh','apple','ze');o('fish','זֶה/ze','דָּג/dag','הַדָּג/dag','dag','hadág','fish','ze');
o('crown','זֶה/ze','כֶּתֶר/keter','הַכֶּתֶר/keter','kéter','hakéter','crown','ze');o('bike','אֵלֶּה/ele','אוֹפַנַּיִים/ofanayim','הָאוֹפַנַּיִים/ofanayim','ofanáyim','ha\'ofanáyim','bicycle','éle');
Object.assign(L,{
n_wedE:['רְבִיעִי/revii לֹא/lo. חֲמִישִׁי/hamishi?','Revi\'í lo. Khamishí?','Not Wednesday. Thursday?'],n_erevQ:['בּוֹקֶר/boker? עֶרֶב/erev!','Bóker? Érev!','Morning? It\'s evening!'],do_oy:['אוֹי/-.','Oy.','Oh dear.'],w_where:['אֵיפֹה/efo כּוֹאֵב/koev?','Éifo ko\'év?','Where does it hurt?'],b_timeE:g(['מִמָּתַי/matai אַתָּה/ata בָּאָרֶץ/arets?','Mimatái atá ba\'árets?','Since when have you been in Israel?'],['מִמָּתַי/matai אַתְּ/ata בָּאָרֶץ/arets?','Mimatái at ba\'árets?','Since when have you been in Israel?']),v_hand:['כּוֹאֶבֶת/koev לִי/li הַיָּד/yad.','Ko\'évet li hayád.','My hand hurts.'],v_ear:['כּוֹאֶבֶת/koev לִי/li הָאוֹזֶן/ozen.','Ko\'évet li ha\'ózen.','My ear hurts.'],r_exp:['זֶה/ze יָקָר/yakar?','Ze yakár?','Is it expensive?'],r_100:['כֵּן/ken, מֵאָה/mea שֶׁקֶל/shekel.','Ken, me\'á shékel.','Yes, a hundred shekels.'],r_10:['לֹא/lo, עֲשָׂרָה/eser שְׁקָלִים/shekel.','Lo, asará shkalím.','No, ten shekels.'],what:['מָה/ma?','Ma?','What?'],
/* on the phone */
ph_hi:['מִרְפָּאָה/mirpaa, שָׁלוֹם/shalom.','Mirpa\'á, shalóm.','Clinic, hello.'],ph_want:g(['אֲנִי/ani רוֹצֶה/rotse תּוֹר/tor לָרוֹפְאָה/rofe.','Aní rotsé tor larof\'á.','I\'d like an appointment with the doctor.'],['אֲנִי/ani רוֹצָה/rotse תּוֹר/tor לָרוֹפְאָה/rofe.','Aní rotsá tor larof\'á.','I\'d like an appointment with the doctor.']),ph_tomR:['עַגְבָנִיּוֹת/agvaniya? זֹאת/ze מִרְפָּאָה/mirpaa!','Agvaniyót? Zot mirpa\'á!','Tomatoes? This is a clinic!'],
ph_who:['לְמִי/mi?','Lemí?','For whom?'],ph_kid:by('tiny',['לַבֵּן/ben שֶׁלִּי/shel.','Labén shelí.','For my son.'],['לַבַּת/bat שֶׁלִּי/shel.','Labát shelí.','For my daughter.']),ph_cat:['לֶחָתוּל/hatul.','Lekhatúl.','For the cat.'],ph_catR:['לֶחָתוּל/hatul? לֹא/lo!','Lekhatúl? Lo!','For the cat? No!'],
ph_name:by('tiny',['אֵיךְ/eikh קוֹרְאִים/kore לוֹ/li?','Eikh kor\'ím lo?','What\'s his name?'],['אֵיךְ/eikh קוֹרְאִים/kore לָהּ/li?','Eikh kor\'ím la?','What\'s her name?']),ph_nameA:['{tiny}/-.','{tiny}.','{tiny}.'],ph_nameB:by('tiny',['קוֹרְאִים/kore לוֹ/li {tiny}/-.','Kor\'ím lo {tiny}.','His name is {tiny}.'],['קוֹרְאִים/kore לָהּ/li {tiny}/-.','Kor\'ím la {tiny}.','Her name is {tiny}.']),
ph_old:by('tiny',['בֶּן/ben כַּמָּה/kama הוּא/hu?','Ben káma hu?','How old is he?'],['בַּת/bat כַּמָּה/kama הִיא/hu?','Bat káma hi?','How old is she?']),ph_age:by('tiny',['בֶּן/ben {tiny.age}.','Ben {tiny.age}.','{tiny.Age}.'],['בַּת/bat {tiny.age}.','Bat {tiny.age}.','{tiny.Age}.']),ph_20:by('tiny',['בֶּן/ben עֶשְׂרִים/esrim.','Ben esrím.','Twenty.'],['בַּת/bat עֶשְׂרִים/esrim.','Bat esrím.','Twenty.']),
ph_prob:['מָה/ma הַבְּעָיָה/baaya?','Ma habe\'ayá?','What\'s the problem?'],ph_belly:by('tiny',['כּוֹאֶבֶת/koev לוֹ/li הַבֶּטֶן/beten.','Ko\'évet lo habéten.','His belly hurts.'],['כּוֹאֶבֶת/koev לָהּ/li הַבֶּטֶן/beten.','Ko\'évet la habéten.','Her belly hurts.']),ph_hung:by('tiny',['הוּא/hu רָעֵב/raev.','Hu ra\'év.','He\'s hungry.'],['הִיא/hu רְעֵבָה/raev.','Hi re\'evá.','She\'s hungry.']),ph_hungR:by('tiny',['רָעֵב/raev? זֹאת/ze לֹא/lo בְּעָיָה/baaya!','Ra\'év? Zot lo be\'ayá!','Hungry? That\'s not a problem!'],['רְעֵבָה/raev? זֹאת/ze לֹא/lo בְּעָיָה/baaya!','Re\'evá? Zot lo be\'ayá!','Hungry? That\'s not a problem!']),
ph_tor:['יֵשׁ/yesh תּוֹר/tor הַיּוֹם/hayom בְּעֶשֶׂר/eser. בְּסֵדֶר/beseder?','Yesh tor hayóm be\'éser. Beséder?','There\'s an appointment today at ten. Okay?'],ph_tor2:['הַיּוֹם/hayom. בְּעֶשֶׂר/eser.','Hayóm. Be\'éser.','Today. At ten.'],ph_10:['הַיּוֹם/hayom, בְּעֶשֶׂר/eser.','Hayóm, be\'éser.','Today, at ten.'],ph_tm:['מָחָר/mahar, בְּשָׁלוֹשׁ/shalosh.','Makhár, beshalósh.','Tomorrow, at three.'],ph_when:['מָתַי/matai הַתּוֹר/tor?','Matái hatór?','When\'s the appointment?'],ph_tmR:['מָחָר/mahar? אֲבָל/aval כּוֹאֵב/koev עַכְשָׁו/akhshav!','Makhár? Avál ko\'év akhsháv!','Tomorrow? But it hurts now!'],
/* the doctor */
do_hi:g(['שָׁלוֹם/shalom, {tiny}/-! שֵׁב/shev, בְּבַקָּשָׁה/bevakasha.','Shalóm, {tiny}! Shev, bevakashá.','Hello, {tiny}! Sit down, please.'],['שָׁלוֹם/shalom, {tiny}/-! שְׁבִי/shev, בְּבַקָּשָׁה/bevakasha.','Shalóm, {tiny}! Shvi, bevakashá.','Hello, {tiny}! Sit down, please.']),
do_what:['מָה/ma כּוֹאֵב/koev?','Ma ko\'év?','What hurts?'],do_belly:['הַבֶּטֶן/beten.','Habéten.','My belly.'],do_ball:['הַכַּדּוּר/kadur.','Hakadúr.','The ball.'],do_ballR:['הַכַּדּוּר/kadur? לֹא/lo כּוֹאֵב/koev לוֹ/li!','Hakadúr? Lo ko\'év lo!','The ball? It doesn\'t hurt!'],
do_bear:['זֶה/ze דּוּבִּי/dubi.','Ze dúbi.','This is Teddy.'],do_bear2:['גַּם/gam לְדוּבִּי/dubi כּוֹאֶבֶת/koev הַבֶּטֶן/beten.','Gam ledúbi ko\'évet habéten.','Teddy\'s belly hurts too.'],do_here:['כּוֹאֵב/koev פֹּה/po?','Ko\'év po?','Does it hurt here?'],do_abit:['כֵּן/ken, קְצָת/ktsat.','Ken, ktsat.','Yes, a little.'],do_not:['לֹא/lo, פֹּה/po בְּסֵדֶר/beseder.','Lo, po beséder.','No, here it\'s okay.'],
do_mouth:['וְעַכְשָׁו/akhshav פֶּה/pe גָּדוֹל/gadol!','Ve\'akhsháv pe gadól!','And now a big mouth!'],do_aa:['אָאָה/-!','A-a-a!','Aah!'],do_ok:['זֶה/ze לֹא/lo נוֹרָא/nora. הַרְבֵּה/harbe מַיִם/mayim, וְהַרְבֵּה/harbe שֵׁינָה/shena.','Ze lo norá. Harbé máyim, veharbé sheiná.','It\'s nothing terrible. Lots of water, and lots of sleep.'],do_home:['וּמָחָר/mahar בַּבַּיִת/bayit.','Umakhár babáyit.','And tomorrow, stay home.'],do_yay:['יֵשׁ/yesh!','Yesh!','Yay!'],do_ice:['וּגְלִידָה/-?','Uglída?','And ice cream?'],do_iceR:['אוּלַי/ulai קְצָת/ktsat.','Ulái ktsat.','Maybe a little.'],do_refua:['רְפוּאָה/refua שְׁלֵמָה/refua!','Refu\'á shlemá!','Get well soon!'],
/* something breaks */
r_water:by('spouse',['אַבָּא/aba! יֵשׁ/yesh מַיִם/mayim עַל/al הָרִצְפָּה/ritspa!','Ába! Yesh máyim al haritspá!','Dad! There\'s water on the floor!'],['אִמָּא/ima! יֵשׁ/yesh מַיִם/mayim עַל/al הָרִצְפָּה/ritspa!','Íma! Yesh máyim al haritspá!','Mom! There\'s water on the floor!']),r_tap:['אוֹי/-, זֶה/ze הַבֶּרֶז/berez!','Oy, ze habérez!','Oh no, it\'s the tap!'],r_towel:['מַהֵר/maher, מַגֶּבֶת/magevet!','Mahér, magévet!','Quick, a towel!'],r_bucket:['וּדְלִי/dli!','Udlí!','And a bucket!'],r_wet:['מַיִם/mayim, מַיִם/mayim!','Máyim, máyim!','Water, water!'],
r_hi:['שָׁלוֹם/shalom, אֲנִי/ani גָּדִי/-. מָה/ma הַבְּעָיָה/baaya?','Shalóm, aní Gádi. Ma habe\'ayá?','Hello, I\'m Gadi. What\'s the problem?'],r_bad:['יֵשׁ/yesh בְּעָיָה/baaya עִם/im הַבֶּרֶז/berez.','Yesh be\'ayá im habérez.','There\'s a problem with the tap.'],r_cat:['יֵשׁ/yesh בְּעָיָה/baaya עִם/im הֶחָתוּל/hatul.','Yesh be\'ayá im hekhatúl.','There\'s a problem with the cat.'],r_catR:['אֲנִי/ani לֹא/lo מְתַקֵּן/metaken חֲתוּלִים/hatul!','Aní lo metakén khatulím!','I don\'t fix cats!'],
r_turn:['עַכְשָׁו/akhshav הַבֶּרֶז/berez.','Akhsháv habérez.','Now the tap.'],r_done:['זֶהוּ/ze! אֵין/ein מַיִם/mayim עַל/al הָרִצְפָּה/ritspa.','Zéhu! Ein máyim al haritspá.','That\'s it! No water on the floor.'],r_150:['מֵאָה/mea וַחֲמִישִּׁים/hamishim שֶׁקֶל/shekel.','Me\'á vakhamishím shékel.','A hundred and fifty shekels.'],r_yakar:['זֶה/ze יָקָר/yakar!','Ze yakár!','That\'s expensive!'],r_olim:['בִּשְׁבִיל/bishvil עוֹלִים/ole חֲדָשִׁים/hadash? אוּלַי/ulai פָּחוֹת/-.','Bishvíl olím khadashím? Ulái pakhót.','For new immigrants? Maybe less.'],r_ok120:['טוֹב/tov, טוֹב/tov. מֵאָה/mea וְעֶשְׂרִים/esrim.','Tov, tov. Me\'á ve\'esrím.','Fine, fine. A hundred and twenty.'],r_pay:['מֵאָה/mea וְעֶשְׂרִים/esrim, בְּבַקָּשָׁה/bevakasha.','Me\'á ve\'esrím, bevakashá.','A hundred and twenty, please.'],
/* second check-in */
v_again:['שָׁלוֹם/shalom! עוֹד/od פַּעַם/paam פֹּה/po!','Shalóm! Od pá\'am po!','Hello! Here again!'],v_after:['מָה/ma אַחֲרֵי/aharei יוֹם/yom שִׁישִׁי/shishi?','Ma akharéi yom shishí?','What comes after Friday?'],v_shab:['שַׁבָּת/shabat.','Shabát.','Shabbat.'],v_tue:['יוֹם/yom שְׁלִישִׁי/shlishi.','Yom shlishí.','Tuesday.'],v_nakhon:['נָכוֹן/nakhon!','Nakhón!','That\'s right!'],v_tueR:['שְׁלִישִׁי/shlishi? לֹא/lo.','Shlishí? Lo.','Tuesday? No.'],v_head:['כּוֹאֵב/koev לִי/li הָרֹאשׁ/rosh.','Ko\'év li harósh.','My head hurts.'],v_leg:['כּוֹאֶבֶת/koev לִי/li הָרֶגֶל/regel.','Ko\'évet li harégel.','My leg hurts.'],v_legR:['הָרֶגֶל/regel? לֹא/lo, הָרֹאשׁ/rosh!','Harégel? Lo, harósh!','Your leg? No, your head!'],
/* the bars in the park */
b_how:['כַּמָּה/kama הַיּוֹם/hayom?','Káma hayóm?','How many today?'],b_five:['חָמֵשׁ/hamesh.','Khamésh.','Five.'],b_ten:['עֶשֶׂר/eser!','Éser!','Ten!'],b_hold:['לְהַחְזִיק/lehahzik!','Lehakhzík!','Hold it!'],b_rest:['עַכְשָׁו/akhshav לָנוּחַ/lanuah. לִנְשׁוֹם/linshom.','Akhsháv lanú\'akh. Linshóm.','Now rest. Breathe.'],b_time:g(['כַּמָּה/kama זְמַן/zman אַתָּה/ata בָּאָרֶץ/arets?','Káma zman atá ba\'árets?','How long have you been in Israel?'],['כַּמָּה/kama זְמַן/zman אַתְּ/ata בָּאָרֶץ/arets?','Káma zman at ba\'árets?','How long have you been in Israel?']),b_month:['חוֹדֶשׁ/hodesh.','Khódesh.','A month.'],b_kvar:['כְּבָר/kvar חוֹדֶשׁ/hodesh!','Kvar khódesh!','A month already!'],b_wow:['רַק/rak חוֹדֶשׁ/hodesh? וְיֵשׁ/yesh לְךָ/li עִבְרִית/ivrit!','Rak khódesh? Veyésh lekhá ivrít!','Only a month? And you have Hebrew!'],
b_wowG:g(['רַק/rak חוֹדֶשׁ/hodesh? וְאַתָּה/ata מְדַבֵּר/medaber עִבְרִית/ivrit!','Rak khódesh? Ve\'atá medabér ivrít!','Only a month? And you speak Hebrew!'],['רַק/rak חוֹדֶשׁ/hodesh? וְאַתְּ/ata מְדַבֶּרֶת/medaber עִבְרִית/ivrit!','Rak khódesh? Ve\'at medabéret ivrít!','Only a month? And you speak Hebrew!']),b_come:g(['בּוֹא/bo לַחוּג/- שֶׁלִּי/shel, בְּיוֹם/yom רְבִיעִי/revii.','Bo lakhúg shelí, beyóm revi\'í.','Come to my class, on Wednesday.'],['בּוֹאִי/bo לַחוּג/- שֶׁלִּי/shel, בְּיוֹם/yom רְבִיעִי/revii.','Bó\'i lakhúg shelí, beyóm revi\'í.','Come to my class, on Wednesday.']),b_when:['בְּאֵיזֶה/eize יוֹם/yom?','Be\'éize yom?','On which day?'],b_wed:['יוֹם/yom רְבִיעִי/revii. אַחֲרֵי/aharei שְׁלִישִׁי/shlishi.','Yom revi\'í. Akharéi shlishí.','Wednesday. After Tuesday.'],
/* the pads */
x_r:['יָמִין/yamin!','Yamín!','Right!'],x_l:['שְׂמֹאל/smol!','Smol!','Left!'],x_k:['בְּעִיטָה/beita!','Be\'itá!','Kick!'],x_g:['הֲגָנָה/hagana!','Haganá!','Guard!'],x_hands:['יָד/yad יָמִין/yamin, יָד/yad שְׂמֹאל/smol.','Yad yamín, yad smol.','Right hand, left hand.'],x_ready:g(['מוּכָן/muhan?','Mukhán?','Ready?'],['מוּכָנָה/muhan?','Mukhaná?','Ready?']),
x_c1:['שְׂמֹאל/smol, יָמִין/yamin!','Smol, yamín!','Left, right!'],x_c2:['שְׂמֹאל/smol, יָמִין/yamin, בְּעִיטָה/beita!','Smol, yamín, be\'itá!','Left, right, kick!'],x_c3:['הֲגָנָה/hagana, יָמִין/yamin, וְאָז/az בְּעִיטָה/beita!','Haganá, yamín, ve\'áz be\'itá!','Guard, right, and then kick!'],x_good:['עֲבוֹדָה/avoda טוֹבָה/tov!','Avodá tová!','Good work!'],
x_knee:['אוֹי/-. כּוֹאֶבֶת/koev לִי/li הַבֶּרֶךְ/berekh.','Oy. Ko\'évet li habérekh.','Oh. My knee hurts.'],x_since:['מִמָּתַי/matai?','Mimatái?','Since when?'],x_etmol:['מֵאֶתְמוֹל/etmol.','Me\'etmól.','Since yesterday.'],x_oy:['אוּף/-.','Uf.','Ugh.'],x_oyR:['נָכוֹן/nakhon. אוּף/-!','Nakhón. Uf!','Exactly. Ugh!'],x_tome:['בּוֹא/bo אֵלַיי/elay בְּיוֹם/yom רִאשׁוֹן/rishon.','Bo elái beyóm rishón.','Come to me on Sunday.'],x_worse:['עוֹד/od בְּעִיטָה/beita?','Od be\'itá?','Another kick?'],x_worseR:['לֹא/lo, לֹא/lo! כּוֹאֵב/koev!','Lo, lo! Ko\'év!','No, no! It hurts!'],
/* making plans */
n_free:g(['אַתָּה/ata פָּנוּי/panui מָחָר/mahar?','Atá panúi makhár?','Are you free tomorrow?'],['אַתְּ/ata פְּנוּיָה/panui מָחָר/mahar?','At pnuyá makhár?','Are you free tomorrow?']),n_free2:g(['מָחָר/mahar. יֵשׁ/yesh לְךָ/li זְמַן/zman?','Makhár. Yesh lekhá zman?','Tomorrow. Do you have time?'],['מָחָר/mahar. יֵשׁ/yesh לָךְ/li זְמַן/zman?','Makhár. Yesh lakh zman?','Tomorrow. Do you have time?']),n_no:['מָחָר/mahar לֹא/lo. אוּלַי/ulai בְּיוֹם/yom רְבִיעִי/revii?','Makhár lo. Ulái beyóm revi\'í?','Not tomorrow. Maybe on Wednesday?'],n_work:['מָחָר/mahar יֵשׁ/yesh לִי/li עֲבוֹדָה/avoda.','Makhár yesh li avodá.','I have work tomorrow.'],n_tor:['מָחָר/mahar יֵשׁ/yesh לִי/li תּוֹר/tor.','Makhár yesh li tor.','I have an appointment tomorrow.'],
n_wedno:['בְּיוֹם/yom רְבִיעִי/revii אֲנִי/ani לֹא/lo פְּנוּיָה/panui. חֲמִישִׁי/hamishi?','Beyóm revi\'í aní lo pnuyá. Khamishí?','I\'m not free on Wednesday. Thursday?'],n_thu:['חֲמִישִׁי/hamishi טוֹב/tov לִי/li.','Khamishí tov li.','Thursday\'s good for me.'],n_shab:['אוּלַי/ulai שַׁבָּת/shabat בַּבּוֹקֶר/boker, בַּטֶּלֶפוֹן/-?','Ulái shabát babóker, batélefon?','Maybe Shabbat morning, on the phone?'],n_shabR:['בַּטֶּלֶפוֹן/-? בְּשַׁבָּת/shabat? לֹא/lo!','Batélefon? Beshabát? Lo!','On the phone? On Shabbat? No!'],
n_time:['בְּשֶׁבַע/sheva אוֹ/o בִּשְׁמוֹנֶה/shmone?','Beshéva o bishmóne?','At seven or at eight?'],n_7:['בְּשֶׁבַע/sheva.','Beshéva.','At seven.'],n_8:['בִּשְׁמוֹנֶה/shmone. הַיְּלָדִים/yeladim יְשֵׁנִים/yashen.','Bishmóne. Hayeladím yeshením.','At eight. The children will be asleep.'],n_bring:['מָה/ma לְהָבִיא/lehavi?','Ma lehaví?','What should I bring?'],n_bringR:['קָפֶה/kafe יֵשׁ/yesh, תֵּה/te יֵשׁ/yesh. אוּלַי/ulai יַיִן/yayin?','Kafé yesh, te yesh. Ulái yáyin?','There\'s coffee, there\'s tea. Maybe wine?'],
n_lehaim:['לְחַיִּים/lehaim!','Lekháyim!','Cheers!'],n_heb:g(['הָעִבְרִית/ivrit שֶׁלְּךָ/shel טוֹבָה/tov מְאוֹד/meod!','Ha\'ivrít shelkhá tová me\'ód!','Your Hebrew is very good!'],['הָעִבְרִית/ivrit שֶׁלָּךְ/shel טוֹבָה/tov מְאוֹד/meod!','Ha\'ivrít shelákh tová me\'ód!','Your Hebrew is very good!']),n_thanks:['תּוֹדָה/toda, זֶה/ze הַיַּיִן/yayin.','Todá, ze hayáyin.','Thanks, it\'s the wine.'],n_little:['לְאַט/leat לְאַט/leat.','Le\'át le\'át.','Little by little.'],
/* the hike */
i_har:['הִנֵּה/hine הָהָר/har! יָפֶה/yafe, נָכוֹן/nakhon?','Hiné hahár! Yafé, nakhón?','There\'s the mountain! Beautiful, isn\'t it?'],i_very:['יָפֶה/yafe מְאוֹד/meod!','Yafé me\'ód!','Very beautiful!'],i_big:['הוּא/hu גָּדוֹל/gadol!','Hu gadól!','It\'s big!'],i_have:['יֵשׁ/yesh מַיִם/mayim? יֵשׁ/yesh כּוֹבַע/kova?','Yesh máyim? Yesh kóva?','Do we have water? A hat?'],i_which:['אֵיזֶה/eize שְׁבִיל/shvil?','Éize shvil?','Which trail?'],i_green:['הַשְּׁבִיל/shvil הַיָּרוֹק/yarok.','Hashvíl hayarók.','The green trail.'],i_red:['הַשְּׁבִיל/shvil הָאָדוֹם/adom.','Hashvíl ha\'adóm.','The red trail.'],i_redR:['אָדוֹם/adom? זֶה/ze לֹא/lo לִילָדִים/yeladim.','Adóm? Ze lo liladím.','Red? That one isn\'t for children.'],i_kids:['הַשְּׁבִיל/shvil הַיָּרוֹק/yarok לִילָדִים/yeladim.','Hashvíl hayarók liladím.','The green trail is for children.'],i_far:['עוֹד/od הַרְבֵּה/harbe זְמַן/zman?','Od harbé zman?','Is it much longer?'],i_soon:['עוֹד/od קְצָת/ktsat.','Od ktsat.','A little more.'],i_already:['אֲנַחְנוּ/anahnu כְּבָר/kvar פֹּה/po!','Anákhnu kvar po!','We\'re already here!'],i_top:['אֲנַחְנוּ/anahnu עַל/al הָהָר/har!','Anákhnu al hahár!','We\'re on the mountain!'],
/* the bicycle */
y_try:g(['רוֹצֶה/rotse לְנַסּוֹת/- אֶת/- הָאוֹפַנַּיִים/ofanayim שֶׁלִּי/shel?','Rotsé lenasót et ha\'ofanáyim shelí?','Want to try my bike?'],['רוֹצָה/rotse לְנַסּוֹת/- אֶת/- הָאוֹפַנַּיִים/ofanayim שֶׁלִּי/shel?','Rotsá lenasót et ha\'ofanáyim shelí?','Want to try my bike?']),y_care:['זְהִירוּת/zehirut! חָתוּל/hatul!','Zehirút! Khatúl!','Careful! A cat!'],y_whew:['לִימוֹן/- בְּסֵדֶר/beseder.','Limón beséder.','Limon\'s okay.'],
/* the knight */
q_who:['מִי/mi זֶה/ze?','Mi ze?','Who is it?'],q_iam:g(['אֲנִי/ani הָאַבִּיר/abir {mid}/-!','Aní ha\'abír {mid}!','I\'m the knight {mid}!'],['אֲנִי/ani הָאַבִּירָה/abir {mid}/-!','Aní ha\'abirá {mid}!','I\'m the knight {mid}!']),q_milk:['אֲנִי/ani הֶחָלָב/halav.','Aní hekhaláv.','I\'m the milk.'],q_milkR:['הֶחָלָב/halav? הַמֶּלֶךְ/melekh רוֹצֶה/rotse קָפֶה/kafe!','Hekhaláv? Hamélekh rotsé kafé!','The milk? The king wants coffee!'],
q_drag:['יֵשׁ/yesh פֹּה/po דְּרָקוֹן/drakon!','Yesh po drakón!','There\'s a dragon here!'],q_why:['לָמָּה/lama הוּא/hu פֹּה/po?','Láma hu po?','Why is he here?'],q_because:['כִּי/ki הוּא/hu רָעֵב/raev!','Ki hu ra\'év!','Because he\'s hungry!'],q_want:['אֲנִי/ani רָעֵב/raev! לֶחֶם/lehem!','Aní ra\'év! Lékhem!','I\'m hungry! Bread!'],q_app:['וְתַפּוּחַ/tapuah!','Vetapúakh!','And an apple!'],q_fish:['וְעַכְשָׁו/akhshav דָּג/dag, בְּבַקָּשָׁה/bevakasha.','Ve\'akhsháv dag, bevakashá.','And now a fish, please.'],q_full:['תּוֹדָה/toda. אֲנִי/ani אוֹהֵב/ohev אַבִּירִים/abir.','Todá. Aní ohév abirím.','Thank you. I love knights.'],q_food:['לֶאֱכוֹל/ohel?','Le\'ekhól?','To eat?'],q_friend:['אֲנִי/ani חָבֵר/haver שֶׁלְּךָ/shel.','Aní khavér shelkhá.','I\'m your friend.'],q_friendG:g(['אֲנִי/ani חָבֵר/haver שֶׁלְּךָ/shel.','Aní khavér shelkhá.','I\'m your friend.'],['אֲנִי/ani חֲבֵרָה/haver שֶׁלְּךָ/shel.','Aní khaverá shelkhá.','I\'m your friend.']),q_crown:['הַכֶּתֶר/keter שֶׁל/shel הַמֶּלֶךְ/melekh! אֵיפֹה/efo הַכֶּתֶר/keter?','Hakéter shel hamélekh! Éifo hakéter?','The king\'s crown! Where\'s the crown?'],
/* the agent */
j_hi:g(['שָׁלוֹם/shalom, סוֹכֵן/sokhen שֶׁבַע/sheva.','Shalóm, sokhén shéva.','Hello, agent seven.'],['שָׁלוֹם/shalom, סוֹכֶנֶת/sokhen שֶׁבַע/sheva.','Shalóm, sokhénet shéva.','Hello, agent seven.']),j_secret:['יֵשׁ/yesh לִי/li סוֹד/sod.','Yesh li sod.','I have a secret.'],j_what:['מָה/ma הַסּוֹד/sod?','Ma hasód?','What\'s the secret?'],j_louder:['סוֹד/sod! סוֹד/sod!','Sod! Sod!','A secret! A secret!'],j_shh:['שֶׁקֶט/-! זֶה/ze סוֹד/sod!','Shéket! Ze sod!','Quiet! It\'s a secret!'],j_case:['הַסּוֹד/sod בַּמִּזְוָודָה/mizvada הַיְּרוּקָּה/yarok.','Hasód bamizvadá hayeruká.','The secret is in the green suitcase.'],j_not:['לֹא/lo אֲדוּמָּה/adom, לֹא/lo כְּחוּלָּה/kahol!','Lo adumá, lo k\'khulá!','Not red, not blue!'],j_num:['קַו/kav תֵּשַׁע/tesha! מַהֵר/maher!','Kav tésha! Mahér!','Line nine! Quick!'],
j_open:['הַסּוֹד/sod: סָבְתָא/savta לֹא/lo יְשֵׁנָה/yashen. הִיא/hu בַּמַּכּוֹלֶת/-!','Hasód: Sávta lo yeshená. Hi bamakólet!','The secret: Savta isn\'t asleep. She\'s in the shop!'],j_good:g(['סוֹכֵן/sokhen טוֹב/tov מְאוֹד/meod.','Sokhén tov me\'ód.','A very good agent.'],['סוֹכֶנֶת/sokhen טוֹבָה/tov מְאוֹד/meod.','Sokhénet tová me\'ód.','A very good agent.']),j_code:['כַּמָּה/kama זֶה/ze שָׁלוֹשׁ/shalosh וְעוֹד/od אַרְבַּע/arba?','Káma ze shalósh ve\'ód árba?','How much is three plus four?'],j_7:['שֶׁבַע/sheva.','Shéva.','Seven.'],j_8:['שְׁמוֹנֶה/shmone.','Shmóne.','Eight.'],
/* Savta's soap opera: ours, not a real show */
z1:['אוֹי/-, רוֹנִי/-! אֲנִי/ani אוֹהֵב/ohev אוֹתָךְ/-!','Oy, Róni! Aní ohév otákh!','Oh, Roni! I love you!'],z2:['לֹא/lo, דָּוִד/-. אֲנִי/ani אוֹהֶבֶת/ohev קָפֶה/kafe.','Lo, Davíd. Aní ohévet kafé.','No, David. I love coffee.'],z3:['קָפֶה/kafe? לָמָּה/lama קָפֶה/kafe?','Kafé? Láma kafé?','Coffee? Why coffee?'],z4:['כִּי/ki הַקָּפֶה/kafe חַם/ham. וְאַתָּה/ata קַר/kar!','Ki hakafé kham. Ve\'atá kar!','Because coffee is warm. And you\'re cold!'],z5:['רֶגַע/rega. מִי/mi זֶה/ze בַּדֶּלֶת/delet?','Réga. Mi ze badélet?','Wait. Who\'s at the door?'],z6:['אֲנִי/ani! הָאָח/- שֶׁל/shel דָּוִד/-!','Aní! Ha\'ákh shel Davíd!','Me! David\'s brother!'],z7:['אָח/-? יֵשׁ/yesh לִי/li אָח/-?','Akh? Yesh li akh?','A brother? I have a brother?'],z8:['מָחָר/mahar, עוֹד/od פַּעַם/paam!','Makhár, od pá\'am!','Tomorrow, again!'],z9:['אוּף/-! רַק/rak מָחָר/mahar?','Uf! Rak makhár?','Ugh! Not till tomorrow?']});
delete L.b_wow;delete L.q_food;delete L.q_friend;delete L.ph_hung2;
const V=(n,pitch,rate=1)=>({n,he:'',pitch,rate});
Object.assign(P.P,{sec:V('The clinic, on the phone',1.1),doc:V('Dr. Levi',1.05),gadi:V('Gadi',.78),eli:V('Eli',.88),guard:V('The guard',.75),drag:V('The dragon',.55,.95),voice:V('A voice on the phone',.7),roni:V('Roni',1.2),david:V('David',.8),bro:V('David\'s brother',.72)});
const say=(who,ln,x)=>({t:'say',who,ln,...x}),doit=(who,ln,tgt,x)=>({t:'do',who,ln,tgt,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x}),note=(set,light,x)=>({t:'note',set,light,...x});
const phone={id:'phone',name:'On the phone',light:'day',set:'phone',as:'parent',hook:'{tiny} woke up with a sore belly. Somebody has to call, and a phone has no hands to point with.',cast:{},props:{lab:'מרפאה'},
 beats:[
 note('kitchen','dawn',{cast:{tiny:[205,402]},props:{home:1,plain:1}}),
 say('tiny','x_oy',{sad:1,f:['bub','belly'],hint:'No pictures on a phone call. Remember what the problem is.'}),
 note('phone','day',{props:{lab:'מרפאה'}}),
 speak('sec','ph_hi',[op('ph_want',1,[]),op('k_tomP',0,[['sec','ph_tomR']])],{}),
 speak('sec','ph_who',[op('ph_kid',1,[]),op('ph_cat',0,[['sec','ph_catR']])],{}),
 speak('sec','ph_name',[op('ph_nameA',1,[]),op('ph_nameB',1,[])],{open:1}),
 speak('sec','ph_old',[op('ph_age',1,[['sec','k_ok']]),op('ph_20',0,[['sec','c_twentyR']])],{fast:1}),
 speak('sec','ph_prob',[op('ph_belly',1,[['sec','h_moment']]),op('ph_hung',0,[['sec','ph_hungR']])],{easy:'do_what'}),
 speak('sec','ph_tor',[op('t_slowP',1,[['sec','ph_tor2']]),op('ph_10',1,[['sec','v_nakhon']])],{open:1,fast:1,easy:'ph_tor2',hint:'Say it back, or ask for it slowly. You\'ll need it in a minute.'}),
 speak('sec','k_bye',[op('k_bye',1,[]),op('toda',1,[])],{open:1}),
 note('kitchen','dawn',{cast:{spouse:[180,404],tiny:[290,402]},props:{home:1,plain:1}}),
 speak('spouse','ph_when',[op('ph_10',1,[['spouse','yofi']]),op('ph_tm',0,[['spouse','ph_tmR']])],{pose:'you'})],
 porch:{did:'You made an appointment by phone, with nothing to point at and nobody\'s face to read.',tip:'Tor is an appointment, and also a line, or your turn in it. "Yesh tor?" can ask about either one.',next:'Ten o\'clock. {tiny} is not sure about this.'}};
const doctor={id:'doctor',name:'The doctor and the bear',light:'day',set:'clinic',as:'tiny',hook:'The doctor has cold hands and a very large teddy bear.',cast:{doc:[92,436],me:[318,446]},props:{bear:1},
 beats:[
 say('doc','do_hi',{pose:'you'}),
 speak('doc','do_what',[op('do_belly',1,[['doc','do_oy']]),op('do_ball',0,[['doc','do_ballR']])],{pose:'you',easy:'w_where'}),
 say('doc','do_bear',{pose:'wave',look:'beten'}),say('doc','do_bear2',{pose:'beten',look:'beten'}),
 doit('doc',{where:'beten'},'beten',{ok:'yofi',hint:'Show her on the bear. It\'s easier that way.'}),
 doit('doc',{where:'rosh'},'rosh',{ok:'yofi'}),doit('doc',{where:'yad'},'yad',{ok:'yofi'}),doit('doc',{where:'regel'},'regel',{ok:'yofi'}),doit('doc',{where:'ozen'},'ozen',{ok:'yofi'}),
 speak('doc','do_here',[op('do_abit',1,[['doc','k_ok']]),op('do_not',1,[['doc','yofi']])],{open:1,pose:'you',hint:'Now it\'s your belly. Say how it is.'}),
 speak('doc','do_mouth',[op('do_aa',1,[['doc','yofi']])],{pose:'you',hint:'Out loud. Everyone in the waiting room does it.'}),
 say('doc','do_ok',{pose:'wave'}),
 speak('doc','do_home',[op('do_yay',1,[]),op('do_ice',1,[['doc','do_iceR']])],{open:1,pose:'you'}),
 say('doc','do_refua',{pose:'wave'})],
 porch:{did:'You told a doctor what hurt, and helped her check a bear.',tip:'Yesh means "there is". Shouted, it means "yay!". Refu\'á shlemá, "a full recovery", is what you say to anyone who\'s sick.',next:'It\'s quiet at home. Then somebody hears water.'}};
const tap={id:'tap',name:'Water on the floor',light:'dusk',set:'kitchen',as:'spouse',hook:'Something is dripping. Now it\'s pouring.',cast:{parent:[180,404],lil:[300,402]},props:{home:1,plain:1,puddle:[250,440,.8]},
 beats:[
 say('lil','r_water',{shake:1,look:'puddle'}),say('parent','r_tap',{sad:1}),
 fx('put','towel',96,424,1.050),fx('put','bucket',166,430,.95),fx('put','shoes',330,428,1),
 doit('parent','r_towel','towel',{among:['towel','bucket','shoes'],ok:'toda',f:['gone','towel'],hurry:{s:14,who:'lil',ln:'r_wet',again:1},hint:'Move.'}),
 doit('parent','r_bucket','bucket',{among:['bucket','shoes'],ok:'toda',f:['move','bucket',250,436]}),
 note('kitchen','dusk',{cast:{gadi:[205,402]},props:{home:1,plain:1,puddle:[250,440,.8],bucket:[250,436,.9]}}),
 speak('gadi','r_hi',[op('r_bad',1,[['gadi','k_ok']]),op('r_cat',0,[['gadi','r_catR']])],{pose:'you',easy:'ph_prob'}),
 fx('put','wrench',120,352,.95),fx('put','hammer',190,352,.95),fx('put','candles',330,352,.9),
 doit('gadi',{please:'hammer'},'hammer',{among:['wrench','hammer','candles'],ok:'toda',hint:'His tools are on the table. Hand him what he asks for.'}),doit('gadi',{please:'wrench'},'wrench',{among:['wrench','hammer','candles'],ok:'toda'}),
 fx('gone','wrench'),fx('gone','hammer'),fx('gone','candles'),fx('put','valve',205,352,1.500),
 say('gadi','r_turn',{pose:'valve',look:'valve'}),
 {t:'dash',who:'gadi',mv:'valve',turn:1,cmds:['s_r','s_r','s_l','d_stop','s_r','s_l','d_stop'],s:4.500,e:2.800,hint:'You turn, he calls. When he says stop, stop.'},
 fx('gone','valve'),fx('gone','bucket'),fx('gone','puddle'),
 say('gadi','r_done',{pose:'wave'}),
 speak('gadi',null,[op('k_cost',1,[]),op('k_much',1,[])],{open:1,hint:'Before he says it, ask.'}),
 speak('gadi','r_150',[op('r_yakar',1,[]),op('r_olim',1,[])],{open:1,pose:'you',hint:'You\'re allowed to have an opinion.'}),
 say('gadi','r_ok120',{shake:1}),
 {t:'pay',who:'gadi',ln:'r_pay',sum:120,coins:[10,20,50,100],ok:'toda'},
 fx('enter','lil',318,384),say('lil','do_yay',{pose:'wave'})],
 porch:{did:'You stopped a flood, handed over the right tools and talked the price down.',tip:'Maftéakh is a key and also a wrench: the thing that opens. The people who use one are a different word.',next:'Avi has a free chair in class.'}};
const check2={id:'check2',name:'Ulpan, second check-in',light:'dusk',set:'klass',as:'spouse',card:1,hook:'Same classroom. Avi has new questions.',cast:{avi:[116,404],parent:[376,440],sofia:[318,436]},props:{ulpan:1},
 beats:[
 speak('avi','v_again',[op('shalom',1,[]),op('erev',1,[])],{open:1,pose:'wave'}),
 speak('avi','v_after',[op('v_shab',1,[['avi','v_nakhon']]),op('v_tue',0,[['avi','v_tueR']])],{test:1,pose:'you',hint:'Ten things from this chapter. Eight on your own earns the stamp.'}),
 speak('avi','do_what',[op('v_head',1,[['avi','v_nakhon']]),op('v_leg',0,[['avi','v_legR']])],{test:1,pose:'you',f:['bub','head']}),fx('bub',''),
 speak('sofia','ph_hi',[op('ph_want',1,[['sofia','k_ok']]),op('k_kilo',0,[['sofia','l_maQ']])],{test:1,pose:'you',hint:'Sofia is on the phone. You need a doctor.'}),
 speak('sofia','ph_tor',[op('ph_10',1,[['sofia','v_nakhon']]),op('ph_tm',0,[['sofia','ph_tor2']])],{test:1,pose:'you',fast:1,hint:'Say it back to her.'}),
 {t:'pay',who:'sofia',ln:'r_pay',sum:120,coins:[10,20,50,100],ok:'toda',test:1},
 speak('avi','ph_prob',[op('r_bad',1,[['avi','v_nakhon']]),op('r_cat',0,[['avi','l_maQ']])],{test:1,pose:'you',f:['bub','drip']}),
 note('clinic','dusk',{cast:{avi:[92,436]},props:{bear:1}}),
 doit('avi',{where:'ozen'},'ozen',{ok:'yofi',test:1}),doit('avi',{where:'regel'},'regel',{ok:'yofi',test:1}),doit('avi',{where:'yad'},'yad',{ok:'yofi',test:1}),
 note('klass','dusk',{props:{ulpan:1}}),
 speak('sofia','t_when',[op('t_partyT',1,[['sofia','toda']]),op('ph_10',0,[['avi','l_maQ']])],{test:1,pose:'you',f:['bub','cal3'],hint:'It\'s on the calendar. Tell her.'}),
 say('avi','l_bravo',{pose:'wave'})],
 porch:{did:'You were tested on a doctor, a plumber and a calendar, and talked your way through.',tip:'Nakhón, "right", also ends questions: yafé, nakhón? Nice, isn\'t it?',next:'The city knows your face now.',later:'The stamp comes at eight on your own. Avi runs the check-in as often as you like.'}};
const bars={id:'bars',name:'The bars in the park',light:'dawn',set:'park',as:'parent',hook:'Six in the morning, and Ron is already here.',cast:{ron:[92,440],me:[270,440]},props:{bars:1},
 beats:[
 speak('ron','boker',[op('boker',1,[])],{pose:'wave'}),
 speak('ron','b_how',[op('b_five',1,[['ron','k_ok']]),op('b_ten',1,[['ron','g_wow']])],{open:1,pose:'you'}),
 {t:'dash',who:'ron',mv:'body',cmds:['g_up','g_down','g_up','g_down'],s:4.500,e:3.400,hint:'Pull yourself up when he says it.'},
 say('ron','b_hold',{f:['bub','hold'],pose:'you'}),fx('bub',''),
 {t:'dash',who:'ron',mv:'body',cmds:['g_up','b_hold','g_down','g_up','g_down','g_up','b_hold','g_down'],s:3.600,e:2.200,hint:'Hold means stay where you are.'},
 say('ron','b_rest',{pose:'wave'}),
 speak('ron','b_time',[op('b_month',1,[['ron','b_wowG']]),op('b_kvar',1,[['ron','b_wowG']])],{open:1,pose:'you',easy:'b_timeE',hint:'Between sets, people talk.'}),
 speak('ron','b_come',[op('b_when',1,[['ron','b_wed']]),op('m_go',1,[['ron','yofi']])],{open:1,pose:'you',fast:1})],
 porch:{did:'You trained outside, on call, and got invited to something.',tip:'Lehakhzík, linshóm, lanú\'akh: to hold, to breathe, to rest. Coaches and nurses use this form because it fits everyone.',next:'Wednesday. Bring gloves.'}};
const KEYS={x_r:'right',x_l:'left',x_k:'kick',x_g:'guard'},ALLK=['left','right','kick','guard'];
const pads={id:'pads',name:'Wednesday on the mat',light:'dusk',set:'gym',as:'parent',hook:'Ron holds the pads. You listen with your hands.',cast:{ron:[126,436],me:[262,440]},props:{mat:1},
 beats:[
 say('ron','x_hands',{pose:'wave'}),
 say('ron','x_l',{f:['bub','kL']}),say('ron','x_r',{f:['bub','kR']}),say('ron','x_k',{f:['bub','kK']}),say('ron','x_g',{f:['bub','kG']}),fx('bub',''),
 speak('ron','x_ready',[op('m_go',1,[]),op('p_water',1,[['ron','k_ok']])],{open:1,pose:'you'}),
 {t:'dash',who:'ron',mv:'pads',ks:ALLK,keys:KEYS,cmds:['x_l','x_r','x_l','x_k','x_g'],s:4.500,e:3.400,hint:'One word, one move.'},
 {t:'combo',who:'ron',ln:'x_c1',keys:ALLK,steps:['left','right'],ok:'yofi',hint:'Now he strings them together. Do all of it, in order.'},
 {t:'combo',who:'ron',ln:'x_c2',keys:ALLK,steps:['left','right','kick'],ok:'yofi'},
 {t:'combo',who:'ron',ln:'x_c3',keys:ALLK,steps:['guard','right','kick'],ok:'x_good'},
 {t:'dash',who:'ron',mv:'pads',ks:ALLK,keys:KEYS,cmds:['x_r','x_g','x_l','x_k','x_r','x_g','x_k','x_l'],s:3,e:1.900,hint:'Last round. Missing one is fine.'},
 say('ron','x_good',{pose:'wave'}),
 fx('enter','eli',346,446),
 speak('eli','x_knee',[op('x_since',1,[['eli','x_etmol']]),op('x_worse',0,[['eli','x_worseR']])],{sad:1,hint:'This is Eli. This part you know how to do, in English.'}),
 speak('eli',null,[op('x_tome',1,[['eli','toda']]),op('do_refua',1,[['eli','toda']])],{open:1,hint:'He\'s waiting for you to say something useful.'})],
 porch:{did:'You trained by ear, and somebody with a sore knee found out what you do.',tip:'Yamína is "to the right". Yamín is the right side itself: yad yamín, the right hand.',next:'Dana wants to see you all. Finding a day is the hard part.'}};
const plans={id:'plans',name:'Finding a day',keep:1,light:'golden',set:'yard',as:'spouse',hook:'Everybody wants to meet. Nobody is free.',cast:{dana:[112,440],me:[300,446]},props:{cat:[196,446]},
 beats:[
 speak('dana','n_free',[op('n_work',1,[['dana','x_oy']]),op('n_no',1,[])],{open:1,pose:'you',easy:'n_free2',hint:'You\'re busy tomorrow. Say so, or offer another day.'}),
 speak('dana','n_wedno',[op('n_thu',1,[['dana','yofi']]),op('n_shab',0,[['dana','n_shabR']])],{pose:'you',fast:1,easy:'n_wedE'}),
 speak('dana','n_time',[op('n_7',1,[['dana','k_ok']]),op('n_8',1,[['dana','yofi']])],{open:1,pose:'you'}),
 speak('dana',null,[op('n_bring',1,[['dana','n_bringR']]),op('u_where',0,[['dana','l_maQ']])],{hint:'Good guests ask one more question.'}),
 note('kitchen','dusk',{cast:{dana:[180,402],me:[290,402]},props:{plain:1,wine:[226,350,.95]}}),
 speak('dana','erev',[op('erev',1,[]),op('boker',0,[['dana','n_erevQ']])],{pose:'wave'}),
 speak('dana','n_heb',[op('n_thanks',1,[['dana','n_lehaim']]),op('n_little',1,[['dana','n_lehaim']])],{open:1,pose:'you'}),
 speak('dana','n_lehaim',[op('n_lehaim',1,[])],{pose:'wave',still:1})],
 porch:{did:'You turned down one day, offered another, and ended up at a table with friends.',tip:'Panúi for a man, pnuyá for a woman: free. You\'ll need it more than any other word this year.',next:'Sunday morning, your first patient is waiting.'}};
/* side quests */
const hike={id:'hike',name:'Up the mountain',light:'day',set:'trail',as:'parent',side:1,after:'tap',hook:'Friday morning, sandwiches, and a trail with too many colors.',cast:{spouse:[40,436],mid:[324,452],tiny:[372,460],me:[100,442]},props:{},
 beats:[
 note('kitchen','dawn',{cast:{spouse:[180,404]},props:{home:1,plain:1}}),
 say('spouse','i_have',{pose:'you'}),fx('put','water',110,352,1),fx('put','hat',190,352,1),fx('put','wine',290,352,.9),
 doit('spouse',{please:'water'},'water',{among:['water','hat','wine'],ok:'toda',f:['gone','water']}),doit('spouse',{please:'hat'},'hat',{among:['hat','wine'],ok:'toda',f:['gone','hat']}),
 note('trail','day'),
 speak('spouse','i_har',[op('i_very',1,[]),op('i_big',1,[])],{open:1,pose:'you'}),
 fx('put','sign_red',168,452,1),fx('put','sign_green',220,440,1),fx('put','sign_blue',272,452,1),
 say('spouse','i_kids',{hint:'Three trails. Only one of them is a good idea.'}),
 speak('mid','i_which',[op('i_green',1,[['mid','m_go']]),op('i_red',0,[['spouse','i_redR']])],{pose:'you'}),
 doit('spouse',{where:'sign_green'},'sign_green',{ok:'yofi',hint:'Point to it.'}),fx('gone','sign_red'),fx('gone','sign_green'),fx('gone','sign_blue'),
 speak('tiny','i_far',[op('i_soon',1,[['tiny','k_uf']]),op('i_already',0,[['tiny','a_noQ']])],{sad:1,hint:'You\'ve been walking for ten minutes.'}),
 note('trail','golden',{cast:{spouse:[60,440],me:[130,444],mid:[210,456],tiny:[270,460]},props:{top:1}}),
 speak('tiny','i_far',[op('i_already',1,[['tiny','do_yay']]),op('k_tmrw',0,[['tiny','k_uf']])],{hint:'Look around. This time it\'s true.'}),
 say('mid','i_top',{pose:'wave'})],
 porch:{did:'You packed, picked a trail and answered "is it much longer?" twice.',tip:'Trails here really are marked with painted stripes. The color tells you which trail you\'re on, not how hard it is.',next:''}};
const bike={id:'bike',name:'Noam\'s bicycle',light:'golden',set:'park',as:'lil',side:1,after:'phone',hook:'Noam has a bicycle. Noam is willing to share it.',cast:{noam:[84,436]},props:{bike:[200,452,1.200]},
 beats:[
 speak('noam','y_try',[op('yesToda',1,[]),op('m_go',1,[])],{open:1,pose:'bike',look:'bike'}),
 fx('enter','me',194,432),
 {t:'dash',who:'noam',mv:'bike',with:['me','noam'],cmds:['s_s','s_r','s_l','s_s','d_stop'],s:4.600,e:3.400,hint:'He runs behind you and shouts.'},
 say('noam','y_care',{shake:1,f:['put','cat',330,452,.9]}),
 {t:'dash',who:'noam',mv:'bike',with:['me','noam'],cmds:['d_stop','s_l','s_r','d_stop','s_s','s_l','d_stop'],s:2.800,e:1.900,hint:'Limon doesn\'t move for bicycles.'},
 say('noam','y_whew',{look:'cat'}),
 speak('noam','p_again',[op('m_go',1,[]),op('p_tired',1,[['noam','k_bye']])],{open:1,pose:'you'})],
 porch:{did:'You rode a bicycle by ear, and Limon is fine.',tip:'Zehirút! is what people shout when there\'s no time for a sentence.',next:''}};
const knight={id:'knight',name:'{mid} dreams of a castle',light:'night',set:'castle',as:'mid',side:1,after:'homework',hook:'There\'s a castle, and a guard who asks too many questions.',cast:{guard:[112,440],me:[280,448]},props:{},
 beats:[
 speak('guard','q_who',[op('q_iam',1,[['guard','k_ok']]),op('q_milk',0,[['guard','q_milkR']])],{pose:'you'}),
 say('guard','q_drag',{shake:1}),
 speak('guard',null,[op('q_why',1,[['guard','q_because']]),op('k_cost',0,[['guard','l_maQ']])],{hint:'Ask the sensible question.'}),
 note('castle','night',{cast:{me:[330,448]},props:{dragon:[130,446,1.200]}}),
 fx('put','bread',210,458,.9),fx('put','apple',256,460,1.100),fx('put','fish',300,452,.8),
 doit('drag','q_want','bread',{among:['bread','apple','fish'],ok:'toda',f:['gone','bread'],hint:'You packed a lunch. Good knights do.'}),doit('drag','q_app','apple',{among:['apple','fish'],ok:'toda',f:['gone','apple']}),fx('put','shoes',210,458,.8),doit('drag','q_fish','fish',{among:['fish','shoes'],ok:'yofi',f:['gone','fish']}),
 speak('drag','q_full',[op('q_friendG',1,[['drag','toda']]),op('toda',1,[])],{open:1,look:'dragon'}),
 note('map','night',{cast:{},props:{}}),{t:'route',who:'drag',ln:'s_lsr',at:[3,3,0],steps:'lsr',end:'crown',ok:'yofi',hint:'The dragon knows where the king left something.'},
 note('castle','night',{cast:{guard:[112,440],me:[280,448]},props:{crown:[200,452,1.200]}}),
 doit('guard','q_crown','crown',{ok:'l_bravo',f:['gone','crown']})],
 porch:{did:'Nobody fought the dragon. You fed him.',tip:'Láma asks "why", and ki answers "because". Children ask the first one all day.',next:''}};
const agent={id:'agent',name:'{big} dreams of a secret',light:'night',set:'phone',as:'big',side:1,after:'phone',hook:'The phone rings at midnight. It isn\'t for your parents.',cast:{},props:{lab:'?'},
 beats:[
 say('voice','j_hi',{}),
 speak('voice','j_secret',[op('j_what',1,[]),op('j_louder',0,[['voice','j_shh']])],{}),
 speak('voice','j_code',[op('j_7',1,[['voice','v_nakhon']]),op('j_8',0,[['voice','no']])],{hint:'He wants to be sure it\'s you.'}),
 say('voice','j_case',{}),
 note('airport','night',{cast:{},props:{belt:1,case_red:[110,336],case_green:[190,336],case_blue:[270,336]}}),
 doit('voice','j_not','case_green',{ok:'yofi',f:['gone','case_green'],hint:'Think. He told you which one.'}),
 note('stop','night',{cast:{me:[40,452]},props:{}}),fx('put','bus6',132,396,.68),fx('put','bus9',240,396,.68),fx('put','bus4',346,396,.68),
 doit('voice','j_num','bus9',{among:['bus6','bus9','bus4'],ok:'yofi',hurry:{s:12,who:'voice',ln:'u_more',again:1}}),
 note('map','night',{cast:{},props:{}}),{t:'route',who:'voice',ln:'s_sl',at:[2,4,1],steps:'sl',end:'door',ok:null},
 note('phone','night',{props:{lab:'?'}}),
 speak('voice','j_open',[op('a_wow',1,[]),op('q_why',0,[['voice','j_shh']])],{hint:'So that\'s where the light was coming from.'}),
 say('voice','j_good',{})],
 porch:{did:'You carried a secret across the city, and it turned out to be about Savta.',tip:'Sod is a secret. Shéket, "quiet", is what people say about it.',next:''}};
P.SC.push(phone,doctor,tap,check2,bars,pads,plans);P.CH.at(-1).ids.push('phone','doctor','tap','check2');P.CH.push({n:'4. Regulars',ids:['bars','pads','plans']});
P.SC.find(s=>s.id=='gym').porch.next='It\'s early, and {tiny} is holding {tiny.his} belly.';
P.SIDE.push(bike,knight,agent,hike);
Object.assign(P.STAND,{sec:['phone',0,0],doc:['clinic',120,436],gadi:['kitchen',205,402],eli:['gym',120,440],guard:['castle',112,440],drag:['castle',0,0],voice:['phone',0,0]});
Object.assign(P.BACK,{phone:[['sec','ph_prob','ph_belly','belly'],['sec','ph_who','ph_kid','tinypic'],['spouse','ph_when','ph_10','clock10']],doctor:[['doc','do_what','do_belly','belly'],['doc','do_here','do_abit','ktsat',{do_not:'sunny'}]],tap:[['gadi','r_hi','r_bad','drip'],['gadi','r_150','r_yakar','bill150',{r_olim:'bill150'}]],check2:[['avi','v_after','v_shab','shabat'],['avi','do_what','v_head','head']],
 bars:[['ron','b_how','b_five','five_',{b_ten:'ten_'}],['ron','b_time','b_month','cal',{b_kvar:'cal'}]],pads:[['eli','x_knee','x_since','knee'],['ron','x_ready','m_go','kR',{p_water:'waterpic'}]],plans:[['dana','n_free','n_work','bagpic',{n_no:'cal4'}],['dana','n_lehaim','n_lehaim','wine']]});
P.STORY.push({id:'soap',name:'Savta\'s favorite show',after:'evening',set:'kitchen',light:'dusk',cast:{savta:[180,402],noam:[290,402]},props:{plain:1},lines:[['david','z1','heart'],['roni','z2','coffee'],['david','z3','coffee'],['roni','z4','cold'],['david','z5','doorpic'],['bro','z6','brother'],['david','z7','brother'],['savta','z8','tv'],['noam','z9','tv']],end:'Savta has watched this for thirty years, and nobody has ever finished a coffee.'});
}
