/* All drawings. Every scene is one SVG, 400 by 460; light comes from the upper left. */
{
const LT={ /* sky top, sky low, stone lit, stone shade, stone deep, ground, tint colour, tint strength, lamp strength */
day:['#2f9fc4','#b9e6e2','#f4dcae','#dfb882','#b98a5a','#e9cd9c','#fff',0,0],
golden:['#3a7fb5','#ffd9a0','#f8d39a','#dca063','#ad7148','#ecc188','#ff9a4a',.10,.15],
dusk:['#3d3b86','#f79a6b','#e8b891','#b97f6d','#83556a','#d09f83','#5b2f86',.20,.7],
night:['#0c1540','#35488f','#b9a5a4','#7e7391','#4c4672','#8d809a','#101a5c',.42,1],
dawn:['#5d7fbd','#ffc9b5','#efcfae','#cb9a86','#96707a','#dfb79b','#6a4a9a',.12,.4]};
const E=(cx,cy,rx,ry,f,x='')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" ${x}/>`;
const R=(x,y,w,h,f,r=0,z='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${z}/>`;
const D=(d,f,z='')=>`<path d="${d}" fill="${f}" ${z}/>`;
const S=(d,c,w=2,z='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${z}/>`;
const G=(x,y,s,h,a='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${a}>${h}</g>`;
/* Things. Each is drawn standing on 0,0 at roughly 40 units tall. */
const I={
cat:()=>`${E(2,0,24,4,'#0003')}${S('M20-8c16 2 18-16 10-22','#e08a2e',7)}${D('M-16 0c-4-20 6-30 18-28 12 2 18 14 16 28z','#f2a03d')}${D('M4-28c10 2 16 14 14 28h-9c3-12 1-22-5-28z','#d9822b')}${D('M-22-44l2-14 9 7h8l9-7 2 14c1 11-5 17-15 17s-16-6-15-17z','#f2a03d')}${D('M-19-54l5 5-4 2zM5-54l-5 5 4 2z','#f7c6a5')}${S('M-7-51v5M-11-50l1 4M-3-50l-1 4','#c96f1f',1.800)}<g class="blink">${E(-13,-41,2.4,3,'#2b1836')}${E(-1,-41,2.4,3,'#2b1836')}</g>${D('M-9-36h4l-2 3z','#d3475f')}${S('M-7-33c-1 3-4 3-5 1M-7-33c1 3 4 3 5 1','#7a3b16',1.300)}${E(-8,-1,6,4,'#ffe3bd')}${E(6,-1,6,4,'#ffe3bd')}${S('M-20-37l-9-1M-20-34l-8 2M6-37l9-1M6-34l8 2','#fff8',1.200)}`,
ball:()=>`${E(1,0,16,3.500,'#0003')}<g class="spin">${E(0,-16,16,16,'#e23b4e')}${D('M0-32c-9 8-9 24 0 32 9-8 9-24 0-32z','#fff')}${D('M-15-20c8 5 22 5 30 0l1 5c-9 6-23 6-32 0z','#1f87b8')}${D('M6-31c10 5 12 22 0 30 14-4 14-26 0-30z','#0002')}</g>${E(-6,-24,4,3,'#fff8')}`,
flower:()=>`${D('M-13-20h26l-4 20h-18z','#c65a34')}${D('M3-20h10l-4 20h-9z','#a24526')}${R(-15,-24,30,6,'#d8693f',2)}${S('M0-24c0-10-1-16 0-24M-6-24c-3-8-8-10-10-16M6-24c3-7 7-9 9-14','#2e7d46',2.500)}${[[0,-52],[-17,-43],[16,-41]].map(([x,y])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-5}" rx="4" ry="6" fill="#e0307a" transform="rotate(${a} ${x} ${y})"/>`).join('')+E(x,y,3,3,'#ffd34d')).join('')}`,
chair:()=>`${E(0,0,24,4,'#0003')}${R(-19,-62,5,62,'#0f7d86',2)}${R(14,-62,5,62,'#0a5f68',2)}${R(-19,-62,38,8,'#17939b',3)}${R(-16,-48,32,6,'#17939b',2)}${D('M-21-30h42l3 8h-48z','#e8b34a')}${R(-24,-22,48,5,'#0f7d86',2)}${R(-22,-18,5,18,'#17939b',2)}${R(17,-18,5,18,'#0a5f68',2)}`,
table:()=>`${E(0,0,52,6,'#0003')}${R(-40,-40,7,40,'#7b4a2b',2)}${R(33,-40,7,40,'#5f3720',2)}${R(-50,-46,100,9,'#a5683c',3)}${D('M-50-46h100l-4-6h-92z','#c4844f')}`,
milk:()=>`${E(1,0,13,3,'#0003')}${D('M-12-34h24v34h-24z','#fdfdfd')}${D('M5-34h7v34h-7z','#d6dfe8')}${D('M-12-34l5-11h14l5 11z','#e9eff5')}${R(-8,-50,16,6,'#2c7fc0',1)}${D('M-12-20h24v11h-24z','#2c7fc0')}${D('M5-20h7v11h-7z','#1f639a')}<text y="-24" text-anchor="middle" font-size="9" font-weight="700" fill="#2c7fc0" font-family="Rubik">חלב</text>`,
milk0:()=>`<g transform="rotate(158 0 -24)">${I.milk()}</g>${D('M-6-4c0-4 3-6 3-8 0 2 3 4 3 8 0 4-6 4-6 0z','#fff')}`,
bread:()=>`${E(0,0,28,4,'#0003')}${D('M-27-10c0-18 14-22 28-22s26 6 26 20c0 9-3 12-8 12h-38c-5 0-8-3-8-10z','#c9803a')}${D('M10-31c10 2 17 8 17 19 0 9-3 12-8 12h-10c8-8 8-22 1-31z','#a8622a')}${S('M-15-25l7 11M-4-29l7 12M8-29l6 11','#f0c07c',3.500)}`,
eggs:()=>`${E(0,0,30,4,'#0003')}${[-18,0,18].map(x=>E(x,-16,8,11,'#fbeedd')+E(x+2,-15,6,9,'#e9d0b2')+E(x-2,-19,3,4,'#fff9')).join('')}${D('M-30-14c4 5 8 5 12 0 4 5 14 5 18 0 4 5 14 5 18 0 4 5 8 5 12 0l-3 14h-54z','#8a93a8')}${D('M12-12c4 3 14 3 18-2l-3 14h-17z','#6c748b')}`,
egg:()=>`${E(0,0,9,2.500,'#0003')}${E(0,-13,10,13,'#fbeedd')}${D('M4-25c8 6 8 22-2 25 5-6 6-17 2-25z','#e3c7a6')}${E(-3,-18,3,4,'#fff9')}`,
water:()=>`${E(0,0,12,3,'#0003')}${D('M-11-38c0-4 5-5 5-10v-5h12v5c0 5 5 6 5 10v38h-22z','#8fd3ea')}${D('M5-46c1 4 6 4 6 8v38h-6z','#5fb0cf')}${R(-7,-58,14,6,'#2c7fc0',2)}${R(-11,-28,22,13,'#fff')}<text y="-18" text-anchor="middle" font-size="9" font-weight="700" fill="#2c7fc0" font-family="Rubik">מים</text>`,
coffee:()=>`${E(0,0,18,3,'#0003')}${D('M-14-2c-3-10 2-16 3-26h20c1 10 6 16 3 26z','#b4702c')}${D('M4-28h5c1 10 6 16 3 26h-8z','#8d521c')}${R(-13,-32,24,5,'#d9964a',2)}${S('M10-22c12-2 20-10 24-18','#4a2b1a',5)}${S('M-6-38c-3-5 3-7 0-12M3-38c-3-5 3-7 0-12','#fff9',2)}`,
tea:()=>`${E(0,0,24,4,'#0003')}${D('M-20-18c0-12 9-16 19-16s19 4 19 16-7 18-19 18-19-6-19-18z','#1b8f98')}${D('M7-33c8 2 11 8 11 15 0 12-7 18-17 18 10-6 12-24 6-33z','#11707a')}${S('M17-20c8 0 8-8 14-10','#11707a',6)}${S('M-19-26c-12-2-12 16-1 16','#1b8f98',4)}${E(-1,-36,4,3.500,'#e8b34a')}${S('M-10-20c4 3 14 3 18 0','#e8b34a',2)}`,
sugar:()=>`${E(0,0,18,3,'#0003')}${R(-11,-26,10,10,'#fff',2)}${R(0,-27,10,10,'#f1f3f7',2)}${R(-5,-34,10,10,'#fff',2)}${D('M-18-18h36c0 11-7 18-18 18s-18-7-18-18z','#d7447a')}${D('M8-18h10c0 11-7 18-16 18 5-4 7-12 6-18z','#ad2f5c')}`,
cup:()=>mug('#fff',null,0),
glass:()=>`${E(0,0,8,2,'#0003')}${D('M-9-26h18l-3 26h-12z','#d5eef3cc')}${D('M4-26h5l-3 26h-4z','#a3cfdacc')}${S('M-9-26h18','#fff',2)}`,
hala:()=>`${E(0,0,34,4,'#0003')}${D('M-34-8c4-14 14-20 34-20s30 6 34 20c-2 6-8 8-14 8h-40c-6 0-12-2-14-8z','#b8692a')}${[-24,-12,0,12,24].map((x,i)=>`<ellipse cx="${x}" cy="${-15-(2-Math.abs(i-2))*2}" rx="10" ry="8" fill="${i>3?'#b8692a':'#dc9443'}" transform="rotate(${i%2?28:-28} ${x} -16)"/>`).join('')}${S('M-26-20l5 3M-10-24l6 4M6-24l6 3','#f5cf93',3)}`,
wine:()=>`${E(0,0,11,3,'#0003')}${D('M-10 0v-30c0-7 6-8 6-15v-13h8v13c0 7 6 8 6 15v30z','#4b1f3e')}${D('M4-45c0 7 6 8 6 15v30h-6z','#331229')}${R(-10,-26,20,16,'#f3e3c3')}${E(0,-18,4,5,'#7c2448')}${R(-5,-62,10,7,'#c79a3c',1)}`,
candles:()=>candle(-11,0)+candle(11,0),
key:()=>`${E(0,-30,11,11,'#e3b23c')}${E(0,-30,5,5,'#fff6')}${R(-3.500,-21,7,24,'#e3b23c',1)}${R(3,-6,8,4,'#c08e22')}${R(3,1,6,4,'#c08e22')}`,
tree:()=>`${E(0,0,14,3,'#0003')}${R(-4,-22,8,22,'#7b4a2b',2)}${E(0,-38,22,20,'#2e7d46')}${D('M8-56c18 6 20 32-2 37 8-10 8-26 2-37z','#1f5d38')}${E(-9,-38,3,4,'#ffd83d')}${E(3,-30,3,4,'#ffd83d')}${E(6,-46,3,4,'#ffd83d')}`,
door:()=>`${D('M-20 0v-40a20 20 0 0 1 40 0v40z','#fff0d0')}${D('M-15 0v-39a15 15 0 0 1 30 0v39z','#17939b')}${D('M0-54a15 15 0 0 1 15 15v39h-15z','#107a83')}${E(-4,-22,2,2,'#f0c23b')}`,
window:()=>`${R(-20,-52,40,44,'#17939b',2)}${R(-15,-47,30,34,'#8fd3ea')}${S('M0-47v34M-15-30h30','#fff',2.500)}${R(-24,-8,48,6,'#fff0d0',1)}`,
hala2:()=>G(-14,-8,.82,I.hala())+G(12,0,.9,I.hala()),
basket:()=>`${E(0,0,26,4,'#0003')}${D('M-26-24h52l-6 24h-40z','#c98a4a')}${D('M8-24h18l-6 24h-16z','#a06a34')}${S('M-24-16h48M-22-8h44','#8a5a2a',2)}${D('M-22-24c4-10 14-8 18-4 6-8 18-6 24 4z','#e0457b')}`,
blanket:()=>`${D('M-27-34c10-6 44-6 54 0l5 34c-8 3-14-3-20 0s-14-3-20 0-16-3-24 0z','#8b4a9c')}${D('M8-38c8 0 15 2 19 4l5 34c-6 2-10-1-15 0z','#6b3679')}${S('M-29-10c16 4 42 4 58 0','#f0c23b',3)}`,
tree0:()=>`${E(0,0,10,2.500,'#0003')}${R(-2,-14,4,14,'#7b4a2b',1)}${E(0,-20,10,9,'#2e7d46')}${E(3,-18,6,7,'#1f5d38')}`,
none:()=>''};
function candle(x,lit){return `<g transform="translate(${x} 0)">${E(0,0,9,2.500,'#0003')}${D('M-8 0c0-4 5-4 5-9v-6h6v6c0 5 5 5 5 9z','#cfd6e2')}${D('M1-15h2v6c0 5 5 5 5 9h-6z','#98a3b8')}${R(-3,-38,6,23,'#fffaf0',1)}${lit?`<g class="flame">${E(0,-46,14,14,'#ffd34d33')}${D('M0-56c5 7 5 14 0 16-5-2-5-9 0-16z','#ffb22e')}${D('M0-49c2 4 2 7 0 8-2-1-2-4 0-8z','#fff3c4')}</g>`:S('M0-38v-4','#555',1.500)}</g>`}
function mug(col,kind,sugar){const c=kind=='coffee'?'#4a2616':kind=='tea'?'#c9772b':null;return `${E(0,0,13,3,'#0003')}${S('M11-18c10-2 10 12 0 11',col=='#fff'?'#d9e0ea':col,4)}${D('M-13-24h26c0 14-3 24-13 24s-13-10-13-24z',col)}${D('M5-24h8c0 14-3 24-11 24 5-6 5-16 3-24z','#0001')}${E(0,-24,13,4,c||'#cfd8e4')}${c?S('M-4-31c-3-5 3-7 0-12M4-31c-3-5 3-7 0-12','#fffa',2,'class="steam"'):''}${sugar?Array.from({length:Math.min(sugar,4)},(_,i)=>R(-9+i*5,-31-(i%2)*4,6,6,'#fff',1,'stroke="#c9d2de" stroke-width=".7"')).join(''):''}`}
/* People. hand positions are absolute offsets from the feet. */
const palm=(c='#f0c9a0')=>E(0,0,12,13,'#0002')+E(0,-1,11,12,c)+S('M-7-10v-7M-2-12v-8M3-12v-8M8-10v-6',c,5);
const PP={
noam:{h:112,skin:'#e9b58a',sk2:'#cf9166',hair:'#6b3a1c',top:'#f0c23b',top2:'#d49f1f',leg:'#2f6f9e',leg2:'#235678',shoe:'#d63f50',kid:1},
dana:{h:182,skin:'#d99c6c',sk2:'#b97c4e',hair:'#7a2f4e',top:'#2a9d8f',top2:'#1c7a70',leg:'#7a2f4e',leg2:'#5c2039',shoe:'#3b2430',scarf:'#e0457b',scarf2:'#b93062',skirt:1},
savta:{h:166,skin:'#e2ab83',sk2:'#c28760',hair:'#eceff4',top:'#8b4a9c',top2:'#6b3679',leg:'#3c3f73',leg2:'#2c2f5a',shoe:'#2c2433',scarf:'#2f7fb8',scarf2:'#1f5f91',skirt:1,specs:1,apron:1},
yosi:{h:184,skin:'#c78a5a',sk2:'#a76c40',hair:'#33262b',top:'#f3f0e6',top2:'#d5cfbd',leg:'#3b5168',leg2:'#2b3c4f',shoe:'#2a2126',kippa:'#264a7d',beard:1,wide:1,apronG:1},
man:{h:180,skin:'#e0a77c',sk2:'#c08659',hair:'#4a3328',top:'#3f7fb0',top2:'#2d6190',leg:'#4b4f5c',leg2:'#383b46',shoe:'#2b2a30',kippa:'#4a6fc4',bag:1},
woman:{h:176,skin:'#e0a77c',sk2:'#c08659',hair:'#5a2f22',top:'#e07a4a',top2:'#bf5e31',leg:'#33507d',leg2:'#263e63',shoe:'#2b2a30',skirt:1,scarf:'#17939b',scarf2:'#0f6d75',bag:1}};
function person(id,x,y,o={}){const p=PP[id],k=p.kid,H=p.h,hw=k?20:p.wide?33:27,hr=k?24:25,hy=-H+hr,sh=-H+hr*2+4,hip=p.hip||(k?-38:-78);
 const l=o.l||[-hw-8,hip+4],r=o.r||[hw+8,hip+4],arm=(sx,sy,[hx,hy2],c)=>{const mx=(sx+hx)/2+(sx<0?-9:9),my=(sy+hy2)/2+9;return S(`M${sx} ${sy}Q${mx} ${my} ${hx} ${hy2}`,c,k?11:15)+E(hx,hy2,k?6.5:8,k?6.5:8,p.skin)};
 const legs=o.half?'':o.sit?R(-hw+3,hip-6,hw-4,19,p.leg,8)+R(1,hip-6,hw-4,19,p.leg2,8)+R(-hw+6,hip+8,hw-10,-hip-10,p.leg,4)+R(4,hip+8,hw-10,-hip-10,p.leg2,4)+D(`M${-hw+2} 0c0-7 6-9 ${hw-6}-7v7zM3 0v-7c${hw-12}-2 ${hw-4} 0 ${hw-4} 7z`,p.shoe):p.skirt?D(`M${-hw+3} ${hip-6}h${hw*2-6}l9 ${-hip-8}h${-hw*2-12}z`,p.leg)+D(`M6 ${hip-6}h${hw-9}l9 ${-hip-8}h${-hw+4}z`,p.leg2)+R(-15,-14,10,12,p.sk2)+R(5,-14,10,12,p.sk2)+D('M-19 0c0-6 6-8 15-6v6zM4 0v-6c9-2 15 0 15 6z',p.shoe):
  R(-hw+5,hip-4,hw-7,-hip,p.leg,4)+R(2,hip-4,hw-7,-hip,p.leg2,4)+D(`M${-hw+1} 0c0-7 6-9 ${hw-4}-7v7zM3 0v-7c${hw-10}-2 ${hw-2} 0 ${hw-2} 7z`,p.shoe);
 const body=D(`M${-hw} ${sh+12}c0-10 8-14 16-14h${hw*2-32}c8 0 16 4 16 14l-2 ${hip-sh-6}h${-hw*2+4}z`,p.top)+D(`M7 ${sh-2}h${hw-23}c8 0 16 4 16 14l-2 ${hip-sh-6}h-17c6-14 6-30 3-${Math.max(8,hip-sh)}z`,p.top2)
  +(p.apron?D(`M${-hw+9} ${sh+22}h${hw*2-18}l4 62h${-hw*2+10}z`,'#fbf3e4')+S(`M${-hw+12} ${sh+48}h${hw*2-24}`,'#d7447a',3):'')+(p.apronG?D(`M${-hw+7} ${sh+18}h${hw*2-14}l3 60h${-hw*2+8}z`,'#2f7d57')+D(`M6 ${sh+18}h${hw-13}l3 60h-20z`,'#235f42'):'')+(p.badge?D(`M-20 ${sh+22}l8-4 8 4v8q-3 6-8 7-5-1-8-7z`,'#e3b23c')+S(`M${-hw+3} ${sh+6}h12M${hw-15} ${sh+6}h12`,'#e3b23c',3):'')+(p.purse?S(`M14 ${sh+4}L-22 ${sh+60}`,'#7a2f4e',3)+R(-34,sh+56,22,18,'#7a2f4e',4):'');
 const neck=R(-8,sh-10,16,16,p.sk2,5);
 const ears=E(-hr+1,hy+4,4.500,6,p.skin)+E(hr-1,hy+4,4.500,6,p.sk2);
 const back=p.longhair?D(`M${-hr-3} ${hy}c-4 34 2 46 8 50h${hr*2-10}c8-6 12-18 8-50z`,p.hair):'';
 const head=E(0,hy+1,hr-1,hr+2,p.skin)+D(`M7 ${hy-hr}c22 6 24 46 2 ${hr*2+1} 8-14 9-38-2-${hr*2+1}z`,p.sk2,'opacity=".55"');
 const hair=p.scarf?D(`M${-hr-2} ${hy-3}c-3-32 ${hr*2+7}-34 ${hr*2+4} 0-10-13-38-15-${hr*2+4} 0z`,p.scarf)+D(`M8 ${hy-hr-2}c12 3 20 12 18 24-6-7-12-9-18-10 3-5 3-10 0-14z`,p.scarf2)+E(hr-1,hy-6,7,9,p.scarf2)+S(`M${-hr+2} ${hy-9}c10-11 30-11 40-1`,id=='savta'?'#ffe08a':'#ffd1df',2)
  :k&&!p.girl?D(`M${-hr} ${hy-1}c-5-34 ${hr*2+4}-38 ${hr*2} 0-5-10-10-13-16-10 1 4 0 7-3 8-3-7-10-10-17-6-6 1-11 3-14 8z`,p.hair)+E(3,hy-hr+1,12,4,p.kip||'#2f6f9e')
  :D(`M${-hr-1} ${hy-1}c-4-34 ${hr*2+6}-36 ${hr*2+2} 0-6-14-14-16-26-15-12 0-20 4-24 15z`,p.hair)+(p.kippa?D(`M-13 ${hy-hr+4}c4-9 24-9 28 0-8-3-20-3-28 0z`,p.kippa):'')+(p.bow?D(`M${hr-6} ${hy-hr+4}l-12-7v14zM${hr-6} ${hy-hr+4}l12-7v14z`,p.bow)+E(hr-6,hy-hr+4,3.500,3.500,'#fff'):'');
 const ey=hy+3,dx=o.look||0,face=`<g class="blink">${E(-9+dx,ey,k?3.200:2.700,k?4:3.400,'#2b1836')}${E(9+dx,ey,k?3.200:2.700,k?4:3.400,'#2b1836')}</g>${E(-8+dx,ey-1.200,1,1,'#fff')}${E(10+dx,ey-1.200,1,1,'#fff')}`
  +S(o.sad?`M-14 ${ey-6}q5-3 9 -4M5 ${ey-10}q4 1 9 4`:`M-13 ${ey-8}q4-3 8 0M5 ${ey-8}q4-3 8 0`,p.scarf&&id=='savta'?'#a99':p.hair,2,`class="brow"`)+E(-14,ey+9,4.500,3,'#e2574c44')+E(14,ey+9,4.500,3,'#e2574c44')+S(`M0 ${ey+2}q3 5-1 6`,p.sk2,2)
  +(p.specs?`<circle cx="-9" cy="${ey}" r="7.500" fill="#fff3" stroke="#6b3679" stroke-width="1.800"/><circle cx="9" cy="${ey}" r="7.500" fill="#fff3" stroke="#6b3679" stroke-width="1.800"/>`+S(`M-1.500 ${ey}h3`,'#6b3679',1.800):'')
  +(p.beard?D(`M${-hr+1} ${ey+1}c0 26 14 30 24 30s24-4 24-30c-6 12-12 10-24 10s-18 2-24-10z`,p.hair):'')
  +(p.mous?D(`M-13 ${ey+13}c4-7 10-6 13-2 3-4 9-5 13 2-6 1-9 0-13-1-4 1-7 2-13 1z`,p.mous):'')
  +`<g class="mouth"><g class="m0">${S(o.sad?`M-6 ${ey+18}q6 -6 12 0`:`M-6 ${ey+14}q6 6 12 0`,p.beard?'#f0b9a0':'#8c3a35',2.200)}</g><g class="m1">${E(0,ey+16,5.500,4.800,'#6d1f2c')}${E(0,ey+18.500,3.500,2,'#e8707a')}</g></g>`;
 const bag=p.bag&&o.bag!==undefined&&o.bag!==0?G(hw+22,0,1,R(-16,-46,32,42,'#c23b5a',5)+R(4,-46,12,42,'#9c2a46',5)+S('M-7-46v-12h14v12','#5c2039',4)+E(-9,-1,3,3,'#333')+E(9,-1,3,3,'#333')):'';
 return `<g class="p" id="p-${id}" data-who="${id}" transform="translate(${x} ${y}) scale(${o.s||1})">${o.half?'':E(0,1,hw+14,6,'#0003')}<g class="bob">${bag}${back}${legs}${arm(-hw+5,sh+12,l,p.top)}${o.over?'':arm(hw-5,sh+12,r,p.top2)}${neck}${body}${ears}<g class="hd">${head}${hair}${face}</g>${o.over?arm(hw-5,sh+12,r,p.top2):''}${o.item?G(r[0],r[1]+(o.iy??6),o.is||.8,I[o.item]?I[o.item]():o.item):''}</g></g>`}
/* wall texture: a few outlined stones, not a grid */
const stones=(x,y,w,h,a,b,seed=1)=>{let o='',r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let yy=y+4;yy<y+h-12;yy+=17){for(let xx=x+3+rnd()*18;xx<x+w-20;xx+=24+rnd()*18){if(rnd()<.42){const ww=Math.min(16+rnd()*14,x+w-xx-3);o+=R(xx.toFixed(1),yy,ww.toFixed(1),12,rnd()<.5?a:b,2.500,`opacity="${(.25+rnd()*.4).toFixed(2)}"`)}}}return o};
const win=(x,y,w,h,o={})=>`<g ${o.id?`data-o="${o.id}"`:''}>${D(`M${x} ${y+h}v${-h+w/2}a${w/2} ${w/2} 0 0 1 ${w} 0v${h-w/2}z`,o.lit?'#ffcf6b':'#2b4a68')}${o.lit?D(`M${x} ${y+h}v${-h+w/2}a${w/2} ${w/2} 0 0 1 ${w/2} ${-w/2}z`,'#ffe6a4'):D(`M${x+4} ${y+h-3}v${-h+w/2+5}l${w*.4}-9z`,'#4f7ea0')}${S(`M${x+w/2} ${y}v${h}M${x} ${y+h*.55}h${w}`,'#0f6d75',2.500)}${D(`M${x-15} ${y+h}v${-h+8}l13 3v${h-11}zM${x+w+15} ${y+h}v${-h+8}l-13 3v${h-11}z`,'#17939b')}${S(`M${x-13} ${y+16}l9 1M${x-13} ${y+24}l9 1M${x-13} ${y+32}l9 1M${x+w+4} ${y+17}l9-1M${x+w+4} ${y+25}l9-1M${x+w+4} ${y+33}l9-1`,'#0b5f68',1.800)}${R(x-6,y+h,w+12,6,'#fff3d9',1)}</g>`;
function sky(lt,o){const [a,b]=LT[lt],n=lt=='night'||lt=='dusk';let s=`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".62" stop-color="${b}"/></linearGradient><radialGradient id="hl"><stop stop-color="#fff6b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe14d" stop-opacity=".5"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient><radialGradient id="gl"><stop stop-color="#ffd77a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>${R(-400,-500,1200,501,a)}${R(-400,0,1200,300,'url(#sk)')}`;
 if(lt=='night')for(let i=0,r=77;i<74;i++){r=(r*16807)%2147483647;const x=r%400;r=(r*16807)%2147483647;s+=E(x,r%300-150,(r%3)*.4+.5,(r%3)*.4+.5,'#fff',i%6==0?'class="tw"':'opacity=".7"')}
 if(lt=='day'||lt=='golden'||lt=='dawn'){const y=lt=='day'?52:lt=='golden'?112:128,x=lt=='golden'?232:178;s+=E(x,y,44,44,'#fff5c233')+E(x,y,24,24,lt=='day'?'#fff3b0':'#fff0c4')}
 if(n){const ph=((o.hd||8)-1)/29.5,x=196,y=62,r=19,w=Math.cos(ph*2*Math.PI)*r; /* Hebrew month day = the moon's age, seen from the northern half */
  const wax=ph<.5;s+=E(x,y,r,r,'#ffffff14')+D(`M${x} ${y-r}A${r} ${r} 0 0 ${wax?1:0} ${x} ${y+r}A${Math.abs(w).toFixed(1)} ${r} 0 0 ${(wax?(w>0?0:1):(w>0?1:0))} ${x} ${y-r}z`,'#fff4d2')}
 if(lt=='day')s+=`<g class="cl">${D('M40 74c8-14 26-12 30-2 12-4 22 4 20 12H32c-2-6 2-10 8-10zM236 34c6-10 20-9 24-1 10-3 17 3 15 9h-46c-1-5 2-8 7-8z','#fffc')}</g>`;
 return s}
function hill(lt,lit){const n=lt=='night'||lt=='dusk'||lt=='dawn',c=lt=='night'?['#2a3270','#39418a','#4a529c']:lt=='dusk'?['#8d5a7c','#a5698a','#c07f8c']:lt=='golden'?['#d8a27c','#e4b48b','#efc79c']:['#a9b9a8','#cdbf9c','#e3d2ab'];
 let s=D('M0 214c50-34 90-52 150-44 70 8 120-26 250-6v120H0z',c[0]),r=4242,k=0;const rn=()=>(r=(r*16807)%2147483647)/2147483647,W=[];
 for(let row=0;row<4;row++)for(let x=118+row*4;x<286;x+=15+rn()*5){const w=12+rn()*7,h=12+rn()*11,y=176+row*19+Math.sin(x/40)*6-h;s+=R(x.toFixed(1),y.toFixed(1),w.toFixed(1),(h+22).toFixed(1),c[1+(k++%2)]);if(rn()<.18)s+=D(`M${x.toFixed(1)} ${y.toFixed(1)}a${(w/2).toFixed(1)} ${(w/2).toFixed(1)} 0 0 1 ${w.toFixed(1)} 0z`,c[2]);W.push([x+w*.25,y+4],[x+w*.62,y+4])}
 /* windows light from the middle of the town outward: one for each word you know */
 W.sort((a,b)=>Math.hypot(a[0]-200,(a[1]-190)*2)-Math.hypot(b[0]-200,(b[1]-190)*2));
 const k_=window.PACK?Math.min(1,W.length/Object.keys(PACK.W).length):1;lit=[Math.ceil(lit[0]*k_),Math.ceil(lit[1]*k_)];
 for(const [i,[x,y]] of W.entries())s+=R(x.toFixed(1),y.toFixed(1),3.200,4.600,i<lit[1]?'#ffd34d':i<lit[0]?'#ffb668':n?'#1a2050':'#8a7a6a',1,i<lit[1]?'class="lw"':i<lit[0]?'opacity=".75"':'opacity=".5"');
 return s}
const tint=(lt)=>LT[lt][7]?R(-400,-500,1200,1030,LT[lt][6],0,`opacity="${LT[lt][7]}" style="mix-blend-mode:multiply" pointer-events="none"`)+(LT[lt][8]>.3?`<g pointer-events="none" opacity="${LT[lt][8]}">`:'<g>'):'<g>';
/* one string of lights, hooked to the corner of each house; every bulb hangs on the wire */
const lights=n=>{const a=[104,100],c=[197,152],b=[290,100],at=t=>[0,1].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*c[i]+t*t*b[i]);let s=S(`M${a}Q${c} ${b}`,'#3a2a3a',1.300)+E(...a,2.500,2.500,'#3a2a3a')+E(...b,2.500,2.500,'#3a2a3a');
 for(let i=0;i<8;i++){const [x,y]=at((i+1)/9).map(v=>+v.toFixed(1));s+=(n?E(x,y+5,11,11,'url(#gl)'):'')+R(x-1.500,y-.5,3,3,'#3a2a3a')+E(x,y+6,3.200,4.200,n?'#ffe79a':['#e0457b','#f0c23b','#17939b','#fff'][i%4])}return s};
