/* Chapter five: trips. Real places, then a dream of someone who once lived there. Same formats as city.he.js.
   Facts used: the tunnel inscription (two teams, three cubits left, a man's voice calling to his fellow, 1,200 cubits of water), found in 1880;
   Masada's storerooms, cisterns, eight Roman camps and names written on broken pottery; the notes in the Western Wall, collected twice a year and buried;
   Tzfat in the 1500s, going out to the fields to welcome Shabbat. All dialogue is invented. The dream at Masada stops well before the end of the siege. */
{
const P=window.PACK,{W,O,L}=P,g=(m,f)=>({m,f}),by=(b,m,f)=>({m,f,by:b});
Object.assign(W,{
kotel:['כּוֹתֶל','כותל','kótel','the Western Wall'],even:['אֶבֶן','אבן','éven','stone'],petek:['פֶּתֶק','פתק','pétek','note','petek'],likhtov:['לִכְתּוֹב','לכתוב','likhtóv','to write'],bein:['בֵּין','בין','bein','between'],elef:['אֶלֶף','אלף','élef','a thousand (alpáyim: two thousand)'],sheket:['שֶׁקֶט','שקט','shéket','quiet'],
nikba:['נִקְבָּה','נקבה','nikbá','tunnel, the old word for Hezekiah\'s'],panas:['פָּנָס','פנס','panás','flashlight','panas'],tsad:['צַד','צד','tsad','side'],pitom:['פִּתְאוֹם','פתאום','pit\'óm','suddenly'],voice:['קוֹל','קול','kol','voice, sound'],or:['אוֹר','אור','or','light'],ratuv:['רָטוּב','רטוב','ratúv','wet'],garzen:['גַּרְזֶן','גרזן','garzén','axe, pick','pick'],ama:['אַמָּה','אמה','amá','cubit, about half a meter'],sheni:['שֵׁנִי','שני','shení','second, other'],ah:['אָח','אח','akh','brother (akhí: my brother, mate; akhotí: my sister)'],
rakevel:['רַכֶּבֶל','רכבל','rakével','cable car'],nahash:['נָחָשׁ','נחש','nakhásh','snake'],sagur:['סָגוּר','סגור','sagúr','closed'],mahsan:['מַחְסָן','מחסן','makhsán','storeroom'],tamar:['תָּמָר','תמר','tamár','date, the fruit','dates'],kad:['כַּד','כד','kad','jar','jar'],bor:['בּוֹר','בור','bor','pit, cistern'],heres:['חֶרֶס','חרס','khéres','pottery'],mahane:['מַחֲנֶה','מחנה','makhané','camp'],shem:['שֵׁם','שם','shem','name'],lahlom:['לַחֲלוֹם','לחלום','lakhalóm','to dream (khalámti: I dreamed)'],
shamayim:['שָׁמַיִם','שמיים','shamáyim','sky, heaven'],ner:['נֵר','נר','ner','candle','ner_blue'],knesset:['כְּנֶסֶת','כנסת','knéset','gathering (beit knéset: synagogue)'],shaa:['שָׁעָה','שעה','sha\'á','hour'],lavan:['לָבָן','לבן','laván','white'],sade:['שָׂדֶה','שדה','sadé','field'],kala:['כַּלָּה','כלה','kalá','bride'],lehistovev:['לְהִסְתּוֹבֵב','להסתובב','lehistovév','to turn around'],shemesh2:['שְׁקִיעָה','שקיעה','shki\'á','sunset']});
const o=(id,ze,n,the,sn,sthe,en,k)=>O[id]=[ze,n,the,sn,sthe,en,k];
o('petek','זֶה/ze','פֶּתֶק/petek','הַפֶּתֶק/petek','pétek','hapétek','note','ze');o('panas','זֶה/ze','פָּנָס/panas','הַפָּנָס/panas','panás','hapanás','flashlight','ze');o('pick','זֶה/ze','גַּרְזֶן/garzen','הַגַּרְזֶן/garzen','garzén','hagarzén','pick','ze');
o('shard','זֶה/ze','חֶרֶס/heres','הַחֶרֶס/heres','khéres','hakhéres','piece of pottery','ze');
o('dates','אֵלֶּה/ele','תְּמָרִים/tamar','הַתְּמָרִים/tamar','tmarím','hatmarím','dates','éle');o('jar','זֶה/ze','כַּד/kad','הַכַּד/kad','kad','hakád','jar','ze');
for(const [c,h,s,e,w] of[['red','אָדוֹם','adóm','red','adom'],['blue','כָּחוֹל','kakhól','blue','kahol'],['green','יָרוֹק','yarók','green','yarok']])o('ner_'+c,'זֶה/ze',`נֵר/ner ${h}/${w}`,`הַנֵּר/ner ${c=='red'?'הָ':'הַ'}${c=='red'?'אָדוֹם':c=='blue'?'כָּחוֹל':'יָּרוֹק'}/${w}`,'ner '+s,'hanér ha'+(c=='red'?'\'':'')+s,e+' candle','ze');
Object.assign(L,{
/* the wall */
aa_hine:['הִנֵּה/hine הַכּוֹתֶל/kotel!','Hiné hakótel!','There\'s the Wall!'],aa_bag:['תִּיק/tik, בְּבַקָּשָׁה/bevakasha.','Tik, bevakashá.','Your bag, please.'],aa_side:by('spouse',['אֲנִי/ani שְׂמֹאלָה/smola. לְהִתְרָאוֹת/lehitraot!','Aní smóla. Lehitra\'ót!','I go left. See you!'],['אֲנִי/ani יָמִינָה/yamina. לְהִתְרָאוֹת/lehitraot!','Aní yamína. Lehitra\'ót!','I go right. See you!']),aa_we:['וַאֲנַחְנוּ/anahnu?','Va\'anákhnu?','And us?'],
aa_write:by('mine',['אֲנִי/ani רוֹצֶה/rotse לִכְתּוֹב/likhtov פֶּתֶק/petek.','Aní rotsé likhtóv pétek.','I want to write a note.'],['אֲנִי/ani רוֹצָה/rotse לִכְתּוֹב/likhtov פֶּתֶק/petek.','Aní rotsá likhtóv pétek.','I want to write a note.']),aa_what:['מָה/ma לִכְתּוֹב/likhtov?','Ma likhtóv?','What should I write?'],aa_thanks:['אוּלַי/ulai ״תּוֹדָה״/toda?','Ulái "todá"?','Maybe "thank you"?'],aa_peace:['אוּלַי/ulai ״שָׁלוֹם״/shalom?','Ulái "shalóm"?','Maybe "peace"?'],aa_where:['אֵיפֹה/efo לָשִׂים/- אֶת/- הַפֶּתֶק/petek?','Éifo lasím et hapétek?','Where do I put the note?'],aa_between:['בֵּין/bein הָאֲבָנִים/even.','Bein ha\'avaním.','Between the stones.'],aa_noTable:['אֵין/ein פֹּה/po שׁוּלְחָן/shulhan!','Ein po shulkhán!','There\'s no table here!'],
aa_big:['הָאֲבָנִים/even גְּדוֹלוֹת/gadol מְאוֹד/meod!','Ha\'avaním gdolót me\'ód!','The stones are huge!'],aa_old:['כַּמָּה/kama שָׁנִים/shana הֵן/hem פֹּה/po?','Káma shaním hen po?','How many years have they been here?'],aa_2000:['אַלְפַּיִים/elef שָׁנָה/shana.','Alpáyim shaná.','Two thousand years.'],aa_20:['עֶשְׂרִים/esrim שָׁנָה/shana.','Esrím shaná.','Twenty years.'],aa_20R:['עֶשְׂרִים/esrim? לֹא/lo! עוֹד/od הַרְבֵּה/harbe!','Esrím? Lo! Od harbé!','Twenty? No! A lot more!'],aa_quiet:['שֶׁקֶט/sheket פֹּה/po.','Shéket po.','It\'s quiet here.'],aa_did:['מָה/ma הָיָה/haya בַּפֶּתֶק/petek?','Ma hayá bapétek?','What was in the note?'],aa_secret:['זֶה/ze סוֹד/sod.','Ze sod.','It\'s a secret.'],
/* the tunnel */
bb_this:['זֹאת/ze הַנִּקְבָּה/nikba שֶׁל/shel הַמֶּלֶךְ/melekh חִזְקִיָּהוּ/-.','Zot hanikbá shel hamélekh Khizkiyáhu.','This is King Hezekiah\'s tunnel.'],bb_water:['יֵשׁ/yesh פֹּה/po מַיִם/mayim, וְאֵין/ein אוֹר/or.','Yesh po máyim, ve\'éin or.','There\'s water here, and no light.'],bb_ready:['מוּכָנִים/muhan?','Mukhaním?','Ready, everyone?'],bb_duck:['רֹאשׁ/rosh לְמַטָּה/lemata!','Rosh lemáta!','Head down!'],bb_scared:by('lil',['אֲנִי/ani מְפַחֵד/mefahed.','Aní mefakhéd.','I\'m scared.'],['אֲנִי/ani מְפַחֶדֶת/mefahed.','Aní mefakhédet.','I\'m scared.']),bb_here:['אֲנִי/ani פֹּה/po. בְּיַחַד/beyahad.','Aní po. Beyákhad.','I\'m here. Together.'],bb_light:['הִנֵּה/hine אוֹר/or!','Hiné or!','Here, some light!'],
bb_two:['הֵם/hem עָבְדוּ/avoda מִשְּׁנֵי/shtayim צְדָדִים/tsad.','Hem avdú mishnéi tsdadím.','They worked from two sides.'],bb_heard:['וּפִתְאוֹם/pitom הֵם/hem שָׁמְעוּ/shomea קוֹל/voice!','Ufit\'óm hem sham\'ú kol!','And suddenly they heard a voice!'],bb_whatQ:['מָה/ma הֵם/hem שָׁמְעוּ/shomea?','Ma hem sham\'ú?','What did they hear?'],bb_voice:['קוֹל/voice!','Kol!','A voice!'],bb_cat:['חָתוּל/hatul!','Khatúl!','A cat!'],bb_catR:['בַּמַּיִם/mayim? לֹא/lo!','Bamáyim? Lo!','In the water? No!'],bb_out:['אוֹר/or! אֲנַחְנוּ/anahnu בַּצַּד/tsad הַשֵּׁנִי/sheni!','Or! Anákhnu batsád hashení!','Light! We\'re on the other side!'],bb_wet:['הַכּוֹל/kol רָטוּב/ratuv?','Hakól ratúv?','Is everything wet?'],bb_wetA:['רַק/rak הַנַּעֲלַיִים/naalayim.','Rak hana\'aláyim.','Only the shoes.'],bb_wetB:['הַכּוֹל/kol, הַכּוֹל/kol!','Hakól, hakól!','Everything, everything!'],
/* the digger */
cc_who:g(['אַתָּה/ata! גַּרְזֶן/garzen, מַהֵר/maher!','Atá! Garzén, mahér!','You! The pick, quick!'],['אַתְּ/ata! גַּרְזֶן/garzen, מַהֵר/maher!','At! Garzén, mahér!','You! The pick, quick!']),cc_king:['הַמֶּלֶךְ/melekh צָרִיךְ/tsarikh מַיִם/mayim בָּעִיר/-.','Hamélekh tsaríkh máyim ba\'ír.','The king needs water inside the city.'],cc_hear:['שֶׁקֶט/sheket! שׁוֹמְעִים/shomea קוֹל/voice!','Shéket! Shom\'ím kol!','Quiet! You can hear a voice!'],cc_hello:['שָׁלוֹם/shalom! מִי/mi שָׁם/sham?','Shalóm! Mi sham?','Hello! Who\'s there?'],cc_we:['אֲנַחְנוּ/anahnu פֹּה/po!','Anákhnu po!','We\'re here!'],cc_sleep:['לַיְלָה/layla טוֹב/tov!','Láyla tov!','Good night!'],cc_sleepR:['לַיְלָה/layla? לֹא/lo, עֲבוֹדָה/avoda!','Láyla? Lo, avodá!','Night? No, work!'],
cc_3:['עוֹד/od שָׁלוֹשׁ/shalosh אַמּוֹת/ama!','Od shalósh amót!','Three more cubits!'],cc_howm:['עוֹד/od כַּמָּה/kama?','Od káma?','How much more?'],cc_3A:['שָׁלוֹשׁ/shalosh אַמּוֹת/ama.','Shalósh amót.','Three cubits.'],cc_20A:['עֶשְׂרִים/esrim אַמּוֹת/ama.','Esrím amót.','Twenty cubits.'],cc_20R:['עֶשְׂרִים/esrim? לֹא/lo! הַקּוֹל/voice פֹּה/po!','Esrím? Lo! Hakól po!','Twenty? No! The voice is right here!'],cc_you:['מִי/mi זֶה/ze?','Mi ze?','Who is it?'],cc_other:['אֲנִי/ani מֵהַצַּד/tsad הַשֵּׁנִי/sheni!','Aní mehatsád hashení!','I\'m from the other side!'],cc_bro:g(['אָחִי/ah!','Akhí!','My brother!'],['אֲחוֹתִי/ah!','Akhotí!','My sister!']),cc_flow:['הַמַּיִם/mayim בָּאִים/ba!','Hamáyim ba\'ím!','The water\'s coming!'],
/* Masada */
dd_how:['רַכֶּבֶל/rakevel אוֹ/o בָּרֶגֶל/regel?','Rakével o barégel?','Cable car, or on foot?'],dd_cable:['רַכֶּבֶל/rakevel, בְּבַקָּשָׁה/bevakasha!','Rakével, bevakashá!','Cable car, please!'],dd_foot:['בָּרֶגֶל/regel!','Barégel!','On foot!'],dd_closed:['הָרַכֶּבֶל/rakevel סָגוּר/sagur. בָּרֶגֶל/regel!','Harakével sagúr. Barégel!','The cable car\'s closed. On foot!'],dd_snake:['זֶה/ze שְׁבִיל/shvil הַנָּחָשׁ/nahash.','Ze shvil hanakhásh.','This is the Snake Path.'],dd_snakeQ:['יֵשׁ/yesh פֹּה/po נָחָשׁ/nahash?','Yesh po nakhásh?','Is there a snake here?'],dd_noSnake:['לֹא/lo, זֶה/ze רַק/rak שֵׁם/shem.','Lo, ze rak shem.','No, it\'s only a name.'],dd_yesSnake:['כֵּן/ken, נָחָשׁ/nahash גָּדוֹל/gadol!','Ken, nakhásh gadól!','Yes, a big snake!'],dd_yesR:by('tiny',['לֹא/lo רוֹצֶה/rotse!','Lo rotsé!','I don\'t want to!'],['לֹא/lo רוֹצָה/rotse!','Lo rotsá!','I don\'t want to!']),
dd_store:['פֹּה/po הָיוּ/haya מַחְסָנִים/mahsan.','Po hayú makhsaním.','There were storerooms here.'],dd_bor:['זֶה/ze בּוֹר/bor מַיִם/mayim גָּדוֹל/gadol.','Ze bor máyim gadól.','This is a big water cistern.'],dd_echo:['שָׁלוֹם/shalom… לוֹם/-… לוֹם/-…','Shalóm... lom... lom...','Hello... lo... lo...'],dd_echo2:['בּוֹקֶר/boker טוֹב/tov… טוֹב/tov… טוֹב/tov…','Bóker tov... tov... tov...','Good morning... morning... morning...'],dd_camp:['שָׁם/sham, לְמַטָּה/lemata: מַחֲנֶה/mahane רוֹמָאִי/-.','Sham, lemáta: makhané Romá\'i.','There, below: a Roman camp.'],dd_8:['הָיוּ/haya פֹּה/po שְׁמוֹנָה/shmone מַחֲנוֹת/mahane.','Hayú po shmoná makhanót.','There were eight camps here.'],dd_afraid:['הָאֲנָשִׁים/- פֹּה/po פָּחֲדוּ/mefahed?','Ha\'anashím po pakhadú?','Were the people here afraid?'],dd_yesTog:['כֵּן/ken, אֲבָל/aval הֵם/hem הָיוּ/haya בְּיַחַד/beyahad.','Ken, avál hem hayú beyákhad.','Yes, but they were together.'],dd_dunno:by('spouse',['אֲנִי/ani לֹא/lo יוֹדֵעַ/yodea.','Aní lo yodé\'a.','I don\'t know.'],['אֲנִי/ani לֹא/lo יוֹדַעַת/yodea.','Aní lo yodá\'at.','I don\'t know.']),
/* the siege */
ee_night:['עֶרֶב/erev טוֹב/tov. קַר/kar הַלַּיְלָה/layla.','Érev tov. Kar haláyla.','Good evening. It\'s cold tonight.'],ee_jar:['הַכַּד/kad, בְּבַקָּשָׁה/bevakasha. לְאַט/leat! זֶה/ze הַמַּיִם/mayim שֶׁל/shel כּוּלָּם/-.','Hakád, bevakashá. Le\'át! Ze hamáyim shel kulám.','The jar, please. Slowly! It\'s everybody\'s water.'],ee_4:['אַרְבָּעָה/arba תְּמָרִים/tamar לַיְלָדִים/yeladim.','Arba\'á tmarím layeladím.','Four dates for the children.'],ee_look:['מָה/ma יֵשׁ/yesh שָׁם/sham, לְמַטָּה/lemata?','Ma yesh sham, lemáta?','What\'s down there?'],ee_fire:['אֵשׁ/esh. הַרְבֵּה/harbe אֵשׁ/esh.','Esh. Harbé esh.','Fires. Lots of fires.'],ee_sea:['אֵין/ein כְּלוּם/-.','Ein klum.','Nothing.'],ee_seaR:['כְּלוּם/-? וְהָאֵשׁ/esh?','Klum? Veha\'ésh?','Nothing? And the fires?'],ee_rom:['זֶה/ze הַמַּחֲנֶה/mahane שֶׁל/shel הָרוֹמָאִים/-.','Ze hamakhané shel haRoma\'ím.','That\'s the Romans\' camp.'],ee_quiet:['שֶׁקֶט/sheket!','Shéket!','Quiet!'],
ee_write:g(['לִכְתּוֹב/likhtov פֹּה/po אֶת/- הַשֵּׁם/shem שֶׁלְּךָ/shel.','Likhtóv po et hashém shelkhá.','Write your name here.'],['לִכְתּוֹב/likhtov פֹּה/po אֶת/- הַשֵּׁם/shem שֶׁלָּךְ/shel.','Likhtóv po et hashém shelákh.','Write your name here.']),ee_name:g(['מָה/ma הַשֵּׁם/shem שֶׁלְּךָ/shel?','Ma hashém shelkhá?','What\'s your name?'],['מָה/ma הַשֵּׁם/shem שֶׁלָּךְ/shel?','Ma hashém shelákh?','What\'s your name?']),ee_nice:['שֵׁם/shem יָפֶה/yafe.','Shem yafé.','A nice name.'],ee_dream:g(['מָה/ma חָלַמְתָּ/lahlom?','Ma khalámta?','What did you dream?'],['מָה/ma חָלַמְתְּ/lahlom?','Ma khalámt?','What did you dream?']),ee_d1:['מַיִם/mayim, תְּמָרִים/tamar וְאֵשׁ/esh.','Máyim, tmarím ve\'ésh.','Water, dates and fires.'],ee_d2:['הָיוּ/haya שָׁם/sham יְלָדִים/yeladim.','Hayú sham yeladím.','There were children there.'],
/* Tzfat */
ff_blue:['פֹּה/po הַכּוֹל/kol כָּחוֹל/kahol!','Po hakól kakhól!','Everything here is blue!'],ff_why:['לָמָּה/lama כָּחוֹל/kahol?','Láma kakhól?','Why blue?'],ff_sky:['כִּי/ki הַשָּׁמַיִם/shamayim כְּחוּלִּים/kahol.','Ki hashamáyim k\'khulím.','Because the sky is blue.'],ff_buy:['נֵר/ner לְשַׁבָּת/shabat?','Ner leshabát?','A candle for Shabbat?'],ff_blueP:['נֵר/ner כָּחוֹל/kahol, בְּבַקָּשָׁה/bevakasha.','Ner kakhól, bevakashá.','A blue candle, please.'],ff_redP:['נֵר/ner אָדוֹם/adom, בְּבַקָּשָׁה/bevakasha.','Ner adóm, bevakashá.','A red candle, please.'],
ff_lost:by('spouse',['אֵיפֹה/efo אֲנַחְנוּ/anahnu? אֲנִי/ani לֹא/lo יוֹדֵעַ/yodea.','Éifo anákhnu? Aní lo yodé\'a.','Where are we? I don\'t know.'],['אֵיפֹה/efo אֲנַחְנוּ/anahnu? אֲנִי/ani לֹא/lo יוֹדַעַת/yodea.','Éifo anákhnu? Aní lo yodá\'at.','Where are we? I don\'t know.']),ff_ask:['סְלִיחָה/slikha, אֵיפֹה/efo בֵּית/bayit הַכְּנֶסֶת/knesset?','Slikhá, éifo beit haknéset?','Excuse me, where\'s the synagogue?'],ff_when:['מָתַי/matai שַׁבָּת/shabat?','Matái Shabát?','When does Shabbat start?'],ff_here:['הִנֵּה/hine בֵּית/bayit הַכְּנֶסֶת/knesset.','Hiné beit haknéset.','Here\'s the synagogue.'],ff_hourA:['עוֹד/od שָׁעָה/shaa.','Od sha\'á.','In an hour.'],ff_tmrwR:['מָחָר/mahar? הַיּוֹם/hayom יוֹם/yom שִׁישִׁי/shishi!','Makhár? Hayóm yom shishí!','Tomorrow? Today\'s Friday!'],
/* the fields */
hh_come:g(['בּוֹא/bo, בּוֹא/bo! לַשָּׂדֶה/sade!','Bo, bo! Lasadé!','Come, come! To the field!'],['בּוֹאִי/bo, בּוֹאִי/bo! לַשָּׂדֶה/sade!','Bó\'i, bó\'i! Lasadé!','Come, come! To the field!']),hh_white:['הַכּוֹל/kol לָבָן/lavan!','Hakól laván!','Everything\'s white!'],hh_who:['מִי/mi בָּאָה/ba?','Mi ba\'á?','Who\'s coming?'],hh_shab:['הַשַּׁבָּת/shabat!','HaShabát!','Shabbat!'],hh_milk:['הֶחָלָב/halav!','Hekhaláv!','The milk!'],hh_milkR:['הֶחָלָב/halav? לֹא/lo! הַשַּׁבָּת/shabat!','Hekhaláv? Lo! HaShabát!','The milk? No! Shabbat!'],hh_like:['כְּמוֹ/kmo כַּלָּה/kala.','Kmo kalá.','Like a bride.'],hh_sun:['הִנֵּה/hine הַשְּׁקִיעָה/shemesh2.','Hiné hashki\'á.','There\'s the sunset.'],hh_turn:['לְהִסְתּוֹבֵב/lehistovev!','Lehistovév!','Turn around!'],hh_c1:['לְהִסְתּוֹבֵב/lehistovev, שְׂמֹאלָה/smola, יָמִינָה/yamina!','Lehistovév, smóla, yamína!','Turn around, to the left, to the right!'],hh_kala:['בּוֹאִי/bo כַלָּה/kala!','Bó\'i khalá!','Come, bride!'],hh_wake:['שַׁבָּת/shabat שָׁלוֹם/shalom, {tiny}/-!','Shabát shalóm, {tiny}!','Shabbat shalom, {tiny}!']});
const V=(n,pitch,rate=1)=>({n,he:'',pitch,rate});
Object.assign(P.P,{bagman:V('The guard at the entrance',.8),guide:V('Naama, the guide',1.12),azar:V('The foreman',.72),far:V('A voice in the rock',.85),echo:V('The echo',.9,.85),shlomit:V('Shlomit',1.1,.95),watch:V('The lookout',.8),tsila:V('Tsila, a painter',1.05),white:V('A man in white',.82,.95)});
const say=(who,ln,x)=>({t:'say',who,ln,...x}),doit=(who,ln,tgt,x)=>({t:'do',who,ln,tgt,...x}),speak=(who,ln,opts,x)=>({t:'speak',who,ln,opts,...x}),fx=(...a)=>({t:'fx',a}),op=(ln,ok,re,x)=>({ln,ok,re:re||[],...x}),note=(set,light,x)=>({t:'note',set,light,...x});
const wall={id:'kotel',name:'At the Wall',light:'golden',set:'kotel',as:'parent',hook:'It\'s a twenty minute walk from home. Nobody in the family has said much since breakfast.',cast:{bagman:[84,440],spouse:[{if:'meM',v:322},{if:'meF',v:150},438],oth:[{if:'meM',v:364},{if:'meF',v:200},462],mine:[{if:'meM',v:214},{if:'meF',v:318},454],me:[{if:'meM',v:264},{if:'meF',v:366},444]},props:{far:1},
 beats:[
 say('mine','aa_hine',{pose:'you'}),
 fx('put','bag',150,456,1),fx('put','hat',36,456,.9),
 doit('bagman','aa_bag','bag',{among:['bag','hat'],ok:'toda',f:['gone','bag'],hint:'Everyone goes through here. He wants to look inside something.'}),
 note('kotel','golden',{cast:{spouse:[{if:'meM',v:310},{if:'meF',v:92},440],oth:[{if:'meM',v:362},{if:'meF',v:146},462],mine:[{if:'meM',v:92},{if:'meF',v:270},456],me:[{if:'meM',v:146},{if:'meF',v:330},444]},props:{far:1}}),
 say('spouse','aa_side',{pose:'wave',hint:'Men pray on the left and women on the right.'}),fx('exit','spouse'),fx('exit','oth'),
 speak('mine','aa_we',[op('s_l',1,[['mine','k_ok']],{if:'meM'}),op('s_r',0,[['mine','s_noR']],{if:'meM'}),op('s_r',1,[['mine','k_ok']],{if:'meF'}),op('s_l',0,[['mine','s_noL']],{if:'meF'})],{pose:'you'}),
 note('kotel','golden',{cast:{mine:[150,452],me:[262,444]}}),
 say('mine','aa_big',{shake:1}),
 speak('mine','aa_old',[op('aa_2000',1,[['mine','a_wow']]),op('aa_20',0,[['mine','aa_20R']])],{pose:'you',hint:'King Herod\'s builders cut these.'}),
 say('mine','aa_write',{}),
 fx('put','petek',60,456,1.100),fx('put','pencil',110,458,1),fx('put','water',330,456,1),
 doit('mine',{please:'pencil'},'pencil',{among:['petek','pencil','water'],ok:'toda',f:['gone','pencil']}),fx('gone','water'),
 speak('mine','aa_what',[op('aa_thanks',1,[['mine','yofi']]),op('aa_peace',1,[['mine','yofi']])],{open:1,pose:'you',hint:'There\'s no wrong answer.'}),
 speak('mine','aa_where',[op('aa_between',1,[],{f:['move','petek',196,276]}),op('onTable',0,[['mine','aa_noTable']])],{pose:'you',f:['bub','cracks']}),fx('bub',''),
 say('mine','aa_quiet',{hint:'Stay as long as you like.',stay:1}),
 note('kotel','dusk',{cast:{spouse:[130,440],mine:[220,454],me:[290,444]},props:{far:1}}),
 speak('spouse','aa_did',[op('aa_secret',1,[['spouse','k_ok']]),op('toda',1,[['spouse','yofi']])],{open:1,pose:'you'})],
 porch:{did:'You stood in front of two thousand years of stone and helped somebody small find a word.',tip:'The notes are never read. Twice a year they\'re gathered up and buried on the Mount of Olives, like worn-out holy books.',next:'Below the Old City there\'s a tunnel, and it\'s full of water.'}};
const tunnel={id:'tunnel',name:'The king\'s tunnel',light:'day',set:'tunnel',as:'big',hook:'It\'s dark, it\'s cold, and the water comes up to your knees.',cast:{guide:[80,436],parent:[188,440],lil:[252,456],me:[320,448]},props:{lit:1},
 beats:[
 say('guide','bb_this',{pose:'you'}),say('guide','bb_water',{f:['bub','drops']}),fx('bub',''),
 fx('put','panas',134,458,1.250),fx('put','hat',222,462,1),fx('put','book',288,462,1),
 doit('guide',{please:'panas'},'panas',{among:['panas','hat','book'],ok:'yofi',f:['held','panas'],hint:'You\'ll want this one yourself.'}),
 speak('guide','bb_ready',[op('m_go',1,[]),op('h_moment',1,[['guide','a_yalla']])],{open:1,pose:'wave'}),
 note('tunnel','day',{cast:{guide:[96,440],lil:[270,456],me:[190,448]}}),fx('held','panas'),
 {t:'dash',who:'guide',mv:'me',with:['me'],cmds:['s_s','s_r','bb_duck','s_s','s_l'],keys:{bb_duck:'d'},ks:['l','s','r','d'],s:5,e:3.800,hint:'She walks ahead with the light. Listen, and mind your head.'},
 speak('lil','bb_scared',[op('bb_here',1,[['lil','k_ok']]),op('bb_light',1,[['lil','toda']])],{open:1,sad:1,hint:'You\'re the older one.'}),
 say('guide','bb_two',{f:['bub','twoside']}),say('guide','bb_heard',{shake:1}),fx('bub',''),
 speak('guide','bb_whatQ',[op('bb_voice',1,[['guide','v_nakhon']]),op('bb_cat',0,[['guide','bb_catR']])],{pose:'you'}),
 {t:'dash',who:'guide',mv:'me',with:['me'],cmds:['s_l','bb_duck','s_s','s_r','bb_duck','s_s'],keys:{bb_duck:'d'},ks:['l','s','r','d'],s:4,e:2.600,hint:'Almost there.'},
 note('tunnel','day',{cast:{guide:[80,436],parent:[330,440],lil:[210,456],me:[268,448]},props:{lit:1,out:1}}),fx('held','panas'),
 say('guide','bb_out',{pose:'wave'}),
 speak('parent','bb_wet',[op('bb_wetA',1,[['parent','yofi']]),op('bb_wetB',1,[['parent','a_wow']])],{open:1,pose:'you'})],
 porch:{did:'You crossed under Jerusalem in the dark, and somebody smaller held your hand.',tip:'The diggers left an inscription in the wall, in Hebrew. It says that with three cubits to go, a man\'s voice was heard, calling to his fellow.',next:'That night you can still hear the water.'}};
const digger={id:'digger',name:'{big} dreams of digging',light:'night',set:'tunnel',as:'big',hook:'The same tunnel, but there\'s no way through yet. It\'s 2,700 years ago, and you have a pick.',cast:{azar:[90,440],me:[196,448]},props:{rock:1,lamp:1},
 beats:[
 fx('put','jar',40,458,.9),fx('put','bread',246,460,.9),fx('put','pick',146,460,1),
 doit('azar','cc_who','pick',{among:['jar','bread','pick'],ok:'yofi',f:['held','pick'],hint:'He means you.'}),
 say('azar','cc_king',{f:['bub','drops'],easy:'cc_flowE'}),fx('bub',''),
 fx('put','crack',318,338,.6),
 say('azar','cc_hear',{shake:1}),say('far','cc_hello',{hint:'It\'s coming through the rock.'}),
 speak('azar',null,[op('cc_we',1,[['far','do_yay']]),op('cc_sleep',0,[['azar','cc_sleepR']])],{hint:'Answer. Loudly.'}),
 say('far','cc_3',{}),
 speak('azar','cc_howm',[op('cc_3A',1,[['azar','a_yalla']]),op('cc_20A',0,[['azar','cc_20R']])],{pose:'you',hint:'What did the voice just say?'}),
 {t:'dash',who:'far',mv:'me',with:['me'],grow:'crack',cmds:['s_r','s_s','s_l','s_s','d_stop','s_s'],s:4.500,e:3,hint:'Dig where the voice tells you.'},
 {t:'dash',who:'far',mv:'me',with:['me'],grow:'crack',cmds:['s_s','s_l','s_s','s_r','d_stop','s_s','s_s'],s:3.200,e:2.200,hint:'It\'s close now.'},
 fx('gone','crack'),fx('prop','hole',1),
 speak('far','cc_you',[op('cc_other',1,[['far','cc_bro']]),op('q_milk',0,[['far','what']])],{hint:'You can see a lamp, and half a face.'}),
 fx('gone','jar'),fx('gone','bread'),say('azar','cc_flow',{shake:1,f:['prop','flow',1]}),
 say('azar','l_bravo',{pose:'wave'})],
 porch:{did:'Two teams dug toward each other in the dark and found each other by voice.',tip:'That part is true. The inscription tells it, and it was found in 1880. Many of its words are still in use, and "garzén" is one of them.',next:'Next Sunday, the desert.'}};
const masada={id:'masada',name:'Masada',light:'dawn',set:'masada',as:'spouse',hook:'Five in the morning, and already warm. The mountain is flat on top, and the way up isn\'t.',cast:{guide:[74,438],parent:[186,436],mid:[256,452],tiny:[306,462],me:[366,442]},props:{below:1},
 beats:[
 speak('parent','dd_how',[op('dd_foot',1,[['parent','x_oy']]),op('dd_cable',1,[['guide','dd_closed']])],{open:1,pose:'you'}),
 fx('put','water',128,456,1.150),fx('put','wine',226,458,.95),
 doit('guide','k_mayimP','water',{among:['water','wine'],ok:'yofi',f:['gone','water'],hint:'Nobody goes up without it.'}),fx('gone','wine'),
 say('guide','dd_snake',{pose:'you'}),
 speak('tiny','dd_snakeQ',[op('dd_noSnake',1,[['tiny','k_ok']]),op('dd_yesSnake',0,[['tiny','dd_yesR']])],{sad:1}),
 {t:'dash',who:'guide',mv:'me',with:['me'],cmds:['s_l','s_r','s_s','s_l','d_stop','s_r'],s:4.500,e:3.200,hint:'The path winds. Stop when she says, and drink.'},
 note('masada','day',{cast:{guide:[66,438],parent:[190,436],mid:[250,452],tiny:[302,462],me:[362,442]}}),
 say('guide','dd_store',{pose:'you'}),
 fx('put','jar',140,456,1.200),fx('put','dates',198,458,1.100),
 say('guide',{thisIs:'jar'},{pose:'jar',look:'jar'}),say('guide',{thisIs:'dates'},{pose:'dates',look:'dates'}),doit('guide',{where:'dates'},'dates',{ok:'yofi'}),
 fx('gone','jar'),fx('gone','dates'),
 fx('put','cist',128,462,1.300),say('guide','dd_bor',{pose:'cist',look:'cist',f:['bub','borpic']}),fx('bub',''),
 speak('tiny',null,[op('shalom',1,[['echo','dd_echo']]),op('boker',1,[['echo','dd_echo2']])],{open:1,hint:'Call into the cistern, out loud. {tiny} is waiting to hear it.'}),fx('gone','cist'),
 say('guide','dd_camp',{pose:'you',f:['bub','campic']}),say('guide','dd_8',{}),fx('bub',''),
 speak('mid','dd_afraid',[op('dd_yesTog',1,[['mid','k_ok']]),op('dd_dunno',1,[['guide','dd_yesTog']])],{open:1,sad:1,hint:'It\'s a real question. Take your time.'})],
 porch:{did:'You climbed a mountain, called into a cistern, and got asked something hard.',tip:'A date seed found here was planted in 2005, after about two thousand years. It grew.',next:'{mid} falls asleep in the car before the first turn.'}};
L.k_mayimP=['מַיִם/mayim, בְּבַקָּשָׁה/bevakasha. הַרְבֵּה/harbe!','Máyim, bevakashá. Harbé!','Water, please. Lots!'];L.cc_flowE=['הַמֶּלֶךְ/melekh רוֹצֶה/rotse מַיִם/mayim.','Hamélekh rotsé máyim.','The king wants water.'];
const siege={id:'siege',name:'{mid} dreams of the mountain',light:'night',set:'masada',as:'mid',hook:'The same mountain, long ago. There are houses here, and people live in them. Below, there are lights.',cast:{shlomit:[92,438],me:[214,448]},props:{old:1},
 beats:[
 say('shlomit','ee_night',{pose:'wave'}),
 fx('put','jar',146,458,1.200),fx('put','dates',268,460,1),fx('put','bread',322,460,.9),
 doit('shlomit','ee_jar','jar',{among:['jar','dates','bread'],ok:'toda',f:['gone','jar'],hint:'Rain fills the cisterns once a year. You carry it like glass.'}),
 {t:'count',who:'shlomit',ln:'ee_4',n:4,max:7,item:'date',ok:'toda',hint:'Count them into her basket.'},
 note('masada','night',{cast:{watch:[96,438],me:[214,448]},props:{old:1,fires:1}}),
 speak('watch','ee_look',[op('ee_fire',1,[['watch','ee_rom']]),op('ee_sea',0,[['watch','ee_seaR']])],{pose:'you',f:['bub','campfire'],hint:'He\'s been up here a long time. His eyes are tired.'}),fx('bub',''),
 {t:'dash',who:'watch',mv:'me',with:['me'],cmds:['s_s','s_r','ee_quiet','s_s','s_l','ee_quiet','s_s'],keys:{ee_quiet:'x'},ks:['l','s','r','x'],s:4.500,e:3,hint:'Along the wall, without a sound. When he whispers "quiet", stop.'},
 note('masada','night',{cast:{shlomit:[92,438],me:[214,448]},props:{old:1,lamp:1}}),
 speak('shlomit','ee_name',[op('c_mid',1,[['shlomit','ee_nice']]),op('c_mid2',1,[['shlomit','ee_nice']])],{open:1,pose:'you'}),
 fx('put','shard',300,456,1.300),
 fx('put','bread',344,460,.9),doit('shlomit','ee_write','shard',{among:['shard','bread'],ok:'yofi',f:['swap','shard','shard2'],hint:'It\'s a piece of a broken jar. Paper is for kings.'}),
 speak('shlomit','cc_sleep',[op('cc_sleep',1,[])],{pose:'wave',still:1}),
 note('kitchen','dawn',{cast:{parent:[172,404],me:[284,396]},props:{home:1,plain:1}}),
 speak('parent','ee_dream',[op('ee_d1',1,[['parent','a_wow']]),op('ee_d2',1,[['parent','yofi']])],{open:1,pose:'you'})],
 porch:{did:'You carried water, counted dates, and wrote your name on a piece of a jar.',tip:'Names like that were really found at Masada, written in ink on broken pottery. How the siege ended is a sad story, told by one ancient writer. It isn\'t in this dream.',next:'Friday. Up north, everything is painted blue.'}};
const tzfat={id:'tzfat',name:'The blue town',light:'golden',set:'tzfat',as:'parent',hook:'Narrow streets, blue doors, and one hour until Shabbat.',cast:{tsila:[84,440],spouse:[262,438],mid:[318,454],me:[372,444]},props:{},
 beats:[
 say('mid','ff_blue',{shake:1}),
 speak('tsila','erev',[op('erev',1,[]),op('shalom',1,[])],{open:1,pose:'wave'}),
 speak('tsila',null,[op('ff_why',1,[['tsila','ff_sky']]),op('u_where',0,[['tsila','l_maQ']])],{hint:'She painted every door on this street. Ask her.'}),
 fx('put','ner_red',136,456,1.300),fx('put','ner_blue',180,456,1.300),fx('put','ner_green',224,456,1.300),
 say('tsila',{thisIs:'ner_red'},{look:'ner_red'}),say('tsila',{thisIs:'ner_green'},{look:'ner_green'}),
 speak('tsila','ff_buy',[op('ff_blueP',1,[['tsila','yofi']],{f:['gone','ner_blue']}),op('ff_redP',1,[['tsila','yofi']],{f:['gone','ner_red']})],{open:1,pose:'you'}),
 {t:'pay',who:'tsila',ln:'k_twenty',sum:20,ok:'toda'},
 note('tzfat','golden',{cast:{spouse:[262,438],mid:[318,454],me:[372,444],tsila:[84,440]}}),
 say('spouse','ff_lost',{sad:1}),
 speak('tsila',null,[op('ff_ask',1,[]),op('s_askShuk',0,[['tsila','s_shukR']])],{hint:'You\'ve turned the same corner three times.'}),
 note('map','golden',{cast:{},props:{}}),{t:'route',who:'tsila',ln:'s_lsr',at:[3,3,0],steps:'lsr',end:'shul',ok:null},
 note('tzfat','golden',{cast:{spouse:[92,440],mid:[180,454],me:[300,444]},props:{shul:1}}),
 say('spouse','ff_here',{pose:'you'}),
 speak('mid','ff_when',[op('ff_hourA',1,[['mid','ff_hourR']]),op('k_tmrw',0,[['spouse','ff_tmrwR']])],{pose:'you',f:['bub','sunlow'],hint:'Look at the sun.'}),note('tzfat','dusk',{cast:{spouse:[92,440],mid:[180,454],me:[300,444]},props:{shul:1}}),
 speak('spouse','shabatShalom',[op('shabatShalom',1,[])],{pose:'wave',still:1})],
 porch:{did:'You bought a candle, got lost, and still made it in time for Shabbat.',tip:'Beit knéset means "house of gathering". It\'s the same knéset as the parliament.',next:'You\'re staying in Tzfat for Shabbat. {tiny} is asleep before the singing ends.'}};
L.ff_hourR=['אָז/az מַהֵר/maher!','Az mahér!','Then quick!'];
const fields={id:'fields',name:'{tiny} dreams of a field',light:'golden',set:'field',as:'tiny',hook:'The same town, more than four hundred years ago. Everyone but you is dressed in white, and they\'re all walking out of it.',cast:{white:[92,438],me:[214,450]},props:{},
 beats:[
 say('white','hh_come',{pose:'wave'}),
 {t:'dash',who:'white',mv:'me',with:['me'],cmds:['s_s','s_l','s_s','s_r','s_s'],s:5,e:3.800,hint:'Down the hill, between the olive trees.'},
 speak('white','hh_who',[op('hh_shab',1,[['white','v_nakhon']]),op('hh_milk',0,[['white','hh_milkR']])],{pose:'you',hint:'They\'re all looking at the edge of the sky.'}),
 say('white','hh_like',{f:['bub','bride']}),fx('bub',''),
 say('white','hh_sun',{pose:'you',f:['prop','low',1]}),
 say('white','hh_turn',{f:['bub','turn']}),fx('bub',''),
 {t:'combo',who:'white',ln:'hh_c1',keys:['l','r','turn'],steps:['turn','l','r'],show:[['turnme'],['bow',-1],['bow',1]],f:['down'],ok:'yofi',hint:'Everybody turns to the open field, then bows to one side and the other.'},
 speak('white','hh_kala',[op('hh_kala',1,[])],{pose:'wave',still:1,hint:'They sing it. So can you.'}),
 speak('white','shabatShalom',[op('shabatShalom',1,[])],{pose:'wave',still:1}),
 note('kitchen','night',{fri:1,cast:{parent:[172,404],me:[284,396]},props:{plain:1,candles:[226,352]}}),
 speak('parent','hh_wake',[op('shabatShalom',1,[]),op('hh_white',1,[['parent','a_wow']])],{open:1,pose:'you'})],
 porch:{did:'You went out to meet Shabbat the way they did in Tzfat, and woke up in a guest room in the same town.',tip:'In the 1500s people in Tzfat walked out to the fields to welcome Shabbat. The song that ends "bó\'i khalá" was written there, and it\'s sung everywhere now.',next:'Sunday morning, your first patient is waiting.'}};
P.SC.push(wall,tunnel,digger,masada,siege,tzfat,fields);P.CH.push({n:'5. Trips',ids:['kotel','tunnel','digger','masada','siege','tzfat','fields']});
P.SC.find(s=>s.id=='plans').porch.next='There\'s one place everyone at home keeps asking about.';
Object.assign(P.STAND,{mine:['kitchen',205,402],bagman:['kotel',84,440],guide:['tunnel',96,440,{lit:1},'day'],azar:['tunnel',110,440,{rock:1,lamp:1},'night'],far:['tunnel',0,0,{rock:1,lamp:1,hole:1},'night'],echo:['masada',0,0],shlomit:['masada',112,440,{old:1,lamp:1},'night'],watch:['masada',112,440,{old:1,fires:1},'night'],tsila:['tzfat',112,440],white:['field',112,440]});
Object.assign(P.BACK,{kotel:[['mine','aa_old','aa_2000','stonepic',0,['kotel',112,452,{},'golden']],['mine','aa_what','aa_thanks','petekpic',{aa_peace:'petekpic'},['kotel',112,452,{},'golden']]],tunnel:[['guide','bb_whatQ','bb_voice','twoside'],['parent','bb_wet','bb_wetA','drops',{bb_wetB:'drops'},['tunnel',112,440,{lit:1,out:1},'day']]],digger:[['azar','cc_howm','cc_3A','three_'],['far','cc_you','cc_other','twoside']],masada:[['parent','dd_how','dd_foot','bootspic',{dd_cable:'cablepic'},['masada',112,440,{below:1},'dawn']],['mid','dd_afraid','dd_yesTog','campfire',{dd_dunno:'campfire'},['masada',112,452,{},'day']]],siege:[['watch','ee_look','ee_fire','campfire'],['parent','ee_dream','ee_d1','datespic',{ee_d2:'datespic'},['kitchen',172,404,{home:1,plain:1},'dawn']]],tzfat:[['tsila','ff_buy','ff_blueP','nerpic',{ff_redP:'nerpicR'},['tzfat',112,440,{},'golden']],['mid','ff_when','ff_hourA','sunlow',0,['tzfat',112,452,{shul:1},'golden']]],fields:[['white','hh_who','hh_shab','shabat'],['white','hh_kala','hh_kala','bride']]});
}
