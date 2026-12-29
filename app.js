const $=s=>document.querySelector(s),side=$('aside'),KEY='woc-save';
const fresh=()=>({xp:0,gold:100,army:6,happy:70,ally:0,winter:false,es:true,code:'',towns:{0:{has:['Houses','Farm','Market'],warn:{Farm:1,Hospital:1}}},ok:{l:0,r:0,o:0,w:0,s:0},review:[]});
let S=fresh();try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
let view='map',cur=0,who='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}top_()};
const skillName={l:'Escuchar',r:'Leer',o:'Gramática',w:'Escribir',s:'Hablar'};
const total=()=>Object.values(S.ok).reduce((a,b)=>a+b,0);
const norm=s=>s.toLowerCase().replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim();
const mix=a=>[...a].sort(()=>Math.random()-.5),pick=a=>a[Math.random()*a.length|0];
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text||'';if(cls)e.className=cls;side.append(e);return e};
const btn=(t,f,cls)=>{const b=el('button',t,cls);b.onclick=f;return b};
function panel(h,en,es){side.innerHTML='';side.scrollTop=0;el('h2',h);if(en)el('p',en);if(es&&S.es)el('p',es,'es')}
function say(t){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;speechSynthesis.speak(u)}
function top_(){const n=$('nav');n.innerHTML='';[['Map',goMap],['City',()=>goCity(cur)],['Build',build],['Review',review],['Skills',skills],['⚙',settings]].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;n.append(b)});const s=document.createElement('span');s.textContent=`XP ${S.xp} · Gold ${S.gold} · Army ${S.army} · Happy ${S.happy}`;n.append(s)}
function render(){if(view=='map')drawMap(S);else if(view=='city')drawCity(S.towns[cur],S.winter);else drawPerson(who,view=='room',S.winter)}
function scene(v,name){view=v;who=name;render()}
function goMap(){scene('map');panel('World map','Tap a country.','Blanco: tuyo. Azul: aliado. ★ dificultad.')}
cv.onclick=e=>{const b=cv.getBoundingClientRect(),k=Math.min(b.width/W,b.height/H),x=(e.clientX-b.left-(b.width-W*k)/2)/k|0,y=(e.clientY-b.top-(b.height-H*k)/2)/k|0;
 if(x<0||y<0||x>=W||y>=H)return;if(view=='map'&&at(x,y)>=0)country(at(x,y));else if(view=='city')visit(Z[(x*3/W|0)+3*(y*2/H|0)])};
function country(i){
 const [n,,,,l]=C[i];panel(n,'Difficulty '+'★'.repeat(l));
 if(S.towns[i])btn('Go to the city',()=>goCity(i));
 else if(i>2)el('p','Se abrirá en próximos capítulos.','es');
 else if(i==2){if(S.ally)el('p','Sunport is your ally.');else btn('Visit the president',president)}
 else{el('p',`Para invadir: 15 aciertos (llevas ${total()}) y 10 soldados (tienes ${S.army}).`,'es');if(total()>=15&&S.army>=10)btn('Invade',invade)}
}
/* Ejercicios */
function task(t,done){
 const finish=(good,msg,credit=true)=>{
  if(good&&credit){S.ok[t.t]++;S.xp+=10;S.gold+=10;S.review=S.review.filter(x=>x.a.q!=t.q||x.due>Date.now())}
  if(!good){S.happy=Math.max(0,S.happy-3);if(!S.review.some(x=>x.a.q==t.q))S.review.push({a:t,due:Date.now()+36e5})}
  save();panel(good?'Great!':'Not yet',msg);btn('Continue',()=>done(good))};
 if(t.t=='l'||t.t=='r'){
  panel(who,t.t=='r'?'“'+t.q+'”':'Listen.','¿Qué significa?');if(t.t=='l'){btn('🔊 Listen',()=>say(t.q));say(t.q)}
  mix(t.a).forEach(o=>btn(o,()=>finish(o==t.a[0],`“${t.q}” = ${t.a[0]}`)));
 }else if(t.t=='o'){
  panel(who,'Put the words in order.',t.q);const out=el('p','…'),got=[];
  mix(t.a.split(' ')).forEach(w=>{const b=btn(w,()=>{got.push(w);b.disabled=true;out.textContent=got.join(' ');if(got.length==t.a.split(' ').length)finish(out.textContent==t.a,t.a)},'chip')});
  btn('Start again',()=>task(t,done));
 }else if(t.t=='w'){
  panel(who,'Write in English.',t.q);const i=el('textarea');btn('Send',()=>i.value.trim()&&finish(t.a.includes(norm(i.value)),'Model: '+t.a[0]));
 }else{
  panel(who,'Say it in English.',t.q);const out=el('p');
  mic(async audio=>{out.textContent='Checking…';try{const a=await ai({audio,task:t.q+' Model: '+t.a[0]});finish(a.ok,`I heard: “${a.heard}”. ${a.fix||''}`)}catch(e){out.textContent=e.message}});
  btn('Sin IA: escuchar modelo',()=>{say(t.a[0]);el('p',t.a[0]);btn('Lo repetí (no cuenta)',()=>finish(true,t.a[0],false))});
 }
}
function chain(list,end,score=0){if(!list.length)return end(score);task(list[0],good=>chain(list.slice(1),end,score+good))}
function numberTask(){const n=2+Math.random()*18|0,d=pick(['north','south','east','west']),es={north:'norte',south:'sur',east:'este',west:'oeste'};
 return T('l',`I see ${n} soldiers in the ${d}.`,[`${n} soldados al ${es[d]}`,`${n+10} soldados al ${es[d]}`,`${n} soldados al ${es[d=='north'?'south':'north']}`])}
