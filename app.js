D.forEach(d=>{d.W=d.w.split(";").map(x=>x.split("="));d.S=d.s.split(";").map(x=>x.split("="))});
const $=s=>document.querySelector(s),cur=()=>D[day];
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const norm=s=>s.toLowerCase().replace(/ß/g,"ss").replace(/ä|ae/g,"a").replace(/ö|oe/g,"o").replace(/ü|ue/g,"u").replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();
let day=0,tab="learn",done={};
try{done=JSON.parse(localStorage.getItem("dA1")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("dA1",JSON.stringify(done))}catch(e){}};
const note=t=>{const e=$("#st");if(e)e.textContent=t};
function say(t){try{if(!window.speechSynthesis){note("Audio is not supported in this view. Open this page in Chrome or Safari.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="de-DE";u.rate=.85;const vs=speechSynthesis.getVoices(),v=vs.find(x=>x.lang&&x.lang.startsWith("de"));if(v)u.voice=v;else if(vs.length)note("No German voice found. Install German text-to-speech in your phone settings.");u.onerror=()=>note("Audio failed. Check volume and silent mode, or open this page in Chrome or Safari.");speechSynthesis.speak(u)}catch(e){note("Audio failed in this view. Open this page in Chrome or Safari.")}}
const sw=i=>say(cur().W[i][0]),ss=i=>say(cur().S[i][0]);
function go(i){day=i;tab="learn";R()}
function tb(t){tab=t;R()}
function fin(){done[day]=!done[day];if(!done[day])delete done[day];save();R()}
function chk(m,i){const x=cur().S[i],v=$("#i"+m+i).value,ok=norm(v)==norm(x[0]);$("#r"+m+i).innerHTML=ok?"<span class=ok>✅ Correct</span>":"<span class=bad>❌ Answer:</span> "+esc(x[0])}
async function mt(){const o=$("#mt");try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){o.textContent="This browser or view cannot use a microphone. Open the page in Chrome.";return}const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());o.textContent="Microphone works ✅"}catch(e){o.textContent="Microphone error: "+e.name+" (NotAllowedError = blocked. Open in Chrome and allow it.)"}}
function rec(i){const Q=window.SpeechRecognition||window.webkitSpeechRecognition,o=$("#rs"+i);
 if(!Q){o.innerHTML="<span class=m>Speech recognition is not supported here. Try Chrome on Android/desktop, or read aloud and compare with 🔊.</span>";return}
 const r=new Q();r.lang="de-DE";o.textContent="Listening…";
 r.onresult=e=>{const h=e.results[0][0].transcript,a=norm(cur().S[i][0]).split(" "),b=norm(h).split(" "),p=Math.round(100*a.filter(w=>b.includes(w)).length/a.length);o.innerHTML="Heard: <b>"+esc(h)+"</b><br>Match: "+p+"% "+(p>=80?"<span class=ok>✅ Great</span>":"<span class=bad>🔁 Try again</span>")};
 r.onerror=e=>{o.textContent=(e.error=="not-allowed"||e.error=="service-not-allowed")?"Microphone is blocked here. Open this page in Chrome or Safari and allow the microphone.":"Could not hear you. Check microphone permission and try again."};
 try{r.start()}catch(e){o.textContent="Microphone could not start."}}
const ex=(m,pf)=>cur().S.map((x,i)=>`<div class=c><div>${pf(x,i)}</div><input id="i${m}${i}" placeholder="Type in German…" autocapitalize="off" autocomplete="off"><button onclick="chk('${m}',${i})">Check</button> <div id="r${m}${i}"></div></div>`).join("");
function body(d){
 if(tab=="learn")return `<div class=c>${d.g}</div><h3>Words (${d.W.length})</h3><table>${d.W.map((x,i)=>`<tr><td><button onclick="sw(${i})">🔊</button></td><td><b>${esc(x[0])}</b></td><td class=m>${esc(x[1])}</td></tr>`).join("")}</table><h3>Sentences</h3><table>${d.S.map((x,i)=>`<tr><td><button onclick="ss(${i})">🔊</button><button onclick="wb(${i})">🔍</button></td><td><b>${esc(x[0])}</b><br><span class=m>${esc(x[1])}</span></td></tr>`).join("")}</table><p><button onclick="fin()">${done[day]?"✅ Day completed":"Complete day (quick check)"}</button></p>`;
 if(tab=="listen")return `<p class=m>Tap Play, listen, then type exactly what you hear. Replay as many times as you need.</p>`+ex("L",(x,i)=>`<button onclick="ss(${i})">🔊 Play</button>`);
 if(tab=="speak")return `<p><button onclick="mt()">🎙 Test microphone</button> <span id=mt class=m></span></p><p class=m>Listen first (🔊), then tap 🎤 and say the sentence aloud.</p>`+d.S.map((x,i)=>`<div class=c><b>${esc(x[0])}</b><br><span class=m>${esc(x[1])}</span><br><button onclick="ss(${i})">🔊</button> <button onclick="rec(${i})">🎤 Speak</button><div id="rs${i}"></div></div>`).join("");
 return `<p class=m>Translate into German. Capital letters and punctuation do not matter. You can type ae/oe/ue for ä/ö/ü.</p>`+ex("W",x=>esc(x[1]))+``}
function R(){const d=cur();
 let h=`<h1>German A1 · 50 days</h1><div class=m>${Object.keys(done).length}/50 days done · 6 study days + 1 rest day per week</div><div class=g>${SY.map((_,i)=>`<button class="${i==day?"on ":""}${done[i]?"dn ":""}${i>=D.length?"no":""}" onclick="go(${i})">${i+1}</button>`).join("")}</div><div id=st class=bad></div><h2>Day ${day+1}: ${esc(SY[day])}</h2>`;
 if(!d)h+=`<div class=c>This day’s lesson is not built yet. Ask Claude in the chat: “Day ${day+1} banao”, and it will be added here.</div>`;
 else h+=`<div class=t>${[["learn","📖 Learn"],["listen","👂 Listen"],["speak","🗣 Speak"],["write","✍️ Write"]].map(([k,l])=>`<button class="${tab==k?"on":""}" onclick="tb('${k}')">${l}</button>`).join("")}</div>`+body(d);
 $("#app").innerHTML=h}
let v='home',T=null;
const sh=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const sr=i=>say(RD[day].t.split('|')[i]);
const tg=i=>{const e=$('#tr'+i);e.hidden=!e.hidden};
const mq=(id,p)=>`<div class=c><p><b>${esc(p[0])}</b></p>${p[1].map((o,k)=>`<button class=opt onclick=pa(this,${k},${p[2]})>${esc(o)}</button>`).join('')}<div class=f data-w='${esc(p[3])}'></div></div>`;
function pa(el,k,a){const f=el.parentNode.querySelector('.f');f.innerHTML=(k==a?'<span class=ok>✅ Correct. </span>':'<span class=bad>❌ Not quite. </span>')+f.dataset.w}
function go(i){day=i;tab='learn';v='day';R()}
function lab(d){const g=GL[day];if(!g)return body2(d);
 return `<div class=c><span class=lb>1 · Concept</span>${g.c}</div><div class=c><span class=lb>2 · Rule</span>${g.r}</div><div class=c><span class=lb>3 · Examples</span><table>${d.S.map((x,i)=>`<tr><td><button onclick=ss(${i})>🔊</button><button onclick=wb(${i})>🔍</button></td><td><b>${esc(x[0])}</b><br><span class=m>${esc(x[1])}</span></td></tr>`).join('')}</table></div><div class=c><span class=lb>4 · Common mistakes</span>${g.m}</div><span class=lb>5 · Practice</span>${g.p.map(p=>mq(0,p)).join('')}<div class=c><span class=lb>Vocabulary</span><table>${d.W.map((x,i)=>`<tr><td><button onclick=sw(${i})>🔊</button></td><td><b>${esc(x[0])}</b></td><td class=m>${esc(x[1])}</td></tr>`).join('')}</table></div><p><button class=on onclick=fin()>${done[day]?'✅ Day completed':'Complete day (quick check)'}</button></p>`}
const body2=d=>body(d);
function rd(d){const r=RD[day];if(!r)return `<div class=c>The reading page for this day is coming in the next update.</div>`;const de=r.t.split('|'),en=r.e.split('|');
 return `<div class=c><span class=lb>Read, listen, then translate</span>${de.map((s,i)=>`<p><button onclick=sr(${i})>🔊</button><button onclick=wr(${i})>🔍</button> <b>${esc(s)}</b><br><button onclick=tg(${i})>Translate</button><span id=tr${i} class=m hidden> ${esc(en[i])}</span></p>`).join('')}</div><span class=lb>Questions</span>${r.q.map(p=>mq(0,p)).join('')}`}
function home(){let h='';for(let b=0;b<9;b++){const a=b*6,z=Math.min(a+6,50);h+=`<div class=m>Days ${a+1}–${z}</div><div class=row>`;for(let i=a;i<z;i++)h+=`<button class='d ${done[i]?'dn':''} ${i>=D.length?'no':''}' onclick=go(${i})>${i+1}</button>`;h+='</div>';if(z-a==6)h+=(a+6<=D.length&&b<3)?`<button class=tst onclick=gt(${b})>🏆 Grand Test ${b+1}${done['t'+b]!=null?' · best '+done['t'+b]+'%':''}</button>`:`<button class='tst no' disabled>🏆 Grand Test ${b+1} · opens when these days are built</button>`}return h}
function gt(b){const ds=[0,1,2,3,4,5].map(i=>b*6+i),W=[],S=[],qs=[];
 ds.forEach(i=>{D[i].W.forEach(w=>W.push([w[0],w[1],i]));D[i].S.forEach(s=>S.push([s[0],s[1],i]))});
 const mc=(sec,q,c,pool,day,au)=>{const o=sh([c,...sh(pool.filter(x=>x!=c)).slice(0,3)]);qs.push({sec,q,o,a:o.indexOf(c),day,au,t:'mc'})};
 sh(W).slice(0,10).forEach(w=>mc('Vocabulary','What does ‘'+w[0]+'’ mean?',w[1],W.map(x=>x[1]),w[2]));
 sh(S).slice(0,5).forEach(s=>mc('Listening','Listen and choose the meaning.',s[1],S.map(x=>x[1]),s[2],s[0]));
 ds.forEach(i=>(GL[i]?GL[i].p:[]).concat(RD[i]?RD[i].q:[]).forEach(p=>qs.push({sec:'Grammar & Reading',q:p[0],o:p[1],a:p[2],day:i,t:'mc'})));
 sh(S).slice(0,5).forEach(s=>qs.push({sec:'Writing',q:'Write in German: '+s[1],ans:s[0],day:s[2],t:'ty'}));
 sh(S).slice(0,3).forEach(s=>qs.push({sec:'Speaking',q:'Say aloud: '+s[0],au:s[0],day:s[2],t:'sp'}));
 T={b,qs,i:0,r:[]};v='test';R()}
function tq(){const q=T.qs[T.i];let h=`<div class=m>${q.sec} · ${T.i+1}/${T.qs.length}</div><div class=c><p><b>${esc(q.q)}</b></p>`;
 if(q.au)h+=`<button onclick=say(T.qs[T.i].au)>🔊 Play</button>`;
 if(q.t=='mc')h+=q.o.map((o,k)=>`<button class=opt onclick=ta(${k})>${esc(o)}</button>`).join('');
 if(q.t=='ty')h+=`<input id=ti autocapitalize=off placeholder='Type in German…'><button class=on onclick=tt()>Submit</button>`;
 if(q.t=='sp')h+=`<p class=m>Say it aloud twice, then choose honestly.</p><button class=on onclick=nx(true)>I said it correctly</button> <button onclick=nx(false)>I need practice</button>`;
 return h+`</div>`}
function nx(ok){T.r.push(ok);T.i++;R()}
const ta=k=>nx(k==T.qs[T.i].a),tt=()=>nx(norm($('#ti').value)==norm(T.qs[T.i].ans));
function tr(){const by={},rv=new Set();T.qs.forEach((q,i)=>{by[q.sec]=by[q.sec]||[0,0];by[q.sec][1]++;if(T.r[i])by[q.sec][0]++;else rv.add(q.day+1)});const n=T.r.filter(x=>x).length,p=Math.round(100*n/T.qs.length);if(T.d!=null){if(p>=60)done[T.d]=1}else if(T.b>=0)done['t'+T.b]=Math.max(done['t'+T.b]||0,p);H.push({d:ds(new Date()),k:T.c?'Chall.':T.d!=null?'Day '+(T.d+1):'Test '+(T.b+1),p,s:by});save();sv2();
 return `<h2>${p>=60?'✅ Passed':'🔁 Not passed yet'} · ${p}%</h2><div class=c>${Object.entries(by).map(([k,x])=>`<div class=row><span style='flex:1'>${k}</span><b>${x[0]}/${x[1]}</b></div>`).join('')}</div><div class=c><b>Review these days:</b> ${rv.size?[...rv].sort((a,b)=>a-b).join(', '):'none, great work!'}<br><span class=m>Pass mark: 60%</span>${T.c?'<br>Time: '+Math.round((Date.now()-T.t0)/1000)+' s':''}${T.d!=null&&p>=60?'<br><b class=ok>Day completed. Next lesson unlocked.</b>':''}</div><button class=on onclick=${T.c?'ch()':T.d!=null?'dq('+T.d+')':'gt('+T.b+')'}>Retake (new questions)</button> <button onclick="v='home';R()">Back to course</button>`}
function R(){let h=`${hdr()}<div id=st class=bad></div>`;
 if(v=='test')h+=T.i>=T.qs.length?tr():`<button onclick="v='home';R()">← Exit test</button>`+tq();
 else if(['home','cal','rep','voc','vs'].includes(v))h+=(v=='vs'?'':nav())+(v=='cal'?cal():v=='rep'?rep():v=='voc'?voc():v=='vs'?vsv():home());
 else{const d=cur();h+=`<button onclick="v='home';R()">← Course</button><h2>Day ${day+1} · ${esc(SY[day])}</h2>`;
  if(!d)h+=`<div class=c>This day’s lesson is not built yet.</div>`;
  else h+=`<div class=t>${[['learn','Learn'],['read','Read'],['listen','Listen'],['speak','Speak'],['write','Write']].map(([k,l])=>`<button class='${tab==k?'on':''}' onclick=tb('${k}')>${l}</button>`).join('')}</div>`+(tab=='learn'?lab(d):tab=='read'?rd(d):tab=='write'?wtab(d)+body(d)+fw():body(d))}
 $('#app').innerHTML=h;window.scrollTo(0,0)}
/* ===== Part A: calendar, unlock, progress report ===== */
let S={},H=[],cm=0;
try{S=JSON.parse(localStorage.getItem('dA1s')||'{}');H=JSON.parse(localStorage.getItem('dA1h')||'[]')}catch(e){}
const sv2=()=>{try{localStorage.setItem('dA1s',JSON.stringify(S));localStorage.setItem('dA1h',JSON.stringify(H))}catch(e){}};
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const [y,m,d]=s.split('-');return new Date(+y,m-1,+d)};
function plan(){const m={},r=+S.rest,d=pd(S.start);let k=0;while(k<50){if(d.getDay()!=r){m[ds(d)]=k;k++}d.setDate(d.getDate()+1)}return m}
const nv=k=>{v=k;R()};
const nav=()=>`<div class=nb>${[['home','📚 Course'],['cal','📅 Calendar'],['voc','🔤 Words'],['rep','📊 Report']].map(([k,l])=>`<button class='${v==k?'on':''}' onclick=nv('${k}')>${l}</button>`).join('')}</div>`;
function go(i){if(i>0&&!done[i-1]){note('Finish Day '+i+' first: pass its day check (60% or more).');return}day=i;tab='learn';v='day';R()}
function fin(){if(!done[day])dq(day)}
function dq(d){const W=D[d].W,Z=D[d].S,qs=[];
 const mc=(sec,q,c,pool,au)=>{const o=sh([c,...sh(pool.filter(x=>x!=c)).slice(0,3)]);qs.push({sec,q,o,a:o.indexOf(c),day:d,au,t:'mc'})};
 sh(W).slice(0,5).forEach(w=>mc('Vocabulary','What does \u2018'+w[0]+'\u2019 mean?',w[1],W.map(x=>x[1])));
 sh(Z).slice(0,2).forEach(s=>mc('Listening','Listen and choose the meaning.',s[1],Z.map(x=>x[1]),s[0]));
 sh(Z).slice(0,2).forEach(s=>qs.push({sec:'Writing',q:'Write in German: '+s[1],ans:s[0],day:d,t:'ty'}));
 T={b:-1,d,qs,i:0,r:[]};v='test';R()}
