/* The story without children of your own: a couple, or one person with a roommate. The children are nieces and nephews who landed a week earlier and live upstairs,
   so every scene with children still has them. This file holds what has to change: a few lines, four scenes and some English. family.js applies it. */
{
const P=window.PACK,g=(m,f)=>({m,f}),op=(ln,ok,re)=>({ln,ok,re:re||[]});
Object.assign(P.W,{dod:['דּוֹד','דוד','dod','uncle (aunt: dodá)'],ahyan:['אַחְיָן','אחיין','akhyán','nephew (niece: akhyanít)'],levad:['לְבַד','לבד','levád','alone']});
P.SOLOW=['dod','ahyan','levad'];
Object.assign(P.L,{
so_two:['אַתֶּם/ata שְׁנַיִים/shtayim?','Atém shnáyim?','Two of you?'],so_one:['לְבַד/levad?','Levád?','On your own?'],
so_dod:g(['דּוֹד/dod! דּוֹד/dod!','Dod! Dod!','Uncle! Uncle!'],['דּוֹדָה/dod! דּוֹדָה/dod!','Dodá! Dodá!','Auntie! Auntie!']),
so_red:['הַמִּזְוָודָה/mizvada הָאֲדוּמָּה/adom שֶׁלְּךָ/shel?','Hamizvadá ha\'adumá shelkhá?','Is the red suitcase yours?'],so_yes:['כֵּן/ken, וְגַם/gam הַכְּחוּלָּה/kahol.','Ken, vegám hak\'khulá.','Yes, and the blue one, too.'],so_not:['לֹא/lo, הַיְּרוּקָּה/yarok.','Lo, hayeruká.','No, the green one.'],so_notR:['יְרוּקָּה/yarok? זֹאת/ze שֶׁל/shel מִי/mi?','Yeruká? Zot shel mi?','Green? Whose is that?']});
P.L.so_red=g(P.L.so_red,['הַמִּזְוָודָה/mizvada הָאֲדוּמָּה/adom שֶׁלָּךְ/shel?','Hamizvadá ha\'adumá shelákh?','Is the red suitcase yours?']);
/* c: {home, me, man, woman, mate}: names as {n, he} */
P.SOLO={
 lines:c=>{const d=(p,f)=>f?`דּוֹדָה/dod ${p.he.replace(/ /g,'\u00a0')}/-`:`דּוֹד/dod ${p.he.replace(/ /g,'\u00a0')}/-`,l={
  c_when:{by:'parent',m:[`מָתַי/matai ${d(c.man)} בָּא/ba?`,`Matái dod ${c.man.n} ba?`,`When is Uncle ${c.man.n} coming?`],f:[`מָתַי/matai ${d(c.woman,1)} בָּאָה/ba?`,`Matái dodá ${c.woman.n} ba'á?`,`When is Aunt ${c.woman.n} coming?`]},
  h_noDad:{by:'parent',m:['לֹא/lo, דּוֹד/dod!','Lo, dod!','No, Uncle!'],f:['לֹא/lo, דּוֹדָה/dod!','Lo, dodá!','No, Auntie!']},
  t_who:g(['שָׁלוֹם/shalom! אַתָּה/ata הַדּוֹד/dod שֶׁל/shel {mid}/-?','Shalóm! Atá hadód shel {mid}?','Hello! Are you {mid}\'s uncle?'],['שָׁלוֹם/shalom! אַתְּ/ata הַדּוֹדָה/dod שֶׁל/shel {mid}/-?','Shalóm! At hadodá shel {mid}?','Hello! Are you {mid}\'s aunt?']),
  ph_kid:{by:'tiny',m:['לָאַחְיָין/ahyan שֶׁלִּי/shel.','La\'akhyán shelí.','For my nephew.'],f:['לָאַחְיָינִית/ahyan שֶׁלִּי/shel.','La\'akhyanít shelí.','For my niece.']},
  jc_sick:{by:'lil',m:['הָאַחְיָין/ahyan שֶׁלִּי/shel חוֹלֶה/hole.','Ha\'akhyán shelí kholé.','My nephew is sick.'],f:['הָאַחְיָינִית/ahyan שֶׁלִּי/shel חוֹלָה/hole.','Ha\'akhyanít shelí kholá.','My niece is sick.']},
  n_8:['בִּשְׁמוֹנֶה/shmone. אַחֲרֵי/aharei הָעֲבוֹדָה/avoda.','Bishmóne. Akharéi ha\'avodá.','At eight. After work.'],
  l_kidsA:['אֵין/ein. אֲבָל/aval אַחְיָינִים/ahyan: {kids}/-!','Ein. Avál akhyaním: {kids}!','None. But nieces and nephews: {kids}!'],
  jl_num:['אֵין/ein. אֲבָל/aval אַחְיָינִים/ahyan: {kids}/-!','Ein. Avál akhyaním: {kids}!','None. But nieces and nephews: {kids}!'],
  r_water:{by:'spouse',m:['דּוֹד/dod! יֵשׁ/yesh מַיִם/mayim עַל/al הָרִצְפָּה/ritspa!','Dod! Yesh máyim al haritspá!','Uncle! There\'s water on the floor!'],f:['דּוֹדָה/dod! יֵשׁ/yesh מַיִם/mayim עַל/al הָרִצְפָּה/ritspa!','Dodá! Yesh máyim al haritspá!','Auntie! There\'s water on the floor!']}};
  if(c.home=='single')l.r_water=[`${c.mate.he.replace(/ /g,'\u00a0')}/-! יֵשׁ/yesh מַיִם/mayim עַל/al הָרִצְפָּה/ritspa!`,`${c.mate.n}! Yesh máyim al haritspá!`,`${c.mate.n}! There's water on the floor!`];return l},
 /* scenes a roommate would have no reason to play: you play them, and the roommate is around */
 mine:['evening','masada','hevron'],
 scenes:c=>{const one=c.home=='single',cut=b=>!/"spouse"/.test(JSON.stringify(b)),hall=(s,o)=>{const x={...s};if(one)delete x.spouse;return x};return{
  landing:s=>{const B=s.beats,i=B.findIndex(b=>b.ln=='a_fam'),n=B.findIndex(b=>b.t=='note'),taxi=B.findIndex(b=>b.set=='taxi'),me=s.cast.me;
   return{...s,hook:one?'The plane is down. You\'ve been up all night, and somebody is waiting for you.':'The plane is down. You\'ve both been up all night, and somebody is waiting for you.',cast:one?{clerk:s.cast.clerk,me}:{clerk:s.cast.clerk,me,spouse:s.cast.spouse},
    beats:[...B.slice(0,i),one?{t:'speak',who:'clerk',ln:'so_one',opts:[op('yes',1,[['clerk','a_ok']]),op('no',0,[['clerk','a_noQ']])],pose:'you',hint:'Not sure? Tap In English. It\'s always there.'}:{t:'speak',who:'clerk',ln:'so_two',opts:[op('yes',1,[['clerk','a_ok']]),op('no',0,[['clerk','a_noQ']])],pose:'you',look:'spouse',hint:'Not sure? Tap In English. It\'s always there.'},
     ...B.slice(i+1,n),{...B[n],cast:{...hall(B[n].cast),big:[60,440]}},{t:'say',who:'lil',ln:'so_dod',shake:1,pose:'wave',hint:'Your brother\'s family landed a week ago. He\'s outside, finding a taxi, and the children ran in to find you.'},
     {t:'fx',a:['put','case_red',184,336]},{t:'fx',a:['put','case_blue',250,336]},{t:'speak',who:'big',ln:'so_red',opts:[op('so_yes',1,[]),op('so_not',0,[['big','so_notR']])],pose:'you',hint:'You have two suitcases. One is red and one is blue.'},
     {t:'do',who:'big',ln:{where:'case_blue'},tgt:'case_blue',ok:'toda',hint:'{big} wants to carry it. Stuck? Tap Show me.',f:['gone','case_blue']},{t:'do',who:'lil',ln:{where:'case_red'},tgt:'case_red',ok:'toda',f:['gone','case_red']},...B.slice(taxi)].map(b=>b.ln=='a_where'?{...b,hint:'Where do you live now?'}:b),
    porch:{...s.porch,did:'You landed, showed your passport, were met by a small crowd and got a taxi home, all in Hebrew.'}}},
  gate:s=>({...s,beats:s.beats.filter(b=>b.ln!='f_lil'),hook:one?`You\'re moving in today, and so is your roommate, ${c.mate.n}.`:'A couple is moving in. It\'s the two of you.',porch:{...s.porch,did:'You stood at a gate and understood nothing. Then you heard the same four lines again, and answered.'}}),
  market:s=>one?{...s,hook:`Tomatoes and bread. That\'s all ${c.mate.n} went out for.`}:s,
  morning:s=>({...s,hook:'They all slept over at your place. One table, a lot of shoes, and school starts in half an hour.',beats:s.beats.map((b,i)=>i?b:{...b,hint:'At home you still mix in English. There will be less of it as you settle in.'}),porch:{...s.porch,did:'Shoes, breakfast, bags, lunch. Everyone got out the door, half in English and half in Hebrew, and their parents got to sleep in.'}}),
  school:s=>({...s,hook:s.hook}),
  evening:s=>({...s,hook:'Their parents are out for the evening, and you said you\'d babysit. Everyone\'s tired. Nobody will admit it.'}),
  homework:s=>({...s,hook:'{mid} came down with a notebook. The homework is in Hebrew. So is the help.'}),
  teacher:s=>({...s,hook:'{mid}\'s parents are both at work, so you went. Orit has a few things to tell you about {mid}, and you have a question of your own.',beats:s.beats.map(b=>b.ln=='t_home'?{...b,hint:'Tell her how it is with your family.'}:b.ln=='t_what'?{...b,hint:'Back home. Orit told you what {mid} needs. Tell {mid}\'s parents. Not sure? Tap to hear her again.'}:b.ln=='t_party'?{...b,hint:'She said that quickly. Did you get it? You\'ll have to tell {mid}\'s parents later.'}:b),porch:{...s.porch,did:'You sat through a whole teacher talk that wasn\'t even yours, asked your own question, and carried the answers home.'}}),
  jlunch:s=>({...s,porch:{...s.porch,did:'You were asked about your rent, whether you have children, and your Shabbat, before the coffee.'}}),
  phone:s=>({...s,hook:'{tiny} slept over and woke up with a sore belly. Somebody has to call, and a phone has no hands to point with.'}),
  plans:s=>({...s,porch:{...s.porch,next:'There\'s one place you\'ve been wanting to see since you landed.'}}),
  kotel:s=>{const t={...s,hook:'It\'s a twenty minute walk from home. The children haven\'t said much since breakfast.'};if(!one)return t;const no=x=>{const y={...x};delete y.spouse;delete y.oth;return y},last=s.beats.length-1;
   return{...t,cast:no(s.cast),beats:s.beats.filter(b=>b.ln!='aa_side'&&!(b.t=='fx'&&b.a[0]=='exit')).map(b=>b.ln=='aa_we'?{...b,ln:'a_where',hint:'Men pray on the left and women on the right. Which way are you going?'}:b.t=='note'&&b.cast?.spouse&&b.cast?.oth?{...b,cast:no(b.cast)}:b.t=='note'&&b.cast?.spouse?{...b,set:'kitchen',light:'dusk',cast:{spouse:[205,404]},props:{home:1}}:b.ln=='aa_did'?{...b,hint:'Back home. It got around that somebody wrote a note.'}:b)}}
 }}};
}