function yard(st){const lt=st.light,[,,a,b,c,g,,,lamp]=LT[lt],n=lamp>.3;
 let s=sky(lt,st)+hill(lt,st.lit||[0,0]);
 s+=R(96,226,200,70,b)+stones(96,226,200,70,a,c,9)+R(92,221,208,8,a,2);
 /* left house: Dana */
 s+=D('M-400 84h512v216H-400z',a)+D('M88 84h24v216H88z',b)+stones(0,90,88,200,b,'#fff6',5)+R(-400,78,518,9,'#fff0d0',2)+win(30,108,30,50,{lit:n});
 s+=`<g data-o="door">${D('M34 300v-76a24 24 0 0 1 48 0v76z','#0b5f68')}${D('M38 300v-75a20 20 0 0 1 40 0v75z','#17939b')}${D('M58 205a20 20 0 0 1 20 20v75H58z','#107a83')}${S('M58 206v94M42 246h12M62 246h12','#0b5f68',2)}${E(54,262,2.500,2.500,'#f0c23b')}</g>`+S('M26 300v-78a32 32 0 0 1 64 0v78','#fff0d0',5);
 /* right house: Savta above, Yossi's shop below */
 s+=D('M282 52h518v250H282z',a)+D('M282 52h16v250h-16z',b)+stones(300,60,100,130,b,'#fff6',12)+R(276,46,524,9,'#fff0d0',2);
 s+=`<g data-o="window">${D('M318 160v-52a30 30 0 0 1 60 0v52z',n?'#ffcf6b':'#3a5a78')}${n?D('M322 158v-50a26 26 0 0 1 52 0v50z','#ffe2a0'):D('M322 158v-46l20-20 14 0-26 66z','#567f9d')}</g>`+`<g id="savtaWin"><clipPath id="wc"><path d="M318 160v-52a30 30 0 0 1 60 0v52z"/></clipPath><g clip-path="url(#wc)">${st.savta===0?'':person('savta',346,252,{half:1,s:.92,...st.pose?.savta})}</g></g>`;
 s+=S('M318 160v-52a30 30 0 0 1 60 0v52','#fff0d0',4)+R(308,158,82,8,'#c65a34',2)+[314,326,338,352,366,380].map((x,i)=>E(x,156,6,5,'#2e7d46')+E(x+(i%2?2:-2),152,3.500,3.500,i%2?'#e0307a':'#ff7bab')).join('');
 s+=R(300,222,100,80,n?'#8a5a2a':'#5a3b2a')+(n?R(300,222,100,80,'#ffcf6b',0,'opacity=".45"'):'')+[0,1,2,3,4].map(i=>D(`M${296+i*22} 206h22l${2} 24a11 8 0 0 1-22 0z`,i%2?'#fff7e6':'#d63f50')).join('')+R(312,186,72,18,'#1c6e78',3)+`<text x="348" y="199" text-anchor="middle" font-size="13" font-weight="800" fill="#fff7e6" font-family="Rubik">מכולת</text>`;
 s+=G(322,296,.62,I.bread())+G(356,296,.6,I.water())+G(384,296,.6,I.eggs());
 s+=lights(n);
 /* ground */
 s+=D('M-400 296h1200v230H-400z',g)+D('M-400 296h1200v7H-400z',c,'opacity=".35"');[[0,330,120],[140,326,90],[250,332,110],[60,362,130],[214,366,140],[-20,398,120],[126,402,150],[300,404,120],[40,438,150],[220,440,130]].forEach(([x,y,w],i)=>s+=D(`M${x} ${y}l${w} -3 6 ${18+i} ${-w-12} 5z`,i%2?a:b,'opacity=".45"'));
 /* lemon tree */
 s+=`<g data-o="tree">${D('M146 340c2-30-2-52 4-76h12c4 24 2 48 6 76z','#7b4a2b')}${D('M158 264h4c4 24 2 48 6 76h-10z','#5f3720')}${E(156,342,30,6,'#0003')}${D('M112 246c-8-26 10-44 28-42 8-18 38-16 42 2 20 0 30 22 20 40 2 20-20 28-34 22-14 10-34 6-38-4-12 0-18-8-18-18z','#2e7d46')}${D('M176 206c22 0 34 20 26 40 2 20-20 28-34 22-8 6-18 7-26 4 34-6 46-40 34-66z','#1f5d38')}${D('M122 230c4-14 16-18 24-14-10 2-16 8-18 18z','#58a765')}${[[128,250],[146,232],[168,248],[186,232],[158,264],[192,254]].map(([x,y])=>E(x,y,5.500,7,'#ffd83d')+E(x-1.500,y-2,2,2.500,'#fff3a8')).join('')}</g>`;
 s+=`<g data-o="flower">${G(262,330,.9,I.flower())}</g>`;
 s+=`<g data-o="chair" id="ch">${G(224,398,1.05,I.chair())}${st.dark?G(224,398,1,I.blanket()):''}</g>`;
 if(st.props?.table)s+=`<g data-o="table" id="tb">${G(322,404,1.150,I.table())}${D('M262 344h120l6 34c-10 6-20-4-30 2s-20-6-32 0-20-4-32 0-20-6-34 0z','#f3e9d6')}${D('M340 344h42l6 34c-10 6-20-4-30 2z','#d8c8ac')}${S('M264 368c40 6 80 4 122 0','#d7447a',2.500)}${st.dark?G(346,352,.9,I.basket()):''}</g>`;
 s+=`<g id="spots"></g><g id="cast"></g><g id="stuff"></g>`;
 s+=tint(lt)+(n?E(346,130,86,86,'url(#gl)','opacity=".55"')+E(350,262,90,60,'url(#gl)','opacity=".55"')+E(45,140,60,60,'url(#gl)','opacity=".4"')+(st.dark?E(150,400,120,90,'url(#gl)','opacity=".35"'):''):'')+'</g>';
 return s}