function streak(){const a=new Set(H.map(x=>x.d));let n=0,d=new Date();for(let i=0;i<400;i++){if(d.getDay()==+S.rest){d.setDate(d.getDate()-1);continue}if(a.has(ds(d)))n++;else if(i>0)break;d.setDate(d.getDate()-1)}return n}
const nextDay=()=>[...Array(50).keys()].find(i=>!done[i]);
function setup(){return `<div class=c><span class=lb>Set up your plan</span><p>Pick your start date and your weekly rest day. Study days skip the rest day.</p><label class=m>Start date</label><input id=sd type=date value='${ds(new Date())}'><label class=m>Rest day</label><select id=rd><option value=0>Sunday</option><option value=5>Friday</option><option value=6>Saturday</option><option value=1>Monday</option></select><p><button class=on onclick=ss2()>Save plan</button></p></div>`}
function ss2(){const s=$('#sd').value;if(!s)return;S.start=s;S.rest=$('#rd').value;sv2();R()}
function chg(){S={};R()}
function today(){const P=plan(),t=ds(new Date());if(t<S.start)return `<div class=c>Your course starts on <b>${S.start}</b>.</div>`;const n=nextDay();if(n==null)return `<div class=c>\ud83c\udf89 All 50 days completed.</div>`;const due=Object.keys(P).filter(k=>k<=t).length,when=Object.keys(P).find(k=>P[k]==n);
 return `<div class=c><span class=lb>Next lesson</span><b>Day ${n+1}: ${esc(SY[n])}</b><br><span class=m>Scheduled ${when} \u00b7 ${n<due-1?'\u26a0\ufe0f behind schedule, catch up':n==due-1?'on schedule':'ahead of plan'}</span><p><button class=on onclick=go(${n})>${n>=D.length?'Content coming soon':'Start / continue'}</button></p></div>`}
