/* The ADAPT mark and everywhere it appears. The game asks this file what to draw; nothing here changes how a scene plays.
   spots: scene id -> place -> svg drawn into that background. worn: on a person's shirt. item: on a thing that can be picked up.
   Never in: holy sites, war and shelter scenes, the clinic, Shabbat. */
{
const A=window.ART,{G,R,E,S,D}=A;
/* the official interim mark, 100 x 100, drawn from its middle */
const mark=(x,y,h,dark)=>{const [a,sh,o,t]=dark?['#fff','#06669C',.16,'#06669C']:['#06669C','#0B2433',.28,'#fff'],k=h/88;return`<g transform="translate(${x} ${y}) scale(${k}) translate(-50 -50)"><polygon points="4,94 50,6 96,94" fill="${a}"/><polygon points="50,6 68.8,42 65,39.5 60,47 55.5,38.5 43.5,38.5 39,47 35,40 31.2,42" fill="#E8692A"/><polygon points="50,6 96,94 50,94" fill="${sh}" fill-opacity="${o}"/><polyline points="28,86 70,76 34,64 64,56 49,51 49.5,31" fill="none" stroke="${t}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`};
const word=(x,y,z,c,an='start')=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="800" letter-spacing="${z*.06}" text-anchor="${an}" fill="${c}" font-family="Jost,Rubik,sans-serif">ADAPT</text>`;
/* one thing to find: a generous invisible target around the mark */
const mk=(s,x,y,r=26)=>`<g class="mk" data-mk="1">${s}<circle cx="${x}" cy="${y}" r="${r}" fill="transparent"/></g>`;
const banner=(x,y,w,h)=>mk(R(x,y,w,h,'#0A1622',4)+mark(x+h*.62,y+h/2,h*.72,1)+word(x+h*1.12,y+h*.66,h*.44,'#fff'),x+w/2,y+h/2,Math.max(26,w/2));
const poster=(x,y,w,h)=>mk(R(x-3,y-3,w+6,h+6,'#5a6470',4)+R(x,y,w,h,'#fff',2)+mark(x+w/2,y+h*.4,w*.62)+word(x+w/2,y+h*.86,w*.24,'#0A1622','middle'),x+w/2,y+h/2,w*.7);
const bottle=(x,y)=>mk(E(x,y,12,3,'#0002')+R(x-9,y-40,18,40,'#06669C',5)+R(x-6,y-48,12,9,'#0A1622',3)+R(x-9,y-30,18,20,'#fff')+mark(x,y-20,15),x,y-22,24);
const spots={
 landing:{taxi:()=>mk(S('M200 62v36','#3a3d49',2)+R(182,98,36,36,'#fff',7)+mark(200,116,26),200,116)},
 bus:{stop:()=>poster(57,202,38,54),busin:()=>mk(R(148,226,42,24,'#0A1622',4)+mark(169,238,18,1),169,238)},
 morning:{kitchen:()=>bottle(66,185)},
 evening:{kitchen:()=>R(346,96,120,284,'#eef2f5',8)+R(346,196,120,4,'#c3ccd4')+S('M354 150v30M354 212v40','#9aa6b2',4)+mk(R(364,118,30,30,'#fff',5,'stroke="#d5dde3" stroke-width="1.5"')+mark(379,133,22),379,133,22)},
 gym:{gym:()=>banner(268,104,100,34)},
 pads:{gym:()=>`<g transform="translate(200 418) scale(1 .5)">${mk(mark(0,0,46,1),0,0,46)}</g>`},
 bars:{park:()=>banner(212,212,116,38)},
 hike:{trail:p=>p?.top?mk(mark(350,250,24,1),350,250,24):S('M262 386v-58','#8a5a2a',6)+mk(R(240,300,44,36,'#c98a4a',4)+mark(262,318,27,1),262,318,24)},
 jday:{staff:()=>mk(G(236,376,1.1,A.mug('#fff','coffee',0))+mark(235,361,15),235,360,24)},
 j_shop:{store:()=>`<g transform="translate(-40 -4)">`+S('M326 192v12M308 212q18-16 36 0','#8a93a8',3)+mk(D('M296 214l18-7q12 8 24 0l18 7 10 20-14 6-4-7v40h-44v-40l-4 7-14-6z','#0A1622')+mark(326,246,24,1),326,240,30)+'</g>'},
 j_guard:{mall:()=>poster(302,170,44,66)},
 climb:{wall:p=>p?.top?banner(22,150,122,40):''},
};
const worn={gym:'ron',park:'noam'};
const item={landing:{case_green:mk(mark(0,-20,18,1),0,-20,20)},morning:{bag:mk(mark(0,-18,16,1),0,-18,20)},bike:{bike:mk(R(4,-64,20,19,'#fff',4,'stroke="#cfd8e0" stroke-width="1"')+mark(14,-54,14),14,-54,18)}};
const WEB='https://adaptbeyondpain.com',YT='https://www.youtube.com/@AdaptBeyondPain',lk=(u,t,c='')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const svg=(w,dark)=>`<svg class="amk" viewBox="0 0 100 100" width="${w}" height="${w}" aria-hidden="true">${mark(50,50,88,dark)}</svg>`;
/* chapters that end on Shabbat or in a shelter: the line waits for the courtyard instead */
const hush={friday:1,fields:1,shelter:1};
window.BRAND={hush,mark,svg,worn,has:id=>!!spots[id]||!!worn[id]||!!item[id],
 at:(id,set,props)=>spots[id]?.[set]?.(props)||'',
 shirt:(x,y,h,kid)=>mk(mark(x+(kid?0:9),y-h+(kid?66:76),kid?15:15,1),x,y-h+72,24),
 thing:(id,k)=>item[id]?.[k]||'',
 /* the full card: Settings and the end of the story only */
 card:()=>`<aside class="spon" aria-label="Brought to you by ADAPT Beyond Pain"><p class="sm m">Brought to you by</p><div class="lock">${svg(40)}<div><b>ADAPT</b><span>Beyond Pain</span></div></div><p>Keep doing what you love, unlimited by pain.</p><div class="row">${lk(WEB,'Visit the website','btn q')}${lk(YT,'Watch on YouTube','btn q')}</div></aside>`,
 /* one quiet line: after a chapter */
 line:()=>`<p class="sline">${svg(24)}<span>Habayta is brought to you by ${lk(WEB,'ADAPT Beyond Pain')}</span></p>`,
 foot:()=>`<p class="sline ft">${svg(20)}<span>Brought to you by ADAPT</span></p>`};
}