function gate(st){const lt=st.light,[,,a,b,c,g]=LT[lt];
 let s=sky(lt,st)+hill(lt,[0,0])+R(-400,70,1200,300,a)+D('M300 70h500v300H300z',b)+stones(0,76,110,280,b,'#fff6',3)+stones(300,76,96,280,a,c,8)+R(-400,62,1200,12,'#fff0d0',2)+D('M-400 360h1200v170H-400z',g)+[[20,384,130],[190,380,150],[60,420,150],[250,424,130]].map(([x,y,w],i)=>D(`M${x} ${y}l${w} -3 6 24 ${-w-12} 5z`,i%2?a:b,'opacity=".5"')).join('');
 s+=S('M106 362V202a94 94 0 0 1 188 0v160','#fff0d0',18)+S('M106 362V202a94 94 0 0 1 188 0v160',c,2);
 s+=D('M114 362V202a86 86 0 0 1 172 0v160z','#0b5f68')+D('M120 362V203a80 80 0 0 1 79 -80v239z','#17939b')+D('M201 362V123a80 80 0 0 1 79 80v159z','#128089');
 s+=[[128,220],[128,290],[209,220],[209,290]].map(([x,y])=>R(x,y,62,58,'#0f6d75',4)+R(x+5,y+5,52,48,'#1b9aa3',3)).join('')+S('M140 196q18-34 52-46M260 196q-18-34-52-46','#0f6d75',4)+`<g id="knocker">${E(186,262,8,8,'#c08e22')}<circle cx="186" cy="276" r="13" fill="none" stroke="#f0c23b" stroke-width="5"/></g>`+[150,176,224,250].map(x=>E(x,212,3,3,'#f0c23b')).join('');
 s+=D('M60 62c20 30 8 60 24 92s-6 60 10 86c-20-6-22-30-28-44-14-34 4-60-12-88-8-14-8-30 6-46z','#2e7d46')+[[64,84],[80,110],[60,128],[86,150],[70,176],[88,204],[74,226],[96,232],[54,98]].map(([x,y],i)=>E(x,y,8,7,i%2?'#e0307a':'#ff5c9a')+E(x-2,y-2,3,2.500,'#ffb3cf')).join('');
 s+=D('M320 62c40 10 60 6 84 20v-20z','#2e7d46')+[[330,70],[350,78],[372,74],[392,88],[384,70]].map(([x,y],i)=>E(x,y,8,7,i%2?'#e0307a':'#ff5c9a')).join('');
 s+=R(312,226,46,30,'#1f5fa8',4)+R(315,229,40,24,'#fff7e6',2)+`<text x="335" y="246" text-anchor="middle" font-size="14" font-weight="800" fill="#1f5fa8" font-family="Rubik">חצר</text>`;
 s+=`<g id="cast"></g><g id="stuff"></g>`+tint(lt)+'</g>';return s}
