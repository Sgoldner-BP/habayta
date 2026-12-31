/* Sound: the device's own voice for the pack's language. Where a real recording exists (clips.js) it is played instead. Nothing here may block the game. */
{
const P=window.PACK,sy=window.speechSynthesis;let vs=[],cur=null,wd=0,tok=0,ac=null,fails=0,okOnce=false,pend=null,unl=false;
const norm=l=>(l||'').toLowerCase().replace('_','-').split('-')[0];
/* devices can hold several voices for one language; the downloaded ones sound better than the small built-in one */
const fine=v=>{const s=(v.name+' '+v.voiceURI).toLowerCase();return /premium/.test(s)?4:/enhanced|natural|neural/.test(s)?3:/google|online|siri/.test(s)?2:/compact|eloquence|espeak/.test(s)?0:1};
const load=()=>{const n=vs.length;try{vs=(sy?.getVoices()||[]).filter(v=>P.alt.includes(norm(v.lang))).sort((a,b)=>fine(b)-fine(a))}catch{vs=[]}if(vs.length!=n)window.dispatchEvent(new Event('voices'))};
load();try{sy?.addEventListener?.('voiceschanged',load)}catch{}for(let i=1;i<13;i++)setTimeout(()=>vs.length||load(),i*250);
/* plain (unpointed) spelling for the voice and for the no-vowels setting */
const FIX=[['יפי','יופי'],['בקר','בוקר'],['שתים','שתיים'],['סכר','סוכר'],['כסא','כיסא'],['שלחן','שולחן'],['עכשו','עכשיו'],['ספור','סיפור'],['נעם','נועם']];
/* a line that mixes in English is read in two voices, one stretch at a time */
const parts=t=>{const o=[];for(const w of t.split(' ')){const en=/\/en\b/.test(w);o.length&&o.at(-1)[0]==en?o.at(-1)[1]+=' '+w:o.push([en,w])}return o};
const plain=s=>{let t=s.replace(/[\u0591-\u05C7]/g,'').replace(/\/[\w-]+/g,'');for(const [a,b] of FIX)t=t.replace(new RegExp('(^|[\\s״])([והבל]?)'+a+'(?=[\\s.,!?…״]|$)','g'),'$1$2'+b);return t};
const bare=s=>s.replace(/\/[\w-]+/g,'');
/* one player for recordings. An <audio> element keeps the pitch when slowed and ignores the phone's silent switch; plain Web Audio is the fallback */
let au=null,src=null;
const pace=o=>Math.max(.5,Math.min(1.3,A.rate/.85*(o.slow?.72:o.fast?1.25:1)));
const hush=()=>{try{au&&!au.paused&&au.pause()}catch{}try{src?.stop()}catch{}src=null};
const spin=(c,r,my,end)=>new Promise(ok=>{let fin=false;const done=v=>{if(!fin){fin=true;ok(v)}};let w1=false;const web=async()=>{if(w1)return;w1=true;if(my!=tok)return done(true);try{if(au){au.onerror=au.onended=null;au.pause()}ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,500))]);if(my!=tok)return done(true);if(ac.state!='running')return done(false);if(!c.pcm){const d=await ac.decodeAudioData(c.raw.slice(0));c.pcm=d.getChannelData(0);c.sr=d.sampleRate;if(my!=tok)return done(true)}const b=ac.createBuffer(1,c.pcm.length,c.sr);b.copyToChannel(c.pcm,0);const n=src=ac.createBufferSource();n.buffer=b;n.playbackRate.value=r;n.connect(ac.destination);n.onended=()=>end();n.start();done(true)}catch{done(false)}};
 setTimeout(()=>{if(!fin&&my==tok)web()},1500);
 try{au=au||new Audio();au.onended=()=>{if(my==tok)end()};au.onerror=()=>{if(my==tok)fin?end():web()};au.src=c.url;au.playbackRate=au.defaultPlaybackRate=r;au.preservesPitch=au.webkitPreservesPitch=true;const p=au.play();p?.then?p.then(()=>done(true),()=>my==tok?web():done(true)):done(true)}catch{web()}});