function home(){if(!S.start)return setup();let h=today()+chCard();
 for(let b=0;b<9;b++){const a=b*6,z=Math.min(a+6,50);h+=`<div class=m>Days ${a+1}\u2013${z}</div><div class=row>`;
  for(let i=a;i<z;i++)h+=`<button class='d ${done[i]?'dn':''} ${i>0&&!done[i-1]?'no':''}' onclick=go(${i})>${i+1}</button>`;h+='</div>';
  if(z-a==6){const ok=b<3&&[0,1,2,3,4,5].every(j=>done[a+j]);h+=ok?`<button class=tst onclick=gt(${b})>\ud83c\udfc6 Grand Test ${b+1}${done['t'+b]!=null?' \u00b7 best '+done['t'+b]+'%':''}</button>`:`<button class='tst no' disabled>\ud83c\udfc6 Grand Test ${b+1} \u00b7 unlocks after days ${a+1}\u2013${z}</button>`}}
 return h+`<p><button onclick=chg()>Change start date / rest day</button></p>`}
const cmv=x=>{cm+=x;R()};
function monthGrid(){const P=plan(),t=new Date(),base=new Date(t.getFullYear(),t.getMonth()+cm,1),n=new Date(base.getFullYear(),base.getMonth()+1,0).getDate(),off=(base.getDay()+6)%7,td=ds(t);
 let h=`<div class=row><button onclick=cmv(-1)>\u2039</button><b style='flex:1;text-align:center'>${base.toLocaleString('en',{month:'long',year:'numeric'})}</b><button onclick=cmv(1)>\u203a</button></div><div class=cg>${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<i class=m>${x}</i>`).join('')}`;
 for(let i=0;i<off;i++)h+='<i></i>';
 for(let d=1;d<=n;d++){const k=ds(new Date(base.getFullYear(),base.getMonth(),d)),i=P[k],c=i==null?(k>=S.start?'rest':''):(done[i]?'dn':(k<td?'miss':(i>0&&!done[i-1]?'lk':'')));
  h+=`<button class='cd ${c} ${k==td?'td':''}' ${i!=null?`onclick=go(${i})`:''}>${d}<small>${i!=null?'D'+(i+1):(k>=S.start?'rest':'')}</small></button>`}
 return h+`</div><p class=m>Blue = completed \u00b7 Outlined = today \u00b7 Red = missed, catch up \u00b7 Faded = locked or rest day</p>`}
function rep(){if(!S.start)return setup();const nd=Object.keys(done).filter(k=>k[0]!='t').length,P=plan(),t=ds(new Date()),due=Object.keys(P).filter(k=>k<=t).length,n=nextDay(),beh=Math.max(0,due-(n==null?50:n));
 const agg={};H.forEach(e=>Object.entries(e.s||{}).forEach(([k,x])=>{agg[k]=agg[k]||[0,0];agg[k][0]+=x[0];agg[k][1]+=x[1]}));
 const last=H.slice(-10),w=300/Math.max(last.length,1);
 const bars=last.length?`<svg viewBox='0 0 300 130' width='100%'>${last.map((e,i)=>`<rect x='${i*w+4}' y='${110-e.p}' width='${w-8}' height='${e.p}' fill='${e.p>=60?'var(--ac)':'var(--mut)'}' rx='3'/><text x='${i*w+w/2}' y='${106-e.p}' font-size='9' text-anchor='middle' fill='currentColor'>${e.p}</text><text x='${i*w+w/2}' y='124' font-size='8' text-anchor='middle' fill='currentColor'>${e.k.replace('Day ','D').replace('Test ','T')}</text>`).join('')}<line x1='0' x2='300' y1='50' y2='50' stroke='currentColor' stroke-dasharray='3' opacity='.4'/></svg><div class=m>Dashed line = pass mark (60%)</div>`:`<p class=m>No checks yet. Complete a day check to see your graph.</p>`;
 const rows=Object.entries(agg).map(([k,x])=>({k,p:Math.round(100*x[0]/x[1])})),weak=rows.slice().sort((a,b)=>a.p-b.p)[0];
 const sec=rows.map(r=>`<div class=row><span style='width:118px;font-size:14px'>${r.k}</span><div class=bar><div style='width:${r.p}%'></div></div><b style='width:92px;text-align:right;font-size:13px'>${r.p}% ${r.p>=80?'Strong':r.p>=50?'Medium':'Weak'}</b></div>`).join('')||`<p class=m>Section results appear after your first check.</p>`;
 return `<div class=c><span class=lb>Overview</span><div class=row><b style='flex:1;font-size:22px'>${nd}/50<br><span class=m style='font-size:12px'>days done</span></b><b style='flex:1;font-size:22px'>${streak()}<br><span class=m style='font-size:12px'>day streak</span></b><b style='flex:1;font-size:22px'>${H.length}<br><span class=m style='font-size:12px'>checks taken</span></b></div><div class=bar><div style='width:${nd*2}%'></div></div><p class=m>${beh?'\u26a0\ufe0f Behind schedule by '+beh+' day(s). Catch up before moving on.':'\u2705 On track with your plan.'}</p></div><div class=c><span class=lb>Score history (last 10)</span>${bars}</div><div class=c><span class=lb>Skills</span>${sec}${weak&&weak.p<80?`<p class=m>Focus on: <b>${weak.k}</b></p>`:''}</div>`}

/* ===== Part B: vocabulary trainer ===== */
let Wd={},V=null;
try{Wd=JSON.parse(localStorage.getItem('dA1w')||'{}')}catch(e){}
const svw=()=>{try{localStorage.setItem('dA1w',JSON.stringify(Wd))}catch(e){}};
const IV=[0,1,3,7,14];
function rate(k,ok){const r=Wd[k]||{b:0,c:0,w:0},t=new Date();r.b=ok?Math.min(4,r.b+1):0;ok?r.c++:r.w++;t.setDate(t.getDate()+IV[r.b]);r.n=ds(t);Wd[k]=r;svw()}
const lvl=k=>{const r=Wd[k];return !r?'New':r.b<=1?'Weak':r.b<=3?'Medium':'Strong'};
function words(){const c=nextDay(),cap=c==null?D.length-1:Math.min(c,D.length-1),o=[];for(let i=0;i<=cap;i++)D[i].W.forEach(w=>o.push({k:w[0],m:w[1],d:i}));return o}
function dueW(){const t=ds(new Date()),rk=w=>{const r=Wd[w.k];return !r?2:r.b<=1?0:1};return words().filter(w=>{const r=Wd[w.k];return !r||r.b<=1||r.n<=t}).sort((a,b)=>rk(a)-rk(b))}
function nx(ok){const q=T.qs[T.i];if(q&&q.sec=='Vocabulary'){const m=q.q.match(/\u2018(.*)\u2019/);if(m)rate(m[1],ok)}T.r.push(ok);T.i++;R()}
const bg=l=>`<span class='bg ${l}'>${l}</span>`;
function voc(){const A=words(),c={Weak:0,Medium:0,Strong:0,New:0};A.forEach(w=>c[lvl(w.k)]++);const due=dueW(),tot=Math.max(A.length,1);
 const seg=(l)=>`<div class='sg ${l}' style='width:${100*c[l]/tot}%'></div>`;
 const rank={Weak:0,New:1,Medium:2,Strong:3},all=A.slice().sort((a,b)=>rank[lvl(a.k)]-rank[lvl(b.k)]);
 let h=`<div class=c><span class=lb>Vocabulary strength</span><div class=stk>${['Strong','Medium','Weak','New'].map(seg).join('')}</div><div class=row>${['Weak','Medium','Strong','New'].map(l=>`<div style='flex:1;text-align:center'><b style='font-size:20px'>${c[l]}</b><br>${bg(l)}</div>`).join('')}</div></div>`;
 if(!A.length)return h+`<div class=c>Start Day 1 to unlock your first words.</div>`;
 h+=`<div class=c><span class=lb>Practice today</span><p>${due.length?`<b>${due.length}</b> word(s) need practice. Weak words come first.`:'\u2705 Nothing is due. Come back tomorrow.'}</p><button class=on onclick=vs('fc')>Flashcards</button> <button class=on onclick=vs('mc')>Meaning quiz</button> <button class=on onclick=vs('ty')>Spelling</button></div>`;
 h+=`<div class=c><span class=lb>Must practice (top 10)</span><table>${due.slice(0,10).map(w=>`<tr><td><button onclick=say(${JSON.stringify(w.k).replace(/"/g,'&quot;')})>\ud83d\udd0a</button></td><td><b>${esc(w.k)}</b><br><span class=m>${esc(w.m)}</span></td><td>${bg(lvl(w.k))}</td></tr>`).join('')||'<tr><td class=m>None</td></tr>'}</table></div>`;
 return h+`<div class=c><span class=lb>All words (${A.length})</span><table>${all.map(w=>`<tr><td><b>${esc(w.k)}</b><br><span class=m>${esc(w.m)} \u00b7 Day ${w.d+1}</span></td><td>${bg(lvl(w.k))}</td></tr>`).join('')}</table></div>`}
function vs(m){const q=dueW().slice(0,10);if(!q.length){note('No words are due right now.');return}V={m,q,i:0,sh:false,res:[],f:''};vq();v='vs';R()}
function vq(){const x=V.q[V.i];if(!x)return;if(V.m=='mc'){const pool=words().map(w=>w.m);V.o=sh([x.m,...sh(pool.filter(p=>p!=x.m)).slice(0,3)])}}
function vnext(){V.i++;V.sh=false;V.f='';vq();R()}
const vshow=()=>{V.sh=true;R()},vsay=()=>say(V.q[V.i].k);
function vr(ok){rate(V.q[V.i].k,ok);V.res.push(ok);vnext()}
function vm(k){const x=V.q[V.i],ok=V.o[k]==x.m;rate(x.k,ok);V.res.push(ok);V.f=ok?'ok':'bad';R()}
function vt(){const x=V.q[V.i],ok=norm($('#vi').value)==norm(x.k);rate(x.k,ok);V.res.push(ok);V.f=ok?'ok':'bad';R()}
function vsv(){const x=V.q[V.i];if(!x){const n=V.res.filter(a=>a).length,miss=V.q.filter((w,i)=>!V.res[i]);return `<div class=c><h2>Session done \u00b7 ${n}/${V.q.length}</h2>${miss.length?`<p><b>Practice again:</b> ${miss.map(w=>esc(w.k)).join(', ')}</p>`:'<p>\ud83c\udf89 All correct.</p>'}<button class=on onclick=vs('${V.m}')>Practice more</button> <button onclick=nv('voc')>Back</button></div>`}
 let h=`<button onclick=nv('voc')>\u2190 Words</button><div class=m style='margin:8px 0'>${V.i+1}/${V.q.length} \u00b7 ${lvl(x.k)}</div><div class=c>`;
 const fb=V.f?`<p class=${V.f}>${V.f=='ok'?'\u2705 Correct':'\u274c Answer: '+esc(V.m=='mc'?x.m:x.k)}</p><button class=on onclick=vnext()>Next</button>`:'';
 if(V.m=='fc')h+=`<div style='font-size:26px;font-weight:700'>${esc(x.k)}</div><button onclick=vsay()>\ud83d\udd0a</button>`+(V.sh?`<p>${esc(x.m)}</p><button class=on onclick=vr(true)>I knew it</button> <button onclick=vr(false)>Not yet</button>`:`<p><button class=on onclick=vshow()>Show meaning</button></p>`);
 if(V.m=='mc')h+=`<p><b>What does \u2018${esc(x.k)}\u2019 mean?</b></p><button onclick=vsay()>\ud83d\udd0a</button>`+(V.f?fb:V.o.map((o,k)=>`<button class=opt onclick=vm(${k})>${esc(o)}</button>`).join(''));
 if(V.m=='ty')h+=`<p>Write in German:</p><p><b>${esc(x.m)}</b></p>`+(V.f?fb:`<input id=vi autocapitalize=off autocomplete=off placeholder='with der/die/das if it is a noun'><button class=on onclick=vt()>Check</button>`);
 return h+`</div>`}

/* ===== Part C: word-by-word, challenge, writing, safety ===== */
const CORE={ich:'I',du:'you',er:'he',sie:'she / they',es:'it',wir:'we',ihr:'you (pl.)',bin:'am',bist:'are',ist:'is',sind:'are',seid:'are',habe:'have',hast:'have',hat:'has',haben:'have',habt:'have',ein:'a',eine:'a',einen:'a',der:'the',die:'the',das:'the / that',den:'the',und:'and',aber:'but',oder:'or',nicht:'not',kein:'no / not a',keine:'no / not a',keinen:'no / not a',in:'in',aus:'from / out of',am:'on (day)',um:'at (time)',mein:'my',meine:'my',meinen:'my',dein:'your',mir:'to me',mit:'with',zu:'to / too',auch:'also',bitte:'please',danke:'thanks',ja:'yes',nein:'no',hier:'here',da:'there',wo:'where',was:'what',wer:'who',wie:'how',wann:'when',warum:'why',woher:'where from',jetzt:'now',heute:'today',morgen:'tomorrow',kann:'can',kannst:'can',k\u00f6nnen:'can',muss:'must',musst:'must',m\u00fcssen:'must',will:'want',willst:'want',wollen:'want',m\u00f6chte:'would like',m\u00f6chten:'would like',sehr:'very',nur:'only',gut:'good',mir:'to me',du:'you',freut:'pleases',geht:'goes'};
const VB=['bin','bist','ist','sind','seid','habe','hast','hat','haben','habt','kann','kannst','k\u00f6nnen','muss','musst','m\u00fcssen','will','willst','wollen','m\u00f6chte','m\u00f6chten','geht'],SUBJ=['ich','du','er','sie','es','wir','ihr'],ART=['der','die','das','ein','eine','einen','den'],QW=['wer','was','wo','wann','wie','warum','woher','wohin'];
let DICT=null;
function dict(){if(DICT)return DICT;DICT={};D.forEach(d=>d.W.forEach(([k,m])=>{const key=k.replace(/^(der|die|das) /,'').toLowerCase();DICT[key]=m;if(/^to /.test(m)&&/en$/.test(key)){const st=key.slice(0,-2);['e','st','t','en','et','est'].forEach(e=>{DICT[st+e]=DICT[st+e]||m+' (verb form)'})}}));return DICT}
function wbw(t,en){const Dc=dict(),tk=t.replace(/[.?!]$/,'').split(' ').filter(Boolean),q=/\?$/.test(t),w0=tk[0].toLowerCase().replace(/[^a-z\u00e4\u00f6\u00fc\u00df]/g,''),wq=q&&QW.includes(w0),vi=q&&!wq?0:1;
 const chips=tk.map((x,i)=>{const c=x.replace(/[.,?!:;]/g,''),l=c.toLowerCase(),m=CORE[l]||Dc[l]||(/^[A-Z\u00c4\u00d6\u00dc]/.test(c)&&i>0?'noun (not in vocab yet)':'?'),isV=VB.includes(l)||/^to /.test(m)||/verb form/.test(m);
  const r=i==vi&&isV?'verb \u00b7 position '+(vi?'2':'1'):i==0&&wq?'question word':SUBJ.includes(l)?'subject':ART.includes(l)?'article':/^(nicht|kein)/.test(l)?'negation':'';
  return `<div class='wc ${r.startsWith('verb')?'vb':''}'><b>${esc(c)}</b><small>${esc(m)}</small>${r?`<small class=ac>${r}</small>`:''}</div>`}).join('');
 const o=document.createElement('div');o.className='ov';o.onclick=e=>{if(e.target==o)o.remove()};
 o.innerHTML=`<div><b style='font-size:18px'>${esc(t)}</b>${en?`<div class=m>${esc(en)}</div>`:''}<p><button onclick='say(${JSON.stringify(t).replace(/'/g,'&#39;')})'>\ud83d\udd0a</button></p><span class=lb>Word by word</span><div>${chips}</div><p class=m>${q?(wq?'Question word first, then the verb in position 2.':'Yes/no question: the verb comes first.'):'In a statement the verb is always in position 2.'} Words marked ? are not in your vocabulary list yet.</p><button class=on onclick='this.closest(&quot;.ov&quot;).remove()'>Close</button></div>`;
 document.body.appendChild(o)}