function shop(st){const lt=st.light,n=lt!='day'&&lt!='golden';
 let s=`<defs><radialGradient id="hl"><stop stop-color="#fff6b0" stop-opacity=".95"/><stop offset=".45" stop-color="#ffe14d" stop-opacity=".5"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient></defs>`+R(-400,-500,1200,960,'#155560')+R(-400,0,1200,460,'#1c6e78')+R(0,-6,400,8,'#d99a52')+[40,120,200,280,360].map((x,i)=>S(`M${x} -500v${466+i%2*10}`,'#0c3b42',1.5)+E(x,-22+i%2*10,9,12,['#d63f50','#f0c23b','#e07a4a'][i%3])).join('')+R(0,30,400,300,'#2a8791');
 [[70],[150],[230]].forEach(([y],i)=>s+=R(14,y+8,372,9,'#d99a52',2)+R(14,y+17,372,6,'#a86c30')+R(14,y-52,372,60,'#1f7480'));
 s+=R(6,16,10,300,'#b87a3c')+R(384,16,10,300,'#96602b');
 /* upper shelf */
 const tin=(x,y,c,h=30)=>R(x,y-h,20,h,c,2)+R(x+13,y-h,7,h,'#0002')+R(x,y-h+8,20,9,'#fff8');
 s+='<g data-o="cans">';for(let i=0;i<8;i++)s+=tin(26+i*22,78,['#d63f50','#f0c23b','#e07a4a','#8b4a9c'][i%4],26+(i%3)*5);s+='</g><g data-o="oranges">'+R(212,44,160,36,'transparent');
 for(let i=0;i<7;i++)s+=E(222+i*22,68,9,10,'#e98a2e')+E(219+i*22,65,3,3,'#ffc57c');s+='</g>';
 s+=`<g data-o="water">${G(48,158,.92,I.water())}${G(74,158,.92,I.water())}</g><g data-o="coffee">${G(130,158,.9,R(-15,-42,30,42,'#5a2f1c',3)+R(4,-42,11,42,'#42200f',3)+R(-11,-32,22,18,'#f0c23b',2)+`<text y="-19" text-anchor="middle" font-size="10" font-weight="800" fill="#5a2f1c" font-family="Rubik">קפה</text>`)}</g>`;
 s+=`<g data-o="tea">${G(182,158,.9,R(-18,-28,36,28,'#2e7d46',2)+R(-18,-28,36,8,'#58a765')+`<text y="-7" text-anchor="middle" font-size="11" font-weight="800" fill="#fff7e6" font-family="Rubik">תה</text>`)}</g><g data-o="sugar">${G(238,158,.9,R(-14,-34,28,34,'#fff',3)+R(5,-34,9,34,'#d9e0ea',3)+`<text y="-13" text-anchor="middle" font-size="10" font-weight="800" fill="#d7447a" font-family="Rubik">סוכר</text>`)}</g>`;
 s+=`<g data-o="milk">${R(296,112,76,46,'#0d4a53',3)} ${S('M300 158h68','#bfe3e6',2)}<g fill="none" stroke="#8fd3ea" stroke-width="1.500" stroke-dasharray="3 3" opacity=".8"><path d="M306 156v-22l4-8h10l4 8v22zM346 156v-22l4-8h10l4 8v22z"/></g><text x="335" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#8fd3ea" font-family="Rubik">חלב</text></g>`;
 s+='<g data-o="cans">';for(let i=0;i<5;i++)s+=tin(24+i*22,238,['#17939b','#fff7e6','#e0457b'][i%3],30);s+='</g>';
 /* counter */
 s+=E(205,322,190,14,'#0003')+`<g id="cast0"></g>`+R(-400,318,1200,14,'#e0a45c')+D('M-400 332h1200v74H-400z','#b5733a')+[0,1,2,3,4,5,6].map(i=>R(8+i*57,340,48,58,'#a4632d',3)).join('');
 s+=`<g data-o="bread">${G(56,320,1.05,I.bread())}${G(92,320,.9,I.bread())}</g><g data-o="eggs" id="eggsO">${G(158,320,1,I.eggs())}</g>`;
 s+='<g data-o="kupa">'+R(330,284,52,34,'#6c748b',4)+R(335,289,28,12,'#bfe3d0',2)+[0,1,2].map(i=>R(336+i*14,305,10,7,'#d6dfe8',1)).join('')+'</g>';
 s+=D('M-400 406h1200v120H-400z','#d9c3a0')+[0,1,2,3,4].map(i=>D(`M${i*90-20} 406h44l-44 120h-66z`,'#c9ae86')).join('');
 s+=`<g id="cast"></g><g id="stuff"></g>`+tint(n?'dusk':'day')+(n?E(200,60,210,120,'url(#gl)','opacity=".6"'):'')+'</g>';return s}