/* Ciudad */
function goCity(i){if(!S.towns[i])i=0;cur=i;scene('city');panel(C[i][0],'Tap a place.','Amarillo: advertencia. Rojo: grave.');
 Object.keys(S.towns).filter(k=>k!=i).forEach(k=>btn('Go to '+C[k][0],()=>goCity(+k)));btn('Give a speech',speech)}
function visit(z){
 const t=S.towns[cur];scene('street',PEOPLE[z]);
 if(!t.has.includes(z)){panel(z,`We don’t have a ${z.toLowerCase()} yet.`);return btn('Build',build)}
 panel(who,t.warn[z]?'“Chief, we have a problem!”':'“Good morning, Chief!”');
 btn(t.warn[z]?'Help':'Practice mission',()=>chain(mix(POOL[z]).slice(0,3),n=>{
  if(n>1){delete t.warn[z];S.happy=Math.min(100,S.happy+5);const o=pick(t.has);for(const k in t.warn)t.warn[k]=2;if(Math.random()<.6&&o!=z)t.warn[o]=1}
  save();goCity(cur)}));
 btn('Talk with AI',()=>talk(z));btn('Back',()=>goCity(cur));
}
function build(){if(!S.towns[cur])cur=0;const t=S.towns[cur];scene('city');panel('Give an order','Gold: '+S.gold,'Construye o entrena.');
 Z.filter(z=>!t.has.includes(z)).forEach(z=>btn(`Build a ${z.toLowerCase()}. (${COST[z]})`,()=>{if(S.gold<COST[z])return alert('No tienes suficiente oro.');S.gold-=COST[z];t.has.push(z);delete t.warn[z];save();build()}));
 if(t.has.includes('Barracks'))btn('Train two soldiers. (30)',()=>{if(S.gold<30)return alert('No tienes suficiente oro.');S.gold-=30;S.army+=2;save();build()});
 else el('p','Necesitas un cuartel (barracks) para entrenar.','es')}
function president(){scene('room','President Rosa');
 chain([T('l','Welcome. What is your name?',['Pregunta tu nombre','Pregunta tu edad','Pregunta tu país']),T('o','Queremos ser sus amigos.','We want to be your friends'),T('w','Di que vienes de Oakvale.',['i am from oakvale',"i'm from oakvale"])],n=>{
  if(n==3){S.ally=1;S.army+=4;save()}goMap();el('p',n==3?'Sunport is your ally! +4 soldiers.':'Rosa no está convencida. Inténtalo otra vez.')})}
function invade(){scene('street','Mia, scout');chain([numberTask(),numberTask(),numberTask()],n=>{
 if(n>1){S.towns[1]={has:['Houses'],warn:{Houses:1,Farm:1,Hospital:2}};S.happy=Math.min(100,S.happy+10)}else S.army=Math.max(0,S.army-3);
 save();goMap();el('p',n>1?'Redmoor is yours. Take care of its people.':'Perdiste 3 soldados. Practica y vuelve.')})}
