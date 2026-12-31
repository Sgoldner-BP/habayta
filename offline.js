/* Public version only. Saves every sound on the device in the background, so the whole game works without internet.
   Sounds are never played for this, only stored. They sit in their own store, so an update to the game doesn't download them again.
   One job runs at a time: starting, pausing or losing the connection ends the old job at once, and the scene being played always goes first. */
{
const VC='habayta-voices',LS='habayta.offline',$=s=>document.querySelector(s),nap=(ms,S)=>new Promise(r=>{const t=setTimeout(r,ms);S?.addEventListener('abort',()=>{clearTimeout(t);r()},{once:true})});
const can='serviceWorker'in navigator&&'caches'in window&&window.isSecureContext,net=navigator.connection,F=window.fetch.bind(window);
let have=0,all=0,st='check',core=false,job=null;/* check, wait (metered, needs a tap), going, paused, offline, full, trouble, done */
const get=()=>{try{return localStorage.getItem(LS)}catch{return null}},put=v=>{try{v?localStorage.setItem(LS,v):localStorage.removeItem(LS)}catch{}};
const metered=()=>!!net&&(net.saveData||net.type=='cellular');
/* the game's own sounds: while it's fetching any, the background job stands aside */
let pend=0,last=0;const held=new Set,busy=()=>pend>0||Date.now()-last<1200;
if(can)window.fetch=(u,o)=>{if(!/voices\/\d+\.mp3/.test(String(u?.url||u)))return F(u,o);pend++;last=Date.now();held.forEach(a=>a.abort());const end=()=>{pend--;last=Date.now()};return F(u,o).then(r=>{r.clone().arrayBuffer().then(end,end);return r},e=>{end();throw e})};
const pct=()=>all?Math.min(99,Math.floor(have/all*100)):0,ready=()=>st=='done'&&core;
const TXT={check:()=>'Checking what\'s saved on this device.',wait:()=>`Save every sound on this device (about 46 MB), so you can play anywhere. ${net?.saveData?'Data Saver is on':'You\'re on mobile data'}, so it\'s waiting for you.`,going:()=>`Saving sounds so you can play without internet: ${pct()}%. You can keep playing.`,paused:()=>`Paused at ${pct()}%. Until it's finished, some scenes will have missing sounds without internet.`,offline:()=>`You're offline. ${pct()}% of the sounds are saved, and the rest will download when you're back online.`,full:()=>`There wasn't enough room on this device. ${pct()}% of the sounds are saved. Free up some space, then try again.`,trouble:()=>`The download stopped at ${pct()}%. Check your connection, then try again.`,done:()=>core?'Ready. The whole game works without internet on this device.':'The sounds are saved. Finishing up.'};
const BTN={wait:['go','Download now'],going:['stop','Pause'],paused:['go','Continue'],full:['go','Try again'],trouble:['go','Try again']};
const LINE={check:()=>'',going:()=>`Saving sounds to play without internet: ${pct()}%`,offline:()=>'You\'re offline. Some sounds may be missing.',done:()=>''},line=()=>(LINE[st]||(()=>'Not all sounds are saved for playing without internet. Settings has the download.'))();
const btn=()=>BTN[st]?`<button class="btn q" data-off="${BTN[st][0]}">${BTN[st][1]}</button>`:'';
/* only the words change while it counts, so the button stays put under a finger */
const set=(e,t)=>{if(e&&e.textContent!=t)e.textContent=t};let said='check';
const show=()=>{set($('#offt'),TXT[st]());const b=$('#offb');if(b&&b.dataset.k!=st){const f=b.contains(document.activeElement);b.dataset.k=st;b.innerHTML=btn();if(f)b.querySelector('button')?.focus()}
 const l=$('#offl');if(l)set(l,line())
 const k=st+(st=='done'?core:'');if(k!=said){said=k;if(!['check','going'].includes(st)&&!(st=='done'&&!core))set($('#offs'),TXT[st]())}};
const to=s=>{st=s;show()},stop=s=>{job?.abort();job=null;to(s)};
const count=async c=>new Set((await c.keys()).map(r=>r.url)),url=n=>new URL('voices/'+n+'.mp3',location.href).href;
async function go(){if(!can)return;job?.abort();const J=job=new AbortController,S=J.signal,off=()=>S.aborted;try{
 let list=null;for(let i=0;!list;i++){try{const r=await F('voices/index.json',{signal:S});if(!r.ok)throw 0;list=Object.keys(await r.json())}catch{if(off())return;if(!navigator.onLine)return stop('offline');if(i>4)return stop('trouble');await nap(2500*(i+1),S);if(off())return}}
 const c=await caches.open(VC);let got=await count(c);if(off())return;all=list.length;have=list.filter(n=>got.has(url(n))).length;
 if(have==all){put(null);return stop('done')}
 if(get()=='paused')return stop('paused');if(metered()&&get()!='go')return stop('wait');if(!navigator.onLine)return stop('offline');
 to('going');
 const work=async()=>{got=await count(c);let left=list.filter(n=>!got.has(url(n))),bad=0;have=all-left.length;show();
  const one=async()=>{while(left.length&&!off()){if(busy()){await nap(250,S);continue}const n=left.shift(),A=new AbortController,x=()=>A.abort(),k=setTimeout(()=>{A.slow=1;A.abort()},60000);S.addEventListener('abort',x);held.add(A);let b=null;try{const r=await F(url(n)+'?bg',{signal:A.signal,priority:'low'});if(r.status!=200)throw 0;b=await r.arrayBuffer()}catch{left.push(n);if(off())return;if(!navigator.onLine)return stop('offline');if(!A.signal.aborted||A.slow){if(++bad>7)return stop('trouble');await nap(1200*bad,S)}}finally{clearTimeout(k);held.delete(A);S.removeEventListener('abort',x)}
   if(b){try{await c.put(url(n),new Response(b,{headers:{'content-type':'audio/mpeg'}}))}catch{if(!off())stop('full');return}if(off())return;have++;bad=0;show()}}};
  await Promise.all([one(),one()])};
 if(navigator.locks){const t=setInterval(async()=>{if(off())return clearInterval(t);const g=await count(c);if(!off()){have=list.filter(n=>g.has(url(n))).length;show()}},2000);try{await navigator.locks.request(VC,{signal:S},async()=>{clearInterval(t);await work()})}finally{clearInterval(t)}}else await work();
 if(off())return;got=await count(c);have=list.filter(n=>got.has(url(n))).length;if(have==all){put(null);stop('done')}else stop('trouble')
 }catch{if(!off())stop('trouble')}}
if(can){
 const s=document.createElement('p');s.id='offs';s.setAttribute('role','status');s.className='offs';document.body.append(s);
 navigator.serviceWorker.ready.then(()=>{core=true;show()});
 addEventListener('online',()=>{if(st!='done'&&st!='going')go()});addEventListener('offline',()=>{if(['going','check','trouble'].includes(st))stop('offline')});
 net?.addEventListener?.('change',()=>{if(st=='going'&&metered()&&get()!='go')stop('wait');else if(st=='wait'&&!metered())go()});
 addEventListener('click',e=>{const b=e.target.closest?.('[data-off]');if(!b)return;if(b.dataset.off=='stop'){put('paused');stop('paused')}else{put(metered()?'go':null);to('check');go()}});
 addEventListener('load',()=>setTimeout(()=>{navigator.storage?.persist?.().catch(()=>{});go()},2500));
}
window.OFFLINE={html:()=>can?`<h3>Play without internet</h3><p class="m sm" id="offt" aria-live="off">${TXT[st]()}</p><div id="offb" data-k="${st}">${btn()}</div>`:'',line:()=>can?`<p class="sline offl${ready()?' none':''}" id="offl" aria-live="off">${line()}</p>`:'',get state(){return{st,have,all,core}}};
}