const wb=i=>wbw(cur().S[i][0],cur().S[i][1]),wr=i=>wbw(RD[day].t.split('|')[i].replace(/^[^:]*:\s*/,''),RD[day].e.split('|')[i].replace(/^[^:]*:\s*/,''));
function ch(){const A=words(),days=[...new Set(A.map(w=>w.d))],Z=[];days.forEach(i=>D[i].S.forEach(s=>Z.push([s[0],s[1],i])));if(A.length<6){note('Complete a few days first to unlock the challenge.');return}
 const qs=[],mc=(sec,q,c,pool,au,dy)=>{const o=sh([c,...sh(pool.filter(x=>x!=c)).slice(0,3)]);qs.push({sec,q,o,a:o.indexOf(c),day:dy,au,t:'mc'})};
 const dl=dueW().slice(0,4);sh(A).forEach(w=>{if(dl.length<4&&!dl.includes(w))dl.push(w)});
 dl.forEach(w=>mc('Vocabulary','What does \u2018'+w.k+'\u2019 mean?',w.m,A.map(x=>x.m),0,w.d));
 sh(Z).slice(0,2).forEach(s=>mc('Listening','Listen and choose the meaning.',s[1],Z.map(x=>x[1]),s[0],s[2]));
 sh(Z).slice(0,2).forEach(s=>qs.push({sec:'Writing',q:'Write in German: '+s[1],ans:s[0],day:s[2],t:'ty'}));
 T={b:-2,c:1,qs,i:0,r:[],t0:Date.now()};v='test';R()}