const A={
 has:()=>vs.length>0,name:()=>vs[0]?.name||'',best:()=>vs[0]?fine(vs[0])>1:false,supported:()=>!!sy,plain,bare,ok:()=>okOnce,mode:'plain',rate:.85,quiet:false,
 real:true,
 est:(t,r,who)=>{if(who&&A.role)who=A.role(who);const c=who&&(A.real||!vs.length)&&A.clips?.ready(t,who);return c?c.dur*1000/Math.max(.5,Math.min(1.3,(r||.85)/.85)):520+plain(t).length*88/(r||.85)},
 stop(){tok++;clearTimeout(wd);hush();try{if(sy&&cur&&(sy.speaking||sy.pending))sy.cancel()}catch{}cur=null;const e=pend;pend=null;e?.()},
 /* iPhones only let a page speak after it has spoken inside a tap once */
 unlock(){if(unl)return;unl=true;try{au=au||new Audio();au.src=A.clips.blank();au.play()?.catch?.(()=>{})}catch{}if(!sy)return;try{if(!sy.speaking){const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.lang=P.voice;sy.speak(u)}}catch{}},
 /* say(tokens, person, {slow}) resolves when done, by the event or by the clock, whichever comes first */
 say(t,who,o={}){who=A.role?A.role(who):who;A.stop();const my=tok,p=P.P[who]||P.P.you,rate=Math.max(.5,Math.min(1.15,A.rate*p.rate*(o.slow?.72:o.fast?1.35:1))),dur=A.est(t,rate);
  return new Promise(res=>{let done=false;const end=()=>{if(done)return;done=true;if(pend==end){pend=null;clearTimeout(wd)}res(my==tok)};pend=end;if(!vs.length)load();
   const use=!o.phone&&(o.only||!A.quiet&&(A.real||!vs.length));if(use&&!vs.length&&!o._w&&A.clips?.pending?.()&&!A.clips.find(t,who)){A.clips.waitList().then(()=>{if(my!=tok||done)return;pend=null;done=true;A.say(t,who,{...o,_w:1}).then(res)});return}const k=use&&A.clips?.find(t,who),phone=()=>{if(my!=tok||done)return;clearTimeout(wd);if(o.only)return end();
   if(A.quiet||!vs.length||!sy){if(k&&!A.quiet)fails++;wd=setTimeout(end,Math.min(dur,2600));return}
   if(/\/en\b/.test(t)){try{const ps=parts(t);cur=window.__u=ps;okOnce=true;wd=setTimeout(end,dur*2+2500);ps.forEach(([en,w],i)=>{const u=new SpeechSynthesisUtterance(plain(w));ps[i].u=u;u.lang=en?'en-US':P.voice;if(!en)u.voice=vs[0];u.rate=en?1:rate;u.pitch=1+(p.pitch-1)*.35;if(i==ps.length-1){u.onend=()=>setTimeout(end,120);u.onerror=end}sy.speak(u)})}catch{wd=setTimeout(end,dur)}return}
   try{const u=new SpeechSynthesisUtterance(A.mode=='pointed'?bare(t):plain(t).replace('היה היה','הָיֹה היה'));cur=window.__u=u;u.lang=P.voice;u.voice=vs[0];u.rate=rate;u.pitch=1+(p.pitch-1)*.35;
    u.onstart=()=>{okOnce=true;fails=0};u.onend=()=>setTimeout(end,120);u.onerror=()=>{if(my==tok)fails++;end()};wd=setTimeout(()=>{if(!okOnce)fails++;end()},dur*1.9+1800);sy.speak(u)}catch{fails++;wd=setTimeout(end,dur)}};
   if(!k||!o.only&&vs.length&&A.clips.stalled(k))return phone();
   let late=false;const g=setTimeout(()=>{late=true;phone()},o.only||!vs.length?8000:1800);A.clips.get(k).then(async c=>{clearTimeout(g);if(late||my!=tok||done)return;const r=pace(o);if(c)wd=setTimeout(end,c.dur*1000/r+5000);if(!c||!await spin(c,r,my,()=>setTimeout(end,120)))return phone();fails=0})})},
 trouble:()=>fails>1&&!okOnce,
 fx(k){if(A.quiet)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!='running')ac.resume();const t=ac.currentTime,n=(f,d,g,ty='sine',at=0,f2)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+at+d);a.gain.setValueAtTime(g,t+at);a.gain.exponentialRampToValueAtTime(.0005,t+at+d);o.connect(a).connect(ac.destination);o.start(t+at);o.stop(t+at+d)};
  ({tap:()=>n(520,.07,.05,'triangle'),knock:()=>[0,.17,.34].forEach(a=>n(150,.11,.35,'triangle',a,70)),good:()=>{n(660,.16,.06);n(990,.26,.05,'sine',.09)},light:()=>{n(880,.3,.05);n(1320,.5,.04,'sine',.1);n(1760,.7,.025,'sine',.2)},soft:()=>n(300,.16,.05,'sine',0,220),pour:()=>{for(let i=0;i<7;i++)n(300+i*45,.09,.03,'sine',i*.07)},clink:()=>{n(2100,.18,.04);n(2700,.12,.03,'sine',.03)}}[k]||(()=>{}))()}catch{}},
 /* optional: let a neighbor hear you, where the browser can listen */
 rec(){const C=window.SpeechRecognition||window.webkitSpeechRecognition;return C&&!A.recOff?C:null},
 listen(cb){const C=A.rec();if(!C)return null;let r;try{r=new C();r.lang=P.voice;r.continuous=false;r.interimResults=false;r.maxAlternatives=5;let fin=false;const f=x=>{if(!fin){fin=true;clearTimeout(w);cb(x)}};const w=setTimeout(()=>{try{r.abort()}catch{}A.recOff=true;f(null)},8000);r.onresult=e=>f([...e.results[0]].map(a=>a.transcript));r.onerror=e=>{if(/not-allowed|service|audio/.test(e.error))A.recOff=true;f(null)};r.onend=()=>setTimeout(()=>f(null),200);r.start();return r}catch{A.recOff=true;cb(null);return null}}
};
window.VOICE=A;
}