function speech(){scene('street','Your people');panel('Your speech','Write three sentences for your people.','Ej.: I am your chief. We have food. We can work.');const i=el('textarea'),out=el('p');i.rows=4;
 btn('Give the speech',async()=>{const text=i.value.trim();if(!text)return;out.textContent='…';say(text);
  try{const a=await ai({text,task:'A short speech of at least 3 sentences to the people.'});if(a.ok){S.happy=Math.min(100,S.happy+8);S.ok.w++;S.xp+=30;save()}out.textContent=a.reply+' '+(a.fix||'')}catch(e){out.textContent=e.message}})}
/* IA */
async function ai(data){const res=await fetch('/api/ai',{method:'POST',body:JSON.stringify({...data,code:S.code,who})}).catch(()=>{throw Error('Sin conexión.')});const j=await res.json().catch(()=>({}));if(!res.ok)throw Error(j.error||'IA no disponible.');return j}
function talk(z){panel(who,'Say hello or ask something.','Habla o escribe en inglés.');const log=el('p'),i=el('textarea'),hist=[];
 const send=async d=>{log.textContent='…';try{const a=await ai({...d,hist:hist.slice(-6)});hist.push('Player: '+(a.heard||d.text),who+': '+a.reply);log.textContent=`You: ${a.heard||d.text} | ${who}: ${a.reply}${a.fix?' | '+a.fix:''}`;say(a.reply);i.value=''}catch(e){log.textContent=e.message}};
 btn('Send',()=>i.value.trim()&&send({text:i.value.trim()}));mic(audio=>send({audio}));btn('Back',()=>visit(z))}
function mic(onDone){let rec;const b=btn('🎤 Speak',async()=>{
 if(rec&&rec.state=='recording')return rec.stop();
 try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[];rec=new MediaRecorder(st);rec.ondataavailable=e=>parts.push(e.data);
  rec.onstop=async()=>{clearTimeout(timer);st.getTracks().forEach(t=>t.stop());b.textContent='🎤 Speak';onDone(await wav(new Blob(parts)))};
  rec.start();b.textContent='⏹ Stop';const timer=setTimeout(()=>rec.state=='recording'&&rec.stop(),20000)}catch(e){alert('Permite el micrófono.')}})}
async function wav(blob){const ac=new AudioContext(),a=await ac.decodeAudioData(await blob.arrayBuffer());ac.close();
 const step=a.sampleRate/16000,d=a.getChannelData(0),n=d.length/step|0,v=new DataView(new ArrayBuffer(44+n*2)),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i*step|0]))*32767,true);
 let s='';new Uint8Array(v.buffer).forEach(c=>s+=String.fromCharCode(c));return btoa(s)}
/* Menús */
function review(){const q=S.review.filter(x=>x.due<=Date.now());if(!q.length){panel('Review','Nothing to review now.','Los errores vuelven una hora después.');return}scene('street','Coach Sam');chain(q.slice(0,5).map(x=>x.a),()=>goMap())}
function skills(){panel('Skills','Correct answers: '+total());for(const k in S.ok)el('p',`${skillName[k]}: nivel ${1+(S.ok[k]/10|0)} (${S.ok[k]})`)}
function settings(){panel('Settings');btn(S.winter?'Season: winter':'Season: summer',()=>{S.winter=!S.winter;save();render();settings()});btn('Spanish help: '+(S.es?'on':'off'),()=>{S.es=!S.es;save();settings()});
 btn('Código de la IA',()=>{const c=prompt('Tu APP_CODE',S.code);if(c!=null){S.code=c.trim();save()}});
 btn('Exportar respaldo',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...S,code:''})]));a.download='woc-respaldo.json';a.click()});
 btn('Importar respaldo',()=>{const f=document.createElement('input');f.type='file';f.onchange=async()=>{try{const d=JSON.parse(await f.files[0].text());if(!d.towns)throw 0;S={...fresh(),...d,code:S.code};save();goMap()}catch(e){alert('Archivo no válido.')}};f.click()})}
top_();goMap();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