const chCard=()=>`<div class=c><span class=lb>Daily challenge</span><p>8 mixed questions from everything you have learned. Streak: <b>${streak()}</b> day(s).</p><button class=on onclick=ch()>Start challenge</button></div>`;
let BW={},FT='';
const bk=i=>day+'_'+i;
function bws(i){const k=bk(i);if(!BW[k]){const t=cur().S[i][0].replace(/[.?!]$/,'').split(' ');BW[k]={p:sh(t.map(w=>[w])),s:[],r:''}}return BW[k]}
const bp=(i,j)=>{const b=bws(i);b.s.push(b.p.splice(j,1)[0]);b.r='';R()},bu=(i,j)=>{const b=bws(i);b.p.push(b.s.splice(j,1)[0]);b.r='';R()},br=i=>{delete BW[bk(i)];R()};
function bc(i){const b=bws(i),a=b.s.map(x=>x[0]).join(' '),c=cur().S[i][0];b.r=norm(a)==norm(c.replace(/[.?!]$/,''))?'<span class=ok>\u2705 Correct</span>':`<span class=bad>\u274c Not yet.</span> Remember: the verb is in position 2. Answer: <b>${esc(c)}</b>`;R()}
function wtab(d){const idx=d.S.map((s,i)=>i).filter(i=>d.S[i][0].split(' ').length>=3).slice(0,4);
 return `<span class=lb>Word order</span><p class=m>Tap the words in the right order.</p>`+idx.map(i=>{const b=bws(i);return `<div class=c><div class=m>${esc(d.S[i][1])}</div><div style='min-height:46px;border-bottom:1px solid var(--bd);margin:6px 0'>${b.s.map((x,j)=>`<button class=on onclick=bu(${i},${j})>${esc(x[0])}</button> `).join('')}</div><div>${b.p.map((x,j)=>`<button onclick=bp(${i},${j})>${esc(x[0])}</button> `).join('')}</div><p><button class=on onclick=bc(${i})>Check</button> <button onclick=br(${i})>Reset</button></p><div>${b.r}</div></div>`}).join('')+`<span class=lb>Translate</span>`}