function kitchen(st){const lt=st.light,n=LT[lt][8]>.3,F=st.fri;
 let s=R(-400,-500,1200,960,n?'#e6b985':'#f6e0bb')+D('M300 -500h500v820H300z',n?'#cf9d70':'#e8cb9c');
 /* window with the real sky and the town */
 s+=`<svg overflow="hidden" x="40" y="34" width="126" height="150" viewBox="110 40 180 214" preserveAspectRatio="xMidYMid slice">${sky(lt,st)}${hill(lt,st.lit||[0,0])}</svg>`+`<g data-o="window">${R(34,28,138,162,'transparent')}${S('M40 34h126v150H40zM103 34v150M40 108h126','#17939b',7)}</g>`+R(28,184,150,9,'#fff7e6',2)+`<g data-o="flower" id="flw">${G(142,184,.8,I.flower())}</g>`;
 s+=D('M26 26c30 18 24 70 8 104V26zM180 26c-30 18-24 70-8 104V26z','#e0457b')+D('M34 26c12 24 10 60 0 90V26zM172 26c-12 24-10 60 0 90V26z','#b93062')+S('M20 25h166','#7b4a2b',5);
 /* shelf and tiles */
 s+=R(240,70,140,8,'#7b4a2b',2)+R(240,78,140,4,'#5f3720')+[[256,'#17939b'],[282,'#f0c23b'],[308,'#d7447a'],[334,'#17939b'],[360,'#f0c23b']].map(([x,c],i)=>i%2?G(x,70,.62,`${D('M-16-30c0-14 32-14 32 0v30h-32z',c)}${D('M6-40c6 2 10 5 10 10v30h-10z','#0002')}`):`<circle cx="${x}" cy="56" r="13" fill="#fff7e6"/><circle cx="${x}" cy="56" r="8" fill="${c}"/>`).join('');
 for(let i=0;i<14;i++)s+=R(i*30-6,206,30,28,'#fff7e6',0,'stroke="#d8c8ac" stroke-width="1"')+D(`M${i*30+9} 210l8 10-8 10-8-10z`,i%2?'#1f87b8':'#17939b')+E(i*30+9,220,2.500,2.500,'#f0c23b');
 s+=D('M-400 380h1200v140H-400z','#c98d5f')+[0,1,2,3,4,5,6,7,8].map(r=>[0,1,2,3,4,5,6,7].map(k=>(r+k)%2?R(k*54-10,380+r*15,54,15,'#b87a4c'):'').join('')).join('');
 s+=`<g id="cast"></g>`;
 s+=`<g data-o="chair" id="ch">${G(66,440,1.250,I.chair())}</g><g id="cast1"></g>`;
 const cl=F?['#fffdf6','#e2dcd0','#c9b26a']:['#f3e9d6','#d8c8ac','#d7447a'];
 s+=`<g data-o="table" id="tb">${E(226,448,150,8,'#0003')}${R(110,350,10,96,'#7b4a2b',2)}${R(330,350,10,96,'#5f3720',2)}${D('M96 326h262l22 28H76z',cl[0])}${D('M76 354h304v44c-14 8-28-4-42 2s-28-6-42 0-28-6-42 0-28-6-42 0-28-6-42 0-28-6-42 0-32 4-52-4z',cl[0])}${D('M290 354h90v44c-14 8-28-4-42 2s-28-6-42 0z',cl[1])}${S('M78 384c100 8 200 8 300 0',cl[2],4)}${D('M76 354h304v5H76z','#0001')}</g>`;
 if(!F)s+=`<g data-o="coffee">${G(150,346,.95,I.coffee())}</g><g data-o="tea">${G(208,347,.95,I.tea())}</g><g data-o="sugar">${G(262,346,.85,I.sugar())}</g>`;
 s+=`<g id="stuff"></g>`+tint(lt)+(n?E(226,250,210,190,'url(#gl)','opacity=".5"'):'')+'</g>';return s}
window.ART={sky,hill,tint,stones,win,LT,I,mug,palm,candle,person,yard,gate,shop,kitchen,G,E,R,D,S,PP};
}
