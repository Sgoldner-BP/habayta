/* The family's story, added on top of content.he.js: landing day, chapter two and the side quests. Same formats as there.
   New Hebrew here is written with full spelling plus vowel dots, so the plain text is right once the dots come off.
   A line that changes with one of the parents, not with whoever is being played, says so: {m,f,by:'parent'|'spouse'}. */
{
const P=window.PACK,{W,O,T,L}=P,g=(m,f)=>({m,f}),by=(b,m,f)=>({m,f,by:b});
Object.assign(W,{
darkon:['דַּרְכּוֹן','דרכון','darkón','passport','passport'],mishpaha:['מִשְׁפָּחָה','משפחה','mishpakhá','family'],mizvada:['מִזְוָודָה','מזוודה','mizvadá','suitcase','case_red'],
adom:['אָדוֹם','אדום','adóm','red (of a she-word: adumá)'],yarok:['יָרוֹק','ירוק','yarók','green (of a she-word: yeruká)'],agala:['עֲגָלָה','עגלה','agalá','stroller, cart','stroller'],kahol:['כָּחוֹל','כחול','kakhól','blue (of a she-word: k\'khulá)'],
beseder:['בְּסֵדֶר','בסדר','beséder','okay, all right'],kol:['כָּל','כל','kol','all, every (hakól: everything)'],bruhim:['בְּרוּכִים','ברוכים','brukhím','blessed (brukhím haba\'ím: welcome)'],
yerushalayim:['יְרוּשָׁלַיִם','ירושלים','yerushaláyim','Jerusalem'],lean:['לְאָן','לאן','le\'án','where to'],yalla:['יַאלְלָה','יאללה','yálla','come on, let\'s go'],behatslaha:['בְּהַצְלָחָה','בהצלחה','behatslakhá','good luck'],
otobus:['אוֹטוֹבּוּס','אוטובוס','ótobus','bus','bus7'],kav:['קַו','קו','kav','line, route'],tahana:['תַּחֲנָה','תחנה','takhaná','stop, station'],
yodea:['יוֹדֵעַ','יודע','yodé\'a','knows, know (a woman: yodá\'at)'],slikha:['סְלִיחָה','סליחה','slikhá','excuse me, sorry'],eize:['אֵיזֶה','איזה','éize','which'],shuk:['שׁוּק','שוק','shuk','market'],
arba:['אַרְבַּע','ארבע','árba','four'],hamesh:['חָמֵשׁ','חמש','khamésh','five (with he-words: khamishá)'],shesh:['שֵׁשׁ','שש','shesh','six (with he-words: shishá)'],sheva:['שֶׁבַע','שבע','shéva','seven (with he-words: shiv\'á)'],
shmone:['שְׁמוֹנֶה','שמונה','shmóne','eight (with he-words: shmoná)'],tesha:['תֵּשַׁע','תשע','tésha','nine (with he-words: tish\'á)'],eser:['עֶשֶׂר','עשר','éser','ten (with he-words: asará)'],esrim:['עֶשְׂרִים','עשרים','esrím','twenty'],
kama:['כַּמָּה','כמה','káma','how much, how many'],shekel:['שֶׁקֶל','שקל','shékel','shekel'],anahnu:['אֲנַחְנוּ','אנחנו','anákhnu','we'],yored:['יוֹרֵד','יורד','yoréd','gets off, goes down (we: yordím)'],
tsarikh:['צָרִיךְ','צריך','tsaríkh','needs, need (a woman: tsrikhá)'],agvaniya:['עַגְבָנִיָּיה','עגבנייה','agvaniyá','tomato','tomato'],tapuah:['תַּפּוּחַ','תפוח','tapúakh','apple','apple'],
kilo:['קִילוֹ','קילו','kílo','a kilo, about two pounds'],ole:['עוֹלֶה','עולה','olé','costs, goes up (an olé is also someone who makes Aliyah)'],hayom:['הַיּוֹם','היום','hayóm','today'],ulai:['אוּלַי','אולי','ulái','maybe'],mahar:['מָחָר','מחר','makhár','tomorrow'],
mashehu:['מַשֶּׁהוּ','משהו','máshehu','something'],rak:['רַק','רק','rak','only'],gam:['גַּם','גם','gam','also, too'],nora:['נוֹרָא','נורא','norá','terrible (lo norá: never mind)'],lehitraot:['לְהִתְרָאוֹת','להתראות','lehitra\'ót','see you, goodbye'],
yamina:['יָמִינָה','ימינה','yamína','to the right'],smola:['שְׂמֹאלָה','שמאלה','smóla','to the left'],yashar:['יָשָׁר','ישר','yashár','straight'],az:['אָז','אז','az','then, so'],
sefer:['סֵפֶר','ספר','séfer','book (beit séfer: school)','book'],mora:['מוֹרָה','מורה','morá','teacher'],eikh:['אֵיךְ','איך','eikh','how'],kore:['קוֹרְאִים','קוראים','kor\'ím','they call (kor\'ím li: my name is)'],
yeled:['יֶלֶד','ילד','yéled','boy, child'],ben:['בֵּן','בן','ben','son, boy (ben káma: how old)'],bat:['בַּת','בת','bat','daughter, girl (bat káma: how old)'],matai:['מָתַי','מתי','matái','when'],
mahberet:['מַחְבֶּרֶת','מחברת','makhbéret','notebook','notebook'],iparon:['עִיפָּרוֹן','עיפרון','iparón','pencil','pencil'],ravkav:['רַב-קַו','רב-קו','rav-kav','the bus card','card'],aba:['אַבָּא','אבא','ába','dad'],ima:['אִמָּא','אמא','íma','mom'],
amerika:['אָמֶרִיקָה','אמריקה','amérika','America'],kavod:['כָּבוֹד','כבוד','kavód','honor (kol hakavód: well done)'],dag:['דָּג','דג','dag','fish','fish'],naalayim:['נַעֲלַיִים','נעליים','na\'aláyim','shoes','shoes'],raev:['רָעֵב','רעב','ra\'év','hungry (a girl: re\'evá)'],tik:['תִּיק','תיק','tik','bag','bag'],muhan:['מוּכָן','מוכן','mukhán','ready'],maher:['מַהֵר','מהר','mahér','quickly'],rega:['רֶגַע','רגע','réga','a moment, wait'],ohel:['אוֹכֶל','אוכל','ókhel','food'],ayef:['עָיֵיף','עייף','ayéf','tired (a girl: ayefá)'],mita:['מִיטָּה','מיטה','mitá','bed'],lesahek:['לְשַׂחֵק','לשחק','lesakhék','to play'],gol:['גּוֹל','גול','gol','goal'],karish:['כָּרִישׁ','כריש','karísh','shark'],atsor:['עֲצוֹר','עצור','atsór','stop (to a woman: itsrí)']});
W.hu[3]='he (she: hi, they: hem)';W.kol[1]='כל';W.shtayim[3]='two (with he-words: shnáyim)';W.shalosh[3]='three (with he-words: shloshá)';W.arba[3]='four (with he-words: arba\'á)';W.li[3]='to me, for me (to her: la)';
const o=(id,ze,n,the,sn,sthe,en,k)=>O[id]=[ze,n,the,sn,sthe,en,k];
o('passport','זֶה/ze','דַּרְכּוֹן/darkon','הַדַּרְכּוֹן/darkon','darkón','hadarkón','passport','ze');
for(const [c,h,s,e,w] of[['red','אֲדוּמָּה','adumá','red','adom'],['blue','כְּחוּלָּה','k\'khulá','blue','kahol'],['green','יְרוּקָּה','yeruká','green','yarok']])o('case_'+c,'זֹאת/ze',`מִזְוָודָה/mizvada ${h}/${w}`,`הַמִּזְוָודָה/mizvada ה${c=='red'?'ָ':'ַ'}${c=='red'?h:h.replace('כְּ','כְּ')}/${w}`,'mizvadá '+s,'hamizvadá ha'+(c=='red'?'\'':'')+s,e+' suitcase','zot');
for(const [n,h,s,e] of[[4,'אַרְבַּע/arba','árba','four'],[5,'חָמֵשׁ/hamesh','khamésh','five'],[6,'שֵׁשׁ/shesh','shesh','six'],[7,'שֶׁבַע/sheva','shéva','seven'],[9,'תֵּשַׁע/tesha','tésha','nine']]){o('bus'+n,'זֶה/ze','קַו/kav '+h,'קַו/kav '+h,'kav '+s,'kav '+s,'line '+e,'ze');o('n'+n,'זֶה/ze',h,h,s,s,e,'ze')}
o('tomatoes','אֵלֶּה/ele','עַגְבָנִיּוֹת/agvaniya','הָעַגְבָנִיּוֹת/agvaniya','agvaniyót','ha\'agvaniyót','tomatoes','éle');
o('apples','אֵלֶּה/ele','תַּפּוּחִים/tapuah','הַתַּפּוּחִים/tapuah','tapukhím','hatapukhím','apples','éle');
o('notebook','זֹאת/ze','מַחְבֶּרֶת/mahberet','הַמַּחְבֶּרֶת/mahberet','makhbéret','hamakhbéret','notebook','zot');
o('pencil','זֶה/ze','עִיפָּרוֹן/iparon','הָעִיפָּרוֹן/iparon','iparón','ha\'iparón','pencil','ze');
o('shoes','אֵלֶּה/ele','נַעֲלַיִים/naalayim','הַנַּעֲלַיִים/naalayim','na\'aláyim','hana\'aláyim','shoes','éle');
o('bag','זֶה/ze','תִּיק/tik','הַתִּיק/tik','tik','hatík','bag','ze');
o('card','זֶה/ze','רַב-קַו/ravkav','הָרַב-קַו/ravkav','rav-kav','harav-kav','bus card','ze');
o('stroller','זֹאת/ze','עֲגָלָה/agala','הָעֲגָלָה/agala','agalá','ha\'agalá','stroller','zot');
o('book','זֶה/ze','סֵפֶר/sefer','הַסֵּפֶר/sefer','séfer','haséfer','book','ze');
Object.assign(L,{
/* landing day */
a_pass:['דַּרְכּוֹן/darkon, בְּבַקָּשָׁה/bevakasha.','Darkón, bevakashá.','Passport, please.'],
a_fam:g(['זֹאת/ze הַמִּשְׁפָּחָה/mishpaha שֶׁלְּךָ/shel?','Zot hamishpakhá shelkhá?','Is this your family?'],['זֹאת/ze הַמִּשְׁפָּחָה/mishpaha שֶׁלָּךְ/shel?','Zot hamishpakhá shelákh?','Is this your family?']),
a_noQ:['לֹא/lo?','Lo?','No?'],a_ok:['הַכּוֹל/kol בְּסֵדֶר/beseder.','Hakól beséder.','Everything\'s okay.'],
a_welc:['בְּרוּכִים/bruhim הַבָּאִים/ba!','Brukhím haba\'ím!','Welcome!'],
a_red:['הַמִּזְוָודָה/mizvada שֶׁלִּי/shel אֲדוּמָּה/adom.','Hamizvadá shelí adumá.','My suitcase is red.'],a_blue:['וְשֶׁלִּי/shel כְּחוּלָּה/kahol.','Veshelí k\'khulá.','And mine is blue.'],
a_sleep:by('baby',['{baby}/- יָשֵׁן/yashen.','{baby} yashén.','{baby}\'s asleep.'],['{baby}/- יְשֵׁנָה/yashen.','{baby} yeshená.','{baby}\'s asleep.']),
a_where:['לְאָן/lean?','Le\'án?','Where to?'],a_jer:['לִירוּשָׁלַיִם/yerushalayim, בְּבַקָּשָׁה/bevakasha.','Lirushaláyim, bevakashá.','To Jerusalem, please.'],a_jerQ:['יְרוּשָׁלַיִם/yerushalayim? יַאלְלָה/yalla!','Yerushaláyim? Yálla!','Jerusalem? Let\'s go!'],
a_hine:['הִנֵּה/hine יְרוּשָׁלַיִם/yerushalayim!','Hiné Yerushaláyim!','There\'s Jerusalem!'],a_wow:['וָואוּ/-!','Wáu!','Wow!'],a_luck:['בְּהַצְלָחָה/behatslaha!','Behatslakhá!','Good luck!'],
/* the family in chapter one */
f_lil:['שָׁלוֹם/shalom! אֲנִי/ani {lil}/-.','Shalóm! Aní {lil}.','Hi! I\'m {lil}.'],f_come:by('lil',['{lil}/-! בּוֹא/bo!','{lil}! Bo!','{lil}! Come!'],['{lil}/-! בּוֹאִי/bo!','{lil}! Bó\'i!','{lil}! Come!']),f_me:['אֲנִי/ani, אֲנִי/ani!','Aní, aní!','Me, me!'],
/* the bus */
u_where:['אֵיפֹה/efo הָאוֹטוֹבּוּס/otobus?','Éifo ha\'ótobus?','Where\'s the bus?'],
u_dunno:by('parent',['אֲנִי/ani לֹא/lo יוֹדֵעַ/yodea.','Aní lo yodé\'a.','I don\'t know.'],['אֲנִי/ani לֹא/lo יוֹדַעַת/yodea.','Aní lo yodá\'at.','I don\'t know.']),
u_which:['סְלִיחָה/slikha, אֵיזֶה/eize קַו/kav לַשּׁוּק/shuk?','Slikhá, éize kav lashúk?','Excuse me, which line goes to the market?'],u_cat:['סְלִיחָה/slikha, אֵיפֹה/efo הֶחָתוּל/hatul?','Slikhá, éifo hekhatúl?','Excuse me, where\'s the cat?'],u_catR:['חָתוּל/hatul? אֵין/ein חָתוּל/hatul.','Khatúl? Ein khatúl.','A cat? There\'s no cat.'],
u_seven:['קַו/kav שֶׁבַע/sheva.','Kav shéva.','Line seven.'],u_not:['לֹא/lo אַרְבַּע/arba, לֹא/lo חָמֵשׁ/hamesh. שֶׁבַע/sheva.','Lo árba, lo khamésh. Shéva.','Not four, not five. Seven.'],
u_hine:['הִנֵּה/hine קַו/kav שֶׁבַע/sheva!','Hiné kav shéva!','There\'s line seven!'],u_more:['לֹא/lo נוֹרָא/nora. יֵשׁ/yesh עוֹד/od אוֹטוֹבּוּס/otobus.','Lo norá. Yesh od ótobus.','Never mind. There\'s another bus.'],
u_howmany:['כַּמָּה/kama אַתֶּם/ata?','Káma atém?','How many are you?'],u_go:['{Go}.','{Go}.','{Go}.'],u_goX:['{GoX}.','{GoX}.','{GoX}.'],u_goR:['{GoX}? לֹא/lo, {go}!','{GoX}? Lo, {go}!','{GoX}? No, {go}!'],l_kidsA:['{Kids}.','{Kids}.','{Kids}.'],
u_card:['יֵשׁ/yesh רַב-קַו/ravkav?','Yesh rav-kav?','Do you have a bus card?'],u_cardP:['רַב-קַו/ravkav, בְּבַקָּשָׁה/bevakasha.','Rav-kav, bevakashá.','Bus card, please.'],u_noCard:['אֵין/ein.','Ein.','No, we don\'t.'],u_ten:['עֲשָׂרָה/eser שְׁקָלִים/shekel, בְּבַקָּשָׁה/bevakasha.','Asará shkalím, bevakashá.','Ten shekels, please.'],
u_s1:['הַתַּחֲנָה/tahana הַבָּאָה/ba: בֵּית/bayit הַסֵּפֶר/sefer.','Hatakhaná haba\'á: beit haséfer.','Next stop: the school.'],u_s2:['הַתַּחֲנָה/tahana הַבָּאָה/ba: הַבַּנְק/-.','Hatakhaná haba\'á: habánk.','Next stop: the bank.'],u_s3:['הַתַּחֲנָה/tahana הַבָּאָה/ba: הַשּׁוּק/shuk.','Hatakhaná haba\'á: hashúk.','Next stop: the market.'],
u_shuk:['הַשּׁוּק/shuk! הַשּׁוּק/shuk!','Hashúk! Hashúk!','The market! The market!'],u_off:['אֲנַחְנוּ/anahnu יוֹרְדִים/yored פֹּה/po!','Anákhnu yordím po!','We\'re getting off here!'],
/* the market */
k_need:['אֲנַחְנוּ/anahnu צְרִיכִים/tsarikh עַגְבָנִיּוֹת/agvaniya.','Anákhnu tsrikhím agvaniyót.','We need tomatoes.'],k_bread:['וְלֶחֶם/lehem.','Velékhem.','And bread.'],k_breadQ:['וְלֶחֶם/lehem?','Velékhem?','And bread?'],
k_what:g(['מָה/ma אַתָּה/ata צָרִיךְ/tsarikh?','Ma atá tsaríkh?','What do you need?'],['מָה/ma אַתְּ/ata צְרִיכָה/tsarikh?','Ma at tsrikhá?','What do you need?']),
k_tomP:['עַגְבָנִיּוֹת/agvaniya, בְּבַקָּשָׁה/bevakasha.','Agvaniyót, bevakashá.','Tomatoes, please.'],k_tomI:g(['אֲנִי/ani צָרִיךְ/tsarikh עַגְבָנִיּוֹת/agvaniya.','Aní tsaríkh agvaniyót.','I need tomatoes.'],['אֲנִי/ani צְרִיכָה/tsarikh עַגְבָנִיּוֹת/agvaniya.','Aní tsrikhá agvaniyót.','I need tomatoes.']),k_appP:['תַּפּוּחִים/tapuah, בְּבַקָּשָׁה/bevakasha.','Tapukhím, bevakashá.','Apples, please.'],k_appR:['לֹא/lo! עַגְבָנִיּוֹת/agvaniya!','Lo! Agvaniyót!','No! Tomatoes!'],
k_many:['כַּמָּה/kama?','Káma?','How much? How many?'],k_kilo:['קִילוֹ/kilo, בְּבַקָּשָׁה/bevakasha.','Kílo, bevakashá.','A kilo, please.'],k_four:['רַק/rak אַרְבַּע/arba.','Rak árba.','Only four.'],k_ok:['בְּסֵדֶר/beseder.','Beséder.','Okay.'],
k_want:by('mid',['אֲנִי/ani רוֹצֶה/rotse תַּפּוּחַ/tapuah!','Aní rotsé tapúakh!','I want an apple!'],['אֲנִי/ani רוֹצָה/rotse תַּפּוּחַ/tapuah!','Aní rotsá tapúakh!','I want an apple!']),k_one:['בְּסֵדֶר/beseder, אֶחָד/ahat.','Beséder, ekhád.','Okay, one.'],k_tmrw:['אוּלַי/ulai מָחָר/mahar.','Ulái makhár.','Maybe tomorrow.'],k_uf:['אוּף/-!','Uf!','Ugh!'],
k_help:['חָמֵשׁ/hamesh עַגְבָנִיּוֹת/agvaniya, בְּבַקָּשָׁה/bevakasha.','Khamésh agvaniyót, bevakashá.','Five tomatoes, please.'],
k_cost:['כַּמָּה/kama זֶה/ze עוֹלֶה/ole?','Káma ze olé?','How much does it cost?'],k_much:['כַּמָּה/kama זֶה/ze?','Káma ze?','How much is it?'],k_meQ:['אֲנִי/ani? אֶחָד/ahat!','Aní? Ekhád!','Me? One!'],
k_eight:['שְׁמוֹנָה/shmone שְׁקָלִים/shekel.','Shmoná shkalím.','Eight shekels.'],k_else:['עוֹד/od מַשֶּׁהוּ/mashehu?','Od máshehu?','Anything else?'],k_also:['סְלִיחָה/slikha, גַּם/gam אֲנִי/ani פֹּה/po!','Slikhá, gam aní po!','Excuse me, I\'m here too!'],
k_yesBread:['כֵּן/ken, לֶחֶם/lehem.','Ken, lékhem.','Yes, bread.'],k_all:['לֹא/lo, זֶה/ze הַכּוֹל/kol.','Lo, ze hakól.','No, that\'s all.'],k_noBread:['אֵין/ein לֶחֶם/lehem הַיּוֹם/hayom.','Ein lékhem hayóm.','There\'s no bread today.'],k_hala:['אוּלַי/ulai חַלָּה/hala?','Ulái khalá?','Maybe challah?'],
k_twenty:['עֶשְׂרִים/esrim שֶׁקֶל/shekel, בְּבַקָּשָׁה/bevakasha.','Esrím shékel, bevakashá.','Twenty shekels, please.'],k_bye:['לְהִתְרָאוֹת/lehitraot!','Lehitra\'ót!','See you!'],
/* finding the school */
s_where:['אֵיפֹה/efo בֵּית/bayit הַסֵּפֶר/sefer?','Éifo beit haséfer?','Where\'s the school?'],s_efoQ:['אֵיפֹה/efo?','Éifo?','Where?'],s_ask:['סְלִיחָה/slikha, אֵיפֹה/efo בֵּית/bayit הַסֵּפֶר/sefer?','Slikhá, éifo beit haséfer?','Excuse me, where\'s the school?'],s_askShuk:['סְלִיחָה/slikha, אֵיפֹה/efo הַשּׁוּק/shuk?','Slikhá, éifo hashúk?','Excuse me, where\'s the market?'],s_shukR:['הַשּׁוּק/shuk? הַיּוֹם/hayom?','Hashúk? Hayóm?','The market? Today?'],
s_r:['יָמִינָה/yamina.','Yamína.','To the right.'],s_l:['שְׂמֹאלָה/smola.','Smóla.','To the left.'],s_s:['יָשָׁר/yashar.','Yashár.','Straight.'],
s_sl:['יָשָׁר/yashar, וְאָז/az שְׂמֹאלָה/smola.','Yashár, ve\'áz smóla.','Straight, then left.'],s_lsr:['שְׂמֹאלָה/smola, יָשָׁר/yashar, וְאָז/az יָמִינָה/yamina.','Smóla, yashár, ve\'áz yamína.','Left, straight, then right.'],
s_hine:['הִנֵּה/hine בֵּית/bayit הַסֵּפֶר/sefer!','Hiné beit haséfer!','There\'s the school!'],s_then:['וְאָז/az?','Ve\'áz?','And then?'],s_noR:['לֹא/lo יָמִינָה/yamina!','Lo yamína!','Not to the right!'],s_noL:['לֹא/lo שְׂמֹאלָה/smola!','Lo smóla!','Not to the left!'],
/* first day in class */
c_orit:['בּוֹקֶר/boker טוֹב/tov! אֲנִי/ani הַמּוֹרָה/mora אוֹרִית/-.','Bóker tov! Aní hamorá Orít.','Good morning! I\'m Orit, the teacher.'],
c_name:g(['אֵיךְ/eikh קוֹרְאִים/kore לְךָ/li?','Eikh kor\'ím lekhá?','What\'s your name?'],['אֵיךְ/eikh קוֹרְאִים/kore לָךְ/li?','Eikh kor\'ím lakh?','What\'s your name?']),
c_mid:['קוֹרְאִים/kore לִי/li {mid}/-.','Kor\'ím li {mid}.','My name is {mid}.'],c_mid2:['אֲנִי/ani {mid}/-.','Aní {mid}.','I\'m {mid}.'],c_isLimon:['קוֹרְאִים/kore לִי/li לִימוֹן/-.','Kor\'ím li Limón.','My name is Limon.'],c_limonR:['לִימוֹן/-? לִימוֹן/- זֶה/ze חָתוּל/hatul!','Limón? Limón ze khatúl!','Limon? Limon\'s a cat!'],
c_old:g(['בֶּן/ben כַּמָּה/kama אַתָּה/ata?','Ben káma atá?','How old are you?'],['בַּת/bat כַּמָּה/kama אַתְּ/ata?','Bat káma at?','How old are you?']),c_age:g(['בֶּן/ben {mid.age}.','Ben {mid.age}.','{mid.Age}.'],['בַּת/bat {mid.age}.','Bat {mid.age}.','{mid.Age}.']),c_twenty:g(['בֶּן/ben עֶשְׂרִים/esrim.','Ben esrím.','Twenty.'],['בַּת/bat עֶשְׂרִים/esrim.','Bat esrím.','Twenty.']),c_twentyR:['עֶשְׂרִים/esrim?','Esrím?','Twenty?'],
c_noPen:['אוֹי/-, אֵין/ein לִי/li עִיפָּרוֹן/iparon!','Oy, ein li iparón!','Oh no, I have no pencil!'],c_okQ:['הַכּוֹל/kol בְּסֵדֶר/beseder?','Hakól beséder?','Everything okay?'],c_yesOk:['כֵּן/ken, הַכּוֹל/kol בְּסֵדֶר/beseder.','Ken, hakól beséder.','Yes, everything\'s okay.'],c_dont:g(['אֲנִי/ani לֹא/lo מֵבִין/mevin.','Aní lo mevín.','I don\'t understand.'],['אֲנִי/ani לֹא/lo מְבִינָה/mevin.','Aní lo meviná.','I don\'t understand.']),c_metoo:['לֹא/lo נוֹרָא/nora. גַּם/gam אֲנִי/ani לֹא/lo!','Lo norá. Gam aní lo!','Never mind. Me neither!'],
c_atOne:by('parent',['אֲנִי/ani בָּא/ba בְּאַחַת/ahat, בְּסֵדֶר/beseder?','Aní ba be\'akhát, beséder?','I\'m coming at one, okay?'],['אֲנִי/ani בָּאָה/ba בְּאַחַת/ahat, בְּסֵדֶר/beseder?','Aní ba\'á be\'akhát, beséder?','I\'m coming at one, okay?']),
c_when:by('parent',['מָתַי/matai אַבָּא/aba בָּא/ba?','Matái ába ba?','When is Dad coming?'],['מָתַי/matai אִמָּא/ima בָּאָה/ba?','Matái íma ba\'á?','When is Mom coming?']),
c_one:['בְּאַחַת/ahat.','Be\'akhát.','At one.'],c_three:['בְּשָׁלוֹשׁ/shalosh.','Beshalósh.','At three.'],c_threeR:['שָׁלוֹשׁ/shalosh? לֹא/lo, אַחַת/ahat.','Shalósh? Lo, akhát.','Three? No, one.'],c_come:g(['{mid}/-, בּוֹא/bo!','{mid}, bo!','{mid}, come!'],['{mid}/-, בּוֹאִי/bo!','{mid}, bó\'i!','{mid}, come!']),
/* ulpan */
l_from:g(['מֵאֵיפֹה/efo אַתָּה/ata?','Me\'éifo atá?','Where are you from?'],['מֵאֵיפֹה/efo אַתְּ/ata?','Me\'éifo at?','Where are you from?']),l_usa:['מֵאָמֶרִיקָה/amerika.','Me\'amérika.','From America.'],l_shuk:['מֵהַשּׁוּק/shuk.','Mehashúk.','From the market.'],l_shukR:['מֵהַשּׁוּק/shuk? לֹא/lo!','Mehashúk? Lo!','From the market? No!'],
l_kids:g(['כַּמָּה/kama יְלָדִים/yeled יֵשׁ/yesh לְךָ/li?','Káma yeladím yesh lekhá?','How many children do you have?'],['כַּמָּה/kama יְלָדִים/yeled יֵשׁ/yesh לָךְ/li?','Káma yeladím yesh lakh?','How many children do you have?']),l_eight:['שְׁמוֹנָה/shmone.','Shmoná.','Eight.'],l_eightR:['שְׁמוֹנָה/shmone?','Shmoná?','Eight?'],
l_name:['קוֹרְאִים/kore לִי/li {me}/-.','Kor\'ím li {me}.','My name is {me}.'],l_avi:['שָׁלוֹם/shalom! אֲנִי/ani אָבִי/-.','Shalóm! Aní Ávi.','Hello! I\'m Avi.'],l_sofia:['שָׁלוֹם/shalom! אֲנִי/ani סוֹפִיָה/-.','Shalóm! Aní Sofía.','Hi! I\'m Sofia.'],
l_seven:['שִׁבְעָה/sheva שְׁקָלִים/shekel, בְּבַקָּשָׁה/bevakasha.','Shiv\'á shkalím, bevakashá.','Seven shekels, please.'],l_four:['קַו/kav אַרְבַּע/arba.','Kav árba.','Line four.'],l_fourR:['אַרְבַּע/arba? לֹא/lo, שֶׁבַע/sheva.','Árba? Lo, shéva.','Four? No, seven.'],
l_note:['מַחְבֶּרֶת/mahberet, בְּבַקָּשָׁה/bevakasha.','Makhbéret, bevakashá.','A notebook, please.'],l_pen:['עִיפָּרוֹן/iparon, בְּבַקָּשָׁה/bevakasha.','Iparón, bevakashá.','A pencil, please.'],l_penR:['עִיפָּרוֹן/iparon? לֹא/lo.','Iparón? Lo.','A pencil? No.'],
l_dont:['אֲנִי/ani לֹא/lo מְבִינָה/mevin.','Aní lo meviná.','I don\'t understand.'],l_kind:['לֹא/lo נוֹרָא/nora. הַכּוֹל/kol בְּסֵדֶר/beseder.','Lo norá. Hakól beséder.','Never mind. Everything\'s okay.'],l_maQ:['מָה/ma?','Ma?','What?'],
l_heb:g(['אֵיךְ/eikh הָעִבְרִית/ivrit שֶׁלְּךָ/shel?','Eikh ha\'ivrít shelkhá?','How\'s your Hebrew?'],['אֵיךְ/eikh הָעִבְרִית/ivrit שֶׁלָּךְ/shel?','Eikh ha\'ivrít shelákh?','How\'s your Hebrew?']),l_soso:['כָּכָה/- כָּכָה/-.','Kákha kákha.','So-so.'],l_bravo:['כָּל/kol הַכָּבוֹד/kavod!','Kol hakavód!','Well done!'],s_rs:['יָמִינָה/yamina, וְאָז/az יָשָׁר/yashar.','Yamína, ve\'áz yashár.','Right, then straight.'],
/* at home the family mixes English and Hebrew. mix: [mostly English, half and half, all Hebrew]; the game picks by how settled they are */
m_shoes:{mix:[['Where/en are/en my/en נַעֲלַיִים/naalayim?','na\'aláyim','Where are my shoes?'],['אֵיפֹה/efo my/en נַעֲלַיִים/naalayim?','éifo, na\'aláyim','Where are my shoes?'],['אֵיפֹה/efo הַנַּעֲלַיִים/naalayim שֶׁלִּי/shel?','Éifo hana\'aláyim shelí?','Where are my shoes?']]},
m_hungry:{mix:[by('tiny',['I\'m/en רָעֵב/raev!','ra\'év','I\'m hungry!'],['I\'m/en רְעֵבָה/raev!','re\'evá','I\'m hungry!']),by('tiny',['אֲנִי/ani so/en רָעֵב/raev!','aní, ra\'év','I\'m so hungry!'],['אֲנִי/ani so/en רְעֵבָה/raev!','aní, re\'evá','I\'m so hungry!']),by('tiny',['אֲנִי/ani רָעֵב/raev!','Aní ra\'év!','I\'m hungry!'],['אֲנִי/ani רְעֵבָה/raev!','Aní re\'evá!','I\'m hungry!'])]},
m_bread:{up:1,mix:[['You/en want/en לֶחֶם/lehem?','lékhem','You want bread?'],by('tiny',['אַתָּה/ata want/en לֶחֶם/lehem?','atá, lékhem','You want bread?'],['אַתְּ/ata want/en לֶחֶם/lehem?','at, lékhem','You want bread?']),by('tiny',['אַתָּה/ata רוֹצֶה/rotse לֶחֶם/lehem?','Atá rotsé lékhem?','You want bread?'],['אַתְּ/ata רוֹצָה/rotse לֶחֶם/lehem?','At rotsá lékhem?','You want bread?'])]},
m_apple:{up:1,mix:[['You/en want/en a/en תַּפּוּחַ/tapuah?','tapúakh','You want an apple?'],by('tiny',['אַתָּה/ata want/en a/en תַּפּוּחַ/tapuah?','atá, tapúakh','You want an apple?'],['אַתְּ/ata want/en a/en תַּפּוּחַ/tapuah?','at, tapúakh','You want an apple?']),by('tiny',['אַתָּה/ata רוֹצֶה/rotse תַּפּוּחַ/tapuah?','Atá rotsé tapúakh?','You want an apple?'],['אַתְּ/ata רוֹצָה/rotse תַּפּוּחַ/tapuah?','At rotsá tapúakh?','You want an apple?'])]},
m_milk:{mix:[['Yes/en! And/en חָלָב/halav!','khaláv','Yes! And milk!'],['כֵּן/ken! And/en חָלָב/halav!','ken, khaláv','Yes! And milk!'],['כֵּן/ken! וְחָלָב/halav!','Ken! Vekhaláv!','Yes! And milk!']]},
m_bag:{mix:[['I/en need/en my/en תִּיק/tik.','tik','I need my bag.'],['אֵיפֹה/efo my/en תִּיק/tik?','éifo, tik','Where\'s my bag?'],['אֵיפֹה/efo הַתִּיק/tik שֶׁלִּי/shel?','Éifo hatík shelí?','Where\'s my bag?']]},
m_three:{mix:[['שְׁלוֹשָׁה/shalosh תַּפּוּחִים/tapuah for/en lunch/en, please/en.','shloshá tapukhím','Three apples for lunch, please.'],['שְׁלוֹשָׁה/shalosh תַּפּוּחִים/tapuah for/en lunch/en, בְּבַקָּשָׁה/bevakasha.','shloshá tapukhím, bevakashá','Three apples for lunch, please.'],['שְׁלוֹשָׁה/shalosh תַּפּוּחִים/tapuah, בְּבַקָּשָׁה/bevakasha.','Shloshá tapukhím, bevakashá.','Three apples, please.']]},
m_ready:{mix:[['It\'s/en late/en! Is/en everything/en מוּכָן/muhan?','mukhán','It\'s late! Is everything ready?'],['It\'s/en late/en! הַכּוֹל/kol מוּכָן/muhan?','hakól mukhán','It\'s late! Is everything ready?'],['הַכּוֹל/kol מוּכָן/muhan?','Hakól mukhán?','Is everything ready?']]},
m_go:['כֵּן/ken! יַאלְלָה/yalla!','Ken! Yálla!','Yes! Let\'s go!'],m_wait:['רֶגַע/rega! אֵיפֹה/efo {baby}/-?','Réga! Éifo {baby}?','Wait! Where\'s {baby}?'],m_wait2:['רֶגַע/rega! אֵיפֹה/efo הַתִּיק/tik שֶׁלִּי/shel?','Réga! Éifo hatík shelí?','Wait! Where\'s my bag?'],m_wait2R:['הִנֵּה/hine הַתִּיק/tik!','Hiné hatík!','Here\'s the bag!'],m_fast:['יַאלְלָה/yalla, מַהֵר/maher!','Yálla, mahér!','Come on, quick!'],
e_food:{mix:[['Dinner/en is/en מוּכָן/muhan!','mukhán','Dinner is ready!'],['הָאוֹכֶל/ohel is/en מוּכָן/muhan!','ha\'ókhel, mukhán','The food is ready!'],['הָאוֹכֶל/ohel מוּכָן/muhan!','Ha\'ókhel mukhán!','The food is ready!']]},
e_more:{mix:[['I/en want/en עוֹד/od!','od','I want more!'],['אֲנִי/ani want/en עוֹד/od!','aní, od','I want more!'],by('tiny',['אֲנִי/ani רוֹצֶה/rotse עוֹד/od!','Aní rotsé od!','I want more!'],['אֲנִי/ani רוֹצָה/rotse עוֹד/od!','Aní rotsá od!','I want more!'])]},e_little:['בְּסֵדֶר/beseder, עוֹד/od קְצָת/ktsat.','Beséder, od ktsat.','Okay, a little more.'],
e_tired:{mix:[by('mid',['I\'m/en not/en עָיֵיף/ayef!','ayéf','I\'m not tired!'],['I\'m/en not/en עֲיֵיפָה/ayef!','ayefá','I\'m not tired!']),by('mid',['אֲנִי/ani not/en עָיֵיף/ayef!','aní, ayéf','I\'m not tired!'],['אֲנִי/ani not/en עֲיֵיפָה/ayef!','aní, ayefá','I\'m not tired!']),by('mid',['אֲנִי/ani לֹא/lo עָיֵיף/ayef!','Aní lo ayéf!','I\'m not tired!'],['אֲנִי/ani לֹא/lo עֲיֵיפָה/ayef!','Aní lo ayefá!','I\'m not tired!'])]},e_bed:['לַמִּיטָּה/mita!','Lamitá!','To bed!'],
e_ball:{mix:[['Where\'s/en my/en כַּדּוּר/kadur?','kadúr','Where\'s my ball?'],['אֵיפֹה/efo my/en כַּדּוּר/kadur?','éifo, kadúr','Where\'s my ball?'],['אֵיפֹה/efo הַכַּדּוּר/kadur שֶׁלִּי/shel?','Éifo hakadúr shelí?','Where\'s my ball?']]},
e_story:{mix:[['One/en more/en סִיפּוּר/sipur!','sipúr','One more story!'],['עוֹד/od סִיפּוּר/sipur, please/en!','od sipúr','One more story, please!'],['עוֹד/od סִיפּוּר/sipur אֶחָד/ahat!','Od sipúr ekhád!','One more story!']]},
/* the park */
p_ball:['יֵשׁ/yesh כַּדּוּר/kadur!','Yesh kadúr!','There\'s a ball!'],p_play:g(['אַתָּה/ata רוֹצֶה/rotse לְשַׂחֵק/lesahek?','Atá rotsé lesakhék?','Do you want to play?'],['אַתְּ/ata רוֹצָה/rotse לְשַׂחֵק/lesahek?','At rotsá lesakhék?','Do you want to play?']),
p_water:g(['רֶגַע/rega, אֲנִי/ani רוֹצֶה/rotse מַיִם/mayim.','Réga, aní rotsé máyim.','Wait, I want water.'],['רֶגַע/rega, אֲנִי/ani רוֹצָה/rotse מַיִם/mayim.','Réga, aní rotsá máyim.','Wait, I want water.']),p_here:['הִנֵּה/hine מַיִם/mayim.','Hiné máyim.','Here\'s water.'],
p_gol:['גּוֹל/gol! גּוֹל/gol!','Gol! Gol!','Goal! Goal!'],p_again:['עוֹד/od פַּעַם/paam?','Od pá\'am?','Again?'],p_tired:g(['אֲנִי/ani עָיֵיף/ayef.','Aní ayéf.','I\'m tired.'],['אֲנִי/ani עֲיֵיפָה/ayef.','Aní ayefá.','I\'m tired.']),p_home:['{lil}/-! {tiny}/-! הַבַּיְתָה/bayit!','{lil}! {tiny}! Habáyta!','{lil}! {tiny}! Time to go home!'],
/* the shark dream */
d_fish:['שָׁלוֹם/shalom! אֲנִי/ani דָּג/dag.','Shalóm! Aní dag.','Hello! I\'m a fish.'],d_you:g(['אַתָּה/ata כָּרִישׁ/karish!','Atá karísh!','You\'re a shark!'],['אַתְּ/ata כָּרִישׁ/karish!','At karísh!','You\'re a shark!']),d_whoQ:g(['מִי/mi אַתָּה/ata?','Mi atá?','Who are you?'],['מִי/mi אַתְּ/ata?','Mi at?','Who are you?']),d_iam:['אֲנִי/ani כָּרִישׁ/karish!','Aní karísh!','I\'m a shark!'],d_iamfish:['אֲנִי/ani דָּג/dag!','Aní dag!','I\'m a fish!'],d_no:['לֹא/lo! אֲנִי/ani דָּג/dag!','Lo! Aní dag!','No! I\'m the fish!'],
d_stop:g(['עֲצוֹר/atsor!','Atsór!','Stop!'],['עִצְרִי/atsor!','Itsrí!','Stop!']),d_home:['הִנֵּה/hine הַבַּיִת/bayit! כָּל/kol הַכָּבוֹד/kavod!','Hiné habáyit! Kol hakavód!','Here\'s home! Well done!'],d_wake:['בּוֹקֶר/boker טוֹב/tov, {tiny}/-!','Bóker tov, {tiny}!','Good morning, {tiny}!']});
/* chapter one, with the whole family arriving */
L.g2=['אֵלֶּה/ele הַשְּׁכֵנִים/shakhen הַחֲדָשִׁים/hadash.','Éle hashkhením hakhadashím.','It\'s the new neighbors.'];L.g3=['הֵם/hu מְבִינִים/mevin עִבְרִית/ivrit?','Hem meviním ivrít?','Do they understand Hebrew?'];L.n2=L.g2;L.n3=L.g3;
/* the family. f: spoken to as a girl or woman */
/* the family itself is in family.js: every player has their own. Scenes give parts to big, mid, lil and tiny, never to a named child. */
const V=(n,he,pitch,rate=1)=>({n,he,pitch,rate});
Object.assign(P.P,{man:V('The father','',.85),woman:V('The mother','',1.08),parent:V('The father','',.85),spouse:V('The mother','',1.08),girl:V('A girl','',1.35),boy:V('A boy','',1.45),child:V('A child','',1.4),yoni:V('Yoni','יוני',1.4),clerk:V('The passport officer','',.8),driver:V('The driver','',.72),ruti:V('Ruti','רותי',.95),moti:V('Moti','מוטי',.7,1.05),tamar:V('Tamar','תמר',1.3),orit:V('Orit','אורית',1.1),avi:V('Avi','אבי',.78),sofia:V('Sofia','סופיה',1.12),fish:V('A small fish','',1.6)});
const say=(who,ln,x)=>({t:'say',who,ln,...x}),doit=(who,ln,tgt,x)=>({t:'do',who,ln,tgt,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x}),note=(set,light,x)=>({t:'note',set,light,...x});
const SC=Object.fromEntries(P.SC.map(s=>[s.id,s]));
/* 1: who plays which scene, and small additions */
SC.shop.as='big';SC.shop.hook='Savta has an empty milk carton, and {big} wants to go.';SC.limon.as='catk';SC.limon.hook='It\'s dark, and Noam looks worried. {catk} goes out to help.';
{const b=SC.gate.beats,i=b.findIndex(x=>x.t=='fx'&&x.a[0]=='me');b[i]={t:'fx',a:['me',330,430,1]};const cq=b.find(x=>x.pre);cq.pre=['move','cat',236,418];const j=b.findIndex(x=>x.t=='replay');b.splice(j,0,say('lil','f_lil',{pose:'wave'}),say('noam','f_come',{pose:'you'}))}
SC.gate.hook='A family is moving in. It\'s yours.';SC.gate.all=1;
{const b=SC.shop.beats.find(x=>x.ln=='whatYou');b.opts.splice(1,0,op('yesMilkQ',1,[]));b.hint='What did Savta need? There\'s more than one way to ask.'}
{const f=SC.friday;f.cast.big=[112,404];f.beats.forEach(b=>{if(b.t=='note'&&b.set=='kitchen')b.cast={...b.cast,big:[112,404]};if(b.ln=='fTwo')b.hint='From here, ten things need you, and there\'s no pointing.';if(b.ln=='threeCups'){b.hurry={s:20,who:'big',ln:'f_me'};b.hint='The sun is going down. If it runs out, someone will help.'}if(b.ln=='n3')b.hint='This time everyone turns to you.'});
 f.porch.did='New people knocked, and Noam asked about them what he once asked about you. You were the one who answered.'}
SC.gate.porch.did='Your family stood at a gate and understood nothing. Then you heard the same four lines again, and answered.';
/* 0: landing day. The game is learned by playing it: listen, say, touch, answer. */
const landing={id:'landing',name:'Landing day',by:'',light:'day',set:'airport',hook:'The plane is down. Everyone\'s been up all night.',
 cast:{clerk:[112,404],me:[276,432],spouse:[346,424],big:[232,452],mid:[312,458],lil:[378,456],tiny:[262,470],x1:[196,462],x2:[160,454]},props:{},
 beats:[
 say('clerk','shalom',{pose:'wave',hold:1,hint:'He\'s talking to you. Words you don\'t know yet are mist. Tap Again to hear him once more, or Slowly.'}),
 speak('clerk','shalom',[op('shalom',1,[])],{pose:'you',still:1,hint:'Say it back to him, out loud. Then choose it.'}),
 fx('put','passport',176,316,.9),
 doit('clerk','a_pass','passport',{pose:'passport',look:'passport',ok:'toda',hint:'He needs something from you. Touch it.',f:['gone','passport']}),
 speak('clerk','a_fam',[op('yes',1,[['clerk','a_ok']]),op('no',0,[['clerk','a_noQ']])],{pose:'lil',look:'lil',hint:'Not sure? Tap In English. It\'s always there.'}),
 say('clerk','a_welc',{pose:'wave'}),
 note('airport','day',{cast:{big:[60,440],spouse:[362,438],lil:[290,454],tiny:[378,466],mid:[330,462],x1:[232,470],x2:[106,462]},props:{belt:1,case_green:[118,336],stroller:{if:'baby',v:[176,462]}}}),
 say('big','a_red',{f:['bub','caseR'],pose:'you'}),
 say('lil','a_blue',{f:['bub','caseB'],pose:'you'}),
 fx('bub',''),
 fx('put','case_red',184,336),fx('put','case_blue',250,336),
 doit('big',{where:'case_red'},'case_red',{ok:'toda',hint:'That\'s {big.his} suitcase. Stuck? Tap Show me.',f:['gone','case_red']}),
 doit('lil',{where:'case_blue'},'case_blue',{ok:'toda',f:['gone','case_blue']}),
 say('spouse','a_sleep',{if:'baby',pose:'stroller',look:'stroller'}),
 note('taxi','day',{cast:{driver:[112,470],tiny:[356,412],lil:[300,420]}}),
 speak('driver','a_where',[op('a_jer',1,[['driver','a_jerQ']]),op('toda',0,[['driver','a_where']])],{pose:'you',f:['bub','jeru'],hint:'Where does your family live now?'}),
 note('taxi','golden',{cast:{driver:[112,470],tiny:[356,412],lil:[300,420]},props:{jer:1}}),
 say('driver','a_hine',{pose:'window'}),
 say('tiny','a_wow',{}),
 speak('driver','a_luck',[op('toda',1,[]),op('shalom',1,[])],{pose:'you',hint:'Sometimes more than one answer is right.'})],
 porch:{did:'You landed, showed your passport, found the suitcases and got a taxi home, all in Hebrew.',tip:'Bevakashá is what you say when you ask, and also when you hand something over.',next:'There\'s a gate, and there are voices behind it.'}};
/* 2: out the gate */
const bus={id:'bus',name:'Which bus?',light:'day',set:'stop',as:'busk',hook:'Everyone needs the market. Nobody knows the bus.',
 cast:{ruti:[84,440],me:[196,446],parent:[266,438],mid:[318,452],lil:[358,460],tiny:[234,464],x1:[140,466],x2:[388,452]},props:{},
 beats:[
 say('tiny','u_where',{pose:'you'}),
 say('parent','u_dunno',{shake:1}),
 speak('ruti',null,[op('u_which',1,[]),op('u_cat',0,[['ruti','u_catR']])],{hint:'She looks like she knows. Ask her which bus goes to the market.',f:['bub','shuk']}),
 say('ruti','u_seven',{f:['bub','seven']}),
 fx('bub',''),note('stop','day',{cast:{ruti:[84,440],me:[232,446],tiny:[300,462]},props:{machine:1}}),
 speak('ruti','u_card',[op('u_noCard',1,[['ruti','k_ok']]),op('yes',0,[['ruti','s_efoQ']])],{pose:'you',f:['bub','card'],hint:'You\'ve just moved here. You don\'t have one yet.'}),
 {t:'pay',who:'ruti',ln:'u_ten',sum:10,ok:'yofi',hint:'The machine sells bus cards. Ruti reads you the price.'},
 note('stop','day',{cast:{ruti:[46,446]}}),fx('put','bus4',226,394,1.300),
 say('ruti',{thisIs:'bus4'},{look:'bus4'}),fx('gone','bus4'),fx('put','bus5',226,394,1.300),
 say('ruti',{thisIs:'bus5'},{look:'bus5'}),fx('gone','bus5'),
 say('ruti','u_not',{shake:1}),
 fx('put','bus6',226,394,1.300),say('ruti',{thisIs:'bus6'},{look:'bus6'}),fx('gone','bus6'),
 fx('put','bus9',132,392,.68),fx('put','bus4',238,392,.68),fx('put','bus7',344,392,.68),
 doit('ruti','u_hine','bus7',{among:['bus9','bus4','bus7'],hurry:{s:14,who:'ruti',ln:'u_more',again:1},hint:'Buses don\'t wait. If you miss it, another one comes.',ok:'yofi'}),
 note('busin','day',{cast:{driver:[60,404],me:[166,446],parent:[252,430],mid:[300,446],lil:[342,456],tiny:[378,462],x1:[212,464],x2:[128,466]}}),
 speak('driver','u_howmany',[op('u_go',1,[['driver','k_ok']]),op('u_goX',0,[['driver','u_goR']])],{pose:'you',hint:'{Others} of them, and you.'}),
 fx('put','card',132,386,1),doit('driver','u_cardP','card',{ok:'toda',f:['gone','card'],hint:'Show him what he asked for.'}),
 fx('prop','stopb',1),
 {t:'stop',who:'driver',lines:[['driver','u_s1'],['driver','u_s2'],['driver','u_s3']],hit:2,no:['tiny','odlo'],miss:['tiny','u_shuk'],ok:null,hint:'Press the button when you hear your stop. You\'re going to the market.'},
 say('mid','u_off',{pose:'you'})],
 porch:{did:'The grown-up didn\'t know which bus. You asked, paid and got everyone off at the right stop.',tip:'Numbers come in two shapes. Shéva for the bus, shiv\'á for shekels. People will understand either one.',next:'Now somebody has to buy the tomatoes.'}};
const market={id:'market',name:'The market',light:'day',set:'market',as:'spouse',hook:'Tomatoes and bread. That\'s all you came for.',
 cast:{moti:[262,404],mid:[336,460],me:[376,440]},props:{},
 beats:[
 note('kitchen','day',{cast:{parent:[205,402]},props:{home:1}}),
 say('parent','k_need',{f:['bub','toms'],pose:'you'}),say('parent','k_bread',{f:['bub','bread'],hint:'Two things. Keep them in your head.'}),
 note('market','day'),
 say('moti',{thisIs:'tomatoes'},{pose:'tomatoes',look:'tomatoes'}),say('moti',{thisIs:'apples'},{pose:'apples',look:'apples'}),
 speak('moti','k_what',[op('k_tomP',1,[['moti','tov1']]),op('k_tomI',1,[['moti','tov1']]),op('k_appP',0,[['mid','k_appR']])],{pose:'you'}),
 speak('moti','k_many',[op('k_kilo',1,[['moti','k_ok']]),op('k_four',1,[['moti','k_ok']])],{open:1,pose:'you',hint:'Up to you.'}),
 say('mid','k_want',{pose:'apples',look:'apples'}),
 speak('mid',null,[op('k_one',1,[['mid','toda']],{f:['put','apple',306,414,.9]}),op('k_tmrw',1,[['mid','k_uf']])],{open:1,hint:'Your call. {mid.He}\'ll remember.'}),
 fx('enter','ruti',44,446),
 {t:'count',who:'ruti',ln:'k_help',n:5,max:7,item:'tomato',ok:'toda',hint:'She can\'t reach. Help her.'},
 speak('moti',null,[op('k_cost',1,[]),op('k_much',1,[]),op('u_howmany',0,[['moti','k_meQ']])],{hint:'You have your tomatoes. Find out what they cost.'}),
 {t:'pay',who:'moti',ln:'k_eight',sum:8,ok:'toda'},
 speak('moti','k_else',[op('k_yesBread',1,[['moti','k_noBread']]),op('k_all',0,[['mid','k_breadQ']])],{pose:'you',hint:'There\'s a line behind you now.',hurry:{s:16,who:'ruti',ln:'k_also',again:1}}),
 fx('put','hala',298,322,.62),
 speak('moti','k_hala',[op('yesToda',1,[]),op('k_cost',1,[])],{open:1,pose:'hala',look:'hala'}),
 {t:'pay',who:'moti',ln:'k_twenty',sum:20,ok:'toda'},
 speak('moti','k_bye',[op('k_bye',1,[]),op('toda',1,[])],{open:1,pose:'wave'})],
 porch:{did:'You bought what they had, paid twice, and came home with challah instead of bread.',tip:'Ulái, "maybe", turns a no into a conversation.',next:'School starts tomorrow, and nobody knows where it is.'}};
const street={id:'street',name:'Finding the school',light:'dawn',set:'stop',as:'parent',hook:'First day of school. You\'re already lost.',
 cast:{ruti:[92,440],me:[220,442],mid:[282,456],lil:[326,462],tiny:[366,466],x1:[180,464],x2:[142,468]},props:{plain:1},
 beats:[
 say('lil','s_where',{pose:'you'}),
 speak('ruti',null,[op('s_ask',1,[]),op('s_askShuk',0,[['ruti','s_shukR']])],{hint:'It\'s Ruti, from the bus. Ask her.',f:['bub','school']}),
 say('ruti','s_r',{f:['bub','arR']}),say('ruti','s_l',{f:['bub','arL']}),say('ruti','s_s',{f:['bub','arS'],hint:'Three small words will get you anywhere.'}),
 fx('bub',''),note('map','dawn',{cast:{},props:{}}),
 {t:'route',who:'ruti',ln:'s_r',at:[1,4,0],steps:'r',hint:'You\'re the arrow. Turn the way she says.'},
 {t:'route',who:'ruti',ln:'s_sl',at:[2,4,1],steps:'sl'},
 {t:'route',who:'ruti',ln:'s_lsr',at:[3,3,0],steps:'lsr',end:'school',ok:null},
 say('lil','s_hine',{}),
 note('stop','day',{cast:{sofia:[96,442],me:[268,442],lil:[336,458]},props:{plain:1}}),
 speak('sofia','s_askShuk',[op('s_l',1,[]),op('s_r',0,[['lil','s_noR']])],{pose:'you',f:['bub','arL'],hint:'Now someone is asking you.'}),
 speak('sofia','s_then',[op('s_s',1,[['sofia','toda']]),op('s_l',0,[['lil','s_noL']])],{pose:'you',f:['bub','arS']})],
 porch:{did:'You asked the way, followed it, and then gave directions to somebody newer than you.',tip:'Az, "then", strings directions together. It also starts half the sentences in Hebrew.',next:'{mid}\'s classroom door is open.'}};
const morning={id:'morning',name:'Out the door',light:'dawn',set:'kitchen',as:'parent',hook:'One table, a lot of shoes, and school starts in half an hour.',
 cast:{big:[150,404],mid:[232,404],lil:[300,388],tiny:[66,424],spouse:[356,404]},props:{home:1,shoes:[330,456],bag:[176,458],stroller:{if:'baby',v:[256,464,.95]}},
 beats:[
 say('spouse','boker',{pose:'wave',hint:'At home your family still mixes in English. There will be less of it as you settle in.'}),
 doit('lil','m_shoes','shoes',{among:['shoes','bag'],ok:'toda',f:['gone','shoes']}),
 say('tiny','m_hungry',{shake:1,f:['bub','bread',112]}),
 speak('tiny',null,[op('m_bread',1,[['tiny','m_milk']],{f:['put','bread',112,350,.8]}),op('m_apple',1,[['tiny','m_milk']],{f:['put','apple',112,350,1]})],{open:1,hint:'Give him something. Either is fine.'}),
 doit('mid','m_bag','bag',{among:['bag'],ok:'toda',f:['gone','bag']}),
 {t:'count',who:'big',ln:'m_three',n:3,item:'apple',ok:'toda'},
 speak('big','m_ready',[op('m_go',1,[]),op('m_wait',1,[['spouse','a_sleep']],{if:'baby'}),op('m_wait2',1,[['spouse','m_wait2R']],{if:'nobaby'})],{open:1,pose:'you',hint:'The bus won\'t wait forever.',hurry:{s:16,who:'tiny',ln:'a_yalla'}}),
 say('spouse','m_fast',{pose:'you'})],
 porch:{did:'Shoes, breakfast, bags, lunch. Everyone got out the door, half in English and half in Hebrew.',tip:'Yálla came into Hebrew from Arabic, and no family leaves the house without it.',next:'Now, where is the school?'}};
const evening={id:'evening',name:'Dinner and bed',light:'night',set:'kitchen',as:'spouse',hook:'Everyone\'s tired. Nobody will admit it.',
 cast:{parent:[180,404],mid:[258,404],lil:[326,388],tiny:[66,424]},props:{home:1},
 beats:[
 say('parent','e_food',{f:['put','bread',150,352,.9]}),
 say('tiny','tastyA',{f:['bub','yum',112]}),
 say('tiny','e_more',{f:['bub','bread',112]}),
 speak('tiny',null,[op('e_little',1,[['tiny','toda']]),op('k_tmrw',1,[['tiny','k_uf']])],{open:1,hint:'{tiny.He}\'s had two helpings.'}),
 say('mid','e_tired',{f:['bub','zzz'],shake:1}),
 speak('mid',null,[op('e_bed',1,[['mid','k_uf']]),op('bokerA',0,[['mid','bokerQ2']])],{hint:'It\'s late.'}),
 fx('put','ball',66,456,.8),
 doit('lil','e_ball','ball',{ok:'toda',f:['gone','ball']}),
 note('kitchen','night',{cast:{parent:[172,404],lil:[290,388]},props:{home:1}}),
 speak('lil','e_story',[op('k_one',1,[['lil','yofi']]),op('k_tmrw',1,[['lil','k_uf']])],{open:1,pose:'you'}),
 say('parent','layla',{}),
 speak('lil','layla',[op('layla',1,[]),op('boker',0,[['lil','no'],['lil','layla']])],{still:1})],
 porch:{did:'You fed them, settled the arguments and got everyone to bed.',tip:'La- on the front of a place means "to the": lamitá, to bed. Lashúk, to the market.',next:'Tomorrow night the grown-ups have class.'}};
L.bokerQ2=['בּוֹקֶר/boker? לַיְלָה/layla!','Bóker? Láyla!','Morning? It\'s night!'];L.a_yalla=['יַאלְלָה/yalla!','Yálla!','Let\'s go!'];
const school={id:'school',name:'{mid}\'s first day',light:'day',set:'klass',as:'mid',hook:'A new class, and everybody is looking at you.',
 cast:{orit:[120,404],parent:[244,440],mate:[334,456]},props:{},
 beats:[
 say('orit','c_orit',{pose:'wave'}),
 speak('orit','c_name',[op('c_mid',1,[['orit','yofi']]),op('c_mid2',1,[['orit','yofi']]),op('c_isLimon',0,[['orit','c_limonR']])],{pose:'you',hint:'You\'re {mid}.'}),
 speak('orit','c_old',[op('c_age',1,[['orit','yofi']]),op('c_twenty',0,[['orit','c_twentyR']])],{pose:'you',f:['bub','age']}),
 say('parent','c_atOne',{f:['bub','clock1'],pose:'you'}),
 fx('exit','parent'),
 fx('put','notebook',110,366,1),fx('put','pencil',200,366,1),fx('put','book',272,366,1),
 say('orit',{thisIs:'notebook'},{pose:'notebook',look:'notebook'}),say('orit',{thisIs:'pencil'},{pose:'pencil',look:'pencil'}),
 say('mate','c_noPen',{shake:1}),doit('mate',{please:'pencil'},'pencil',{ok:'toda',f:['gone','pencil']}),doit('orit',{please:'notebook'},'notebook',{ok:'toda'}),
 {t:'ask',n:1,who:'mate',hint:'{mate} sits next to you. Ask {mate.him} about something on the table.'},
 speak('mate','c_okQ',[op('c_yesOk',1,[['mate','yofi']]),op('c_dont',1,[['mate','c_metoo']])],{open:1,pose:'you',hint:'You can say how it really is.'}),
 speak('orit','c_when',[op('c_one',1,[['orit','yofi']]),op('c_three',0,[['orit','c_threeR']])],{pose:'you',hint:'You heard it this morning.'}),
 say('mate','c_come',{pose:'you'})],
 porch:{did:'You said your name and your age, remembered what time you\'d be picked up, and somebody saved you a seat.',tip:'Kor\'ím li means "they call me". Hebrew names you through other people.',next:'Now there\'s dinner, and then there\'s bedtime.'}};
const ulpan={id:'ulpan',name:'Ulpan, first check-in',light:'dusk',set:'klass',as:'parent',card:1,hook:'Hebrew class for new arrivals. Avi wants to see what the week taught you.',
 cast:{avi:[116,404],spouse:[376,440],sofia:[318,436]},props:{ulpan:1},
 beats:[
 say('avi','l_avi',{pose:'wave'}),say('sofia','l_sofia',{pose:'wave'}),
 speak('avi','c_name',[op('l_name',1,[['avi','yofi']]),op('c_isLimon',0,[['avi','c_limonR']])],{pose:'you',test:1,hint:'Ten things from your first week. Eight on your own earns the stamp.'}),
 speak('avi','l_from',[op('l_usa',1,[['avi','yofi']]),op('l_shuk',0,[['avi','l_shukR']])],{pose:'you',test:1}),
 speak('avi','l_kids',[op('l_kidsA',1,[['avi','l_bravo']]),op('l_eight',0,[['avi','l_eightR']])],{pose:'you',test:1}),
 fx('put','n4',84,366,.9),fx('put','n9',142,366,.9),fx('put','n6',200,366,.9),fx('put','n7',258,366,.9),
 doit('avi',{please:'n9'},'n9',{ok:'yofi',test:1}),doit('avi',{please:'n6'},'n6',{ok:'yofi',test:1}),
 fx('gone','n4'),fx('gone','n9'),fx('gone','n6'),fx('gone','n7'),
 {t:'pay',who:'sofia',ln:'l_seven',sum:7,ok:'toda',test:1,hint:'Sofia plays the shopkeeper.'},
 speak('sofia','u_which',[op('u_seven',1,[['sofia','toda']]),op('l_four',0,[['avi','l_fourR']])],{pose:'you',test:1}),
 speak('avi','k_what',[op('l_note',1,[['avi','tov1']]),op('l_pen',0,[['avi','l_penR']])],{pose:'you',f:['bub','note'],test:1}),
 note('map','dusk',{cast:{},props:{}}),{t:'route',who:'avi',ln:'s_rs',at:[0,3,0],steps:'rs',test:1},
 note('klass','dusk',{props:{ulpan:1}}),
 speak('sofia','l_dont',[op('l_kind',1,[['sofia','toda']]),op('k_twenty',0,[['sofia','l_maQ']])],{pose:'you',test:1,hint:'She looks lost.'}),
 speak('avi','l_heb',[op('l_soso',1,[['avi','yofi']]),op('k_ok',1,[['avi','yofi']])],{open:1,pose:'you'}),
 say('avi','l_bravo',{pose:'wave'})],
 porch:{did:'You sat in a classroom, took a test entirely in Hebrew, and talked somebody else through it.',tip:'Kol hakavód is what people say when you\'ve done something well. You\'ll hear it a lot this year.',next:'The first week is over. The rest of the city is still out there.',later:'The stamp comes at eight on your own. Avi runs the check-in as often as you like.'}};
/* side quests: after is the scene that opens each one */
const shark={id:'shark',name:'{tiny} dreams of being a shark',light:'night',set:'sea',as:'tiny',side:1,after:'street',hook:'It\'s dark down here. A small fish knows the way home.',cast:{},props:{shark:[190,330,1],fish:[300,250,1.1]},
 beats:[say('fish','d_fish',{look:'fish'}),say('fish','d_you',{look:'shark'}),
 speak('fish','d_whoQ',[op('d_iam',1,[['fish','yofi']]),op('d_iamfish',0,[['fish','d_no']])],{}),
 {t:'dash',who:'fish',cmds:['s_r','s_l','s_s','s_r','s_l'],s:6,e:5,hint:'You can\'t see. Swim where he tells you.'},
 say('fish','d_stop',{f:['bub','arX'],hint:'One more word before the fast part.'}),fx('bub',''),
 {t:'dash',who:'fish',cmds:['s_s','d_stop','s_l','s_r','d_stop','s_s','s_r','s_l','d_stop','s_s'],s:4.500,e:2.600,hint:'Faster now. Missing one is fine.'},
 say('fish','d_home',{look:'fish'}),
 note('kitchen','dawn',{cast:{parent:[172,404],me:[284,382]},props:{home:1}}),
 speak('parent','d_wake',[op('boker',1,[]),op('d_iam',1,[])],{open:1,pose:'you'})],
 porch:{did:'You steered a shark home in the dark, by ear.',tip:'Atsór means "stop". The stop sign itself has no word on it here, only a raised hand.',next:''}};
const park={id:'park',name:'Soccer in the park',light:'golden',set:'park',as:'lil',side:1,after:'street',hook:'Noam has a ball, and the grass is empty.',
 cast:{noam:[96,430],me:[196,446],tiny:[270,456]},props:{ball:[150,448,.9]},
 beats:[
 say('noam','p_ball',{pose:'ball',look:'ball'}),
 speak('noam','p_play',[op('m_go',1,[['noam','yofi']]),op('p_water',1,[['tiny','p_here'],['noam','a_yalla']])],{open:1,pose:'you'}),
 {t:'dash',who:'noam',mv:'ball',cmds:['s_r','s_l','s_s','s_l','s_r'],s:5.500,e:4.200,hint:'He\'s calling where to kick. Listen and go.'},
 say('noam','p_gol',{f:['move','ball',300,300],shake:1}),
 speak('noam','p_again',[op('m_go',1,[]),op('p_tired',1,[['noam','a_yalla']])],{open:1,pose:'you'}),
 fx('move','ball',150,452),
 {t:'dash',who:'noam',mv:'ball',cmds:['s_s','s_r','d_stop','s_l','s_s','d_stop','s_r','s_l'],s:4,e:2.400,hint:'Quicker. When he says stop, stop the ball.'},
 say('tiny','p_gol',{f:['move','ball',300,300]}),
 fx('enter','parent',356,430),
 say('parent','p_home',{pose:'wave'}),
 speak('noam','k_bye',[op('k_bye',1,[]),op('toda',1,[])],{open:1,pose:'wave'})],
 porch:{did:'You played a whole game in Hebrew without stopping to think about it.',tip:'Habáyta, "homeward", is what every parent in every park calls out at sunset.',next:''}};
const babyq={id:'baby',if:'baby',name:'What {baby} heard',light:'day',set:'kitchen',as:'baby',side:1,after:'coffee',ear:1,hook:'{baby.He} can\'t read, and {baby.he} can\'t talk. {baby.He} can listen, and grab.',cast:{savta:[205,402]},props:{cat:[320,452,.9]},
 beats:[say('savta','shalom',{pose:'wave',hint:'No words on the screen this time. Babies only get the sound.'}),
 say('savta',{thisIs:'cat'},{pose:'cat',look:'cat'}),say('savta',{thisIs:'flower'},{pose:'flower',look:'flower'}),say('savta',{thisIs:'window'},{pose:'window',look:'window'}),
 doit('savta',{where:'flower'},'flower',{ok:'yofi',hint:'Grab it.'}),doit('savta',{where:'cat'},'cat',{ok:'yofi'}),doit('savta',{where:'window'},'window',{ok:'yofi'}),
 say('savta',{thisIs:'chair'},{pose:'chair',look:'chair'}),doit('savta',{where:'cat'},'cat',{ok:'yofi'}),doit('savta',{where:'chair'},'chair',{ok:'yofi'}),doit('savta',{where:'flower'},'flower',{ok:'yofi'}),
 say('savta','layla',{pose:'wave'})],
 porch:{did:'No reading, no answering. You followed Savta by sound, the way everyone\'s first language starts.',tip:'',next:''}};
P.SC=[landing,...P.SC,bus,market,morning,street,school,evening,ulpan];P.SIDE=[babyq,park,shark];
P.CH=[{n:'Start here',ids:['landing']},{n:'1. The courtyard',ids:['gate','shop','coffee','limon','friday']},{n:'2. Out the gate',ids:['bus','market','morning','street','school','evening','ulpan']}];
/* where each new speaker stands when the day is played back */
P.STAND={big:['kitchen',205,402],spouse:['kitchen',205,402],tiny:['kitchen',205,402],lil:['kitchen',205,402],clerk:['airport',112,404],driver:['taxi',112,470],ruti:['stop',120,440],moti:['market',238,404],orit:['klass',120,404],avi:['klass',116,404],sofia:['stop',120,442]};
Object.assign(P.BACK,{landing:[['clerk','shalom','shalom','shalom'],['driver','a_where','a_jer','jeru']],bus:[['driver','u_howmany','u_go','go'],['sofia','u_which','u_seven','seven']],market:[['moti','k_what','k_tomP','toms'],['moti','k_else','k_all','allgone'],['moti','k_bye','k_bye','wave']],
 street:[['sofia','s_askShuk','s_l','arL'],['sofia','s_then','s_s','arS']],school:[['orit','c_name','c_mid','mid'],['orit','c_old','c_age','age'],['orit','c_when','c_one','clock1']],morning:[['big','m_ready','m_go','school'],['spouse','boker','boker','sunny']],evening:[['lil','layla','layla','zzz'],['tiny','e_more','e_little','bread']],ulpan:[['avi','l_from','l_usa','usa'],['avi','l_kids','l_kidsA','kids'],['avi','l_heb','k_ok','sunny']]});
P.city='Jerusalem';
}