const fw=()=>`<div class=c><span class=lb>Free writing</span><p>Write 3 to 4 German sentences about your day, using today\u2019s words.</p><textarea id=fw rows=4 oninput="FT=this.value">${esc(FT)}</textarea><p class=m>Checklist: verb in position 2 \u00b7 nouns with a capital letter \u00b7 correct article \u00b7 ends with . or ?</p><button class=on onclick=cp()>Copy for Claude</button> <span id=cps class=m></span></div>`;
function cp(){const t=($('#fw').value||'').trim(),o=$('#cps');if(!t){o.textContent='Write something first.';return}const s='Please correct my German sentences and explain each mistake in Roman English:\n'+t,bad=()=>{o.textContent='Could not copy. Select the text and copy it yourself.'};try{navigator.clipboard.writeText(s).then(()=>{o.textContent='Copied. Paste it in the chat with Claude.'},bad)}catch(e){bad()}}
const _R=R;R=function(){try{_R()}catch(e){const a=$('#app');if(a)a.innerHTML=`<div class=c><b>Something went wrong.</b><p class=m>${esc(e.message)}</p><button class=on onclick=location.reload()>Reload</button> <button onclick="v='home';R()">Go to course</button></div>`}};
window.addEventListener('error',e=>{try{note('Error: '+e.message)}catch(x){}});

/* ===== Crystal UI: home, header, calendar ===== */
const CR=`<svg class='cr' viewBox='0 0 120 120'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fff' stop-opacity='.95'/><stop offset='1' stop-color='#7cb4ff' stop-opacity='.35'/></linearGradient></defs><polygon points='60,6 104,34 96,86 60,114 24,86 16,34' fill='url(#g1)' stroke='#fff' stroke-opacity='.8'/><polygon points='16,34 60,52 104,34' fill='#fff' fill-opacity='.28'/><polygon points='24,86 60,52 96,86' fill='#fff' fill-opacity='.14'/><line x1='60' y1='6' x2='60' y2='52' stroke='#fff' stroke-opacity='.6'/><line x1='60' y1='52' x2='60' y2='114' stroke='#fff' stroke-opacity='.35'/></svg>`;
function hdr(){const nd=Object.keys(done).filter(k=>k[0]!='t').length,p=Math.round(nd*2),big=['home','cal','voc','rep'].includes(v);
 return `<header class='${big?'':'sm'}'><div><div class=m>Hello \ud83d\udc4b</div><div class=big>${big?'Your German<br>Syllabus':'German A1'}</div></div><svg class=ring viewBox='0 0 48 48'><circle class=rb cx='24' cy='24' r='20'/><circle class=rf cx='24' cy='24' r='20' stroke-dasharray='${p*1.257} 126'/><text x='24' y='28' text-anchor='middle' font-size='11' font-weight='700' fill='currentColor'>${p}%</text></svg></header>`}
const chips=()=>`<div class=chips><span class='chip on'>A1</span><button class=chip onclick=qs2('learn')>Grammar</button><button class=chip onclick=nv('voc')>Vocabulary</button><button class=chip onclick=qs2('speak')>Speaking</button></div>`;
function qs2(t){const n=nextDay();if(n==null||n>=D.length){note('The next lesson is not built yet.');return}go(n);if(v=='day'){tab=t;R()}}
function today(){const P=plan(),t=ds(new Date());if(t<S.start)return `<div class=hero>${CR}<span class=hl>Your course starts on</span><div class=ht>${S.start}</div></div>`;const n=nextDay();if(n==null)return `<div class=hero>${CR}<div class=ht>\ud83c\udf89 A1 complete</div></div>`;
 const due=Object.keys(P).filter(k=>k<=t).length,when=Object.keys(P).find(k=>P[k]==n),d=D[n],st=n<due-1?'Behind schedule':n==due-1?'On schedule':'Ahead of plan';
 return `<div class=hero>${CR}<span class=hl>Today \u00b7 Day ${n+1}</span><div class=ht>${esc(SY[n])}</div><div class=hm>${d?d.W.length+' words \u00b7 '+d.S.length+' sentences \u00b7 about 40 min':'Content coming soon'}</div><div class=hm>${st} \u00b7 ${when}</div><button class=hb onclick=go(${n})>${d?'Start lesson \u2192':'Coming soon'}</button></div>`}
function upnext(){const n=nextDay();if(n==null)return '';let h='';for(let i=n;i<Math.min(n+4,50);i++)h+=`<button class='row2 ${i>n?'lk':''}' onclick=go(${i})><span class=num>${i+1}</span><span class=tx><b>${esc(SY[i])}</b><small>${D[i]?D[i].W.length+' words':'coming soon'}</small></span><span>${i>n?'\ud83d\udd12':'\u25b6'}</span></button>`;return `<div class=lb2>Up next</div>`+h}
function blocks(){let h='';for(let b=0;b<9;b++){const a=b*6,z=Math.min(a+6,50);h+=`<div class=m>Days ${a+1}\u2013${z}</div><div class=row>`;for(let i=a;i<z;i++)h+=`<button class='d ${done[i]?'dn':''} ${i>0&&!done[i-1]?'no':''}' onclick=go(${i})>${i+1}</button>`;h+='</div>';if(z-a==6){const ok=b<3&&[0,1,2,3,4,5].every(j=>done[a+j]);h+=ok?`<button class=tst onclick=gt(${b})>\ud83c\udfc6 Grand Test ${b+1}${done['t'+b]!=null?' \u00b7 best '+done['t'+b]+'%':''}</button>`:`<button class='tst no' disabled>\ud83c\udfc6 Grand Test ${b+1} \u00b7 unlocks after days ${a+1}\u2013${z}</button>`}}return h}
function home(){if(!S.start)return setup();return chips()+today()+chCard()+upnext()+`<div class=lb2>All days</div>`+blocks()+`<p><button onclick=chg()>Change start date / rest day</button></p>`}
let SD=ds(new Date());
const sd=k=>{SD=k;R()},wk=n=>{const d=pd(SD);d.setDate(d.getDate()+n);SD=ds(d);R()};
function cal(){if(!S.start)return setup();const P=plan(),d0=pd(SD),off=(d0.getDay()+6)%7,mon=new Date(d0),td=ds(new Date());mon.setDate(d0.getDate()-off);
 let h=`<div class=c><div class=row><button onclick=wk(-7)>\u2039</button><b style='flex:1;text-align:center'>${d0.toLocaleString('en',{month:'long',year:'numeric'})}</b><button onclick=wk(7)>\u203a</button></div><div class=wkst>`;
 for(let j=0;j<7;j++){const x=new Date(mon);x.setDate(mon.getDate()+j);const k=ds(x),i=P[k];h+=`<button class='wd ${k==SD?'sel':''} ${k==td?'tdy':''}' onclick=sd('${k}')><small>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][j]}</small><b>${x.getDate()}</b><i class='dot ${i!=null?(done[i]?'dn':'pl'):''}'></i></button>`}
 h+='</div></div>';const i=P[SD];
 if(SD<S.start)h+=`<div class=c>This date is before your start date (${S.start}).</div>`;
 else if(i==null)h+=`<div class='c tl'><span class=lb>Rest day</span><b>Free day</b><p class=m>Rest, or review your weak words.</p><button onclick=nv('voc')>Open Words</button></div>`;
 else{const lk=i>0&&!done[i-1],st=done[i]?'Completed':SD<td?'Missed, catch up':lk?'Locked':'Ready';
  h+=`<div class='c tl'><span class=lb>${SD} \u00b7 ${st}</span><b>Day ${i+1}: ${esc(SY[i])}</b><p class=m>${D[i]?D[i].W.length+' words \u00b7 '+D[i].S.length+' sentences':'Content coming soon'}</p><button class=on onclick=go(${i})>${done[i]?'Review':'Open lesson'}</button></div>`;
  if(i%6==5)h+=`<div class='c tl'><span class=lb>After this day</span><b>\ud83c\udfc6 Grand Test ${(i+1)/6}</b><p class=m>Unlocks when days ${i-4} to ${i+1} are done.</p></div>`}
 return h+`<div class=lb2>Month view</div>`+monthGrid()}

R();
