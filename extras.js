// Wallpapers, app order and EyeGPT. Loaded after config.js and before cloud.js.
(()=>{
const g2=(a,b,c)=>`linear-gradient(165deg,${a},${b} 55%,${c})`;
Object.assign(walls,{
 Aurora:g2('#06121f','#0f766e','#7c3aed'),Sunset:g2('#20104a','#be185d','#f59e0b'),Ocean:g2('#03112b','#075985','#22d3ee'),Lava:g2('#160404','#991b1b','#f97316'),
 Grape:g2('#14082b','#6d28d9','#db2777'),Mint:g2('#052e2b','#0d9488','#86efac'),Rose:g2('#3b0a24','#be123c','#fda4af'),Gold:g2('#1c1204','#a16207','#fbbf24'),
 Ice:g2('#0b1c33','#3b82f6','#bae6fd'),Midnight:g2('#000000','#0b1030','#1e3a8a'),Candy:g2('#7c3aed','#ec4899','#fb923c'),Pine:g2('#03140c','#14532d','#65a30d'),
 Stars:'radial-gradient(#fff 1px,#0000 1.6px) 0 0/47px 47px,radial-gradient(#fff8 1px,#0000 1.6px) 23px 31px/71px 71px,#070b1c',
 Dots:'radial-gradient(#ffffff33 2px,#0000 3px) 0 0/28px 28px,#24164a',
 Stripes:'repeating-linear-gradient(45deg,#1e293b 0 24px,#273449 24px 48px)',
 Grid:'linear-gradient(#ffffff14 1px,#0000 1px) 0 0/36px 36px,linear-gradient(90deg,#ffffff14 1px,#0000 1px) 0 0/36px 36px,#0f172a',
 Pitch:'repeating-linear-gradient(0deg,#14532d 0 60px,#166534 60px 120px)',
 Neon:'radial-gradient(circle at 20% 20%,#ec4899aa,#0000 45%),radial-gradient(circle at 80% 75%,#06b6d4aa,#0000 45%),#0b0b16',
 Bubbles:'radial-gradient(circle at 75% 20%,#f59e0b99 0 12%,#0000 13%),radial-gradient(circle at 20% 65%,#38bdf899 0 18%,#0000 19%),#1e1b4b',
 Black:'#000'});
// full-quality wallpapers, kept in IndexedDB (no 1000px shrink)
let urls=[],owner=null,ready=false;
const store=(mode,run)=>new Promise((ok,no)=>{const o=indexedDB.open('eyeWalls',1);o.onupgradeneeded=()=>o.result.createObjectStore('w');o.onerror=()=>no(o.error);
 o.onsuccess=()=>{const t=o.result.transaction('w',mode),r=run(t.objectStore('w'));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onerror=t.onabort=()=>{o.result.close();no(t.error)}}});
const saved=()=>store('readonly',s=>s.get(ME)).then(v=>v||[]);
const show=list=>{urls.forEach(URL.revokeObjectURL);urls=list.map(f=>URL.createObjectURL(f))};
const old=()=>(P.customs||[]).filter(u=>/^data:image\/jpeg;base64,[\w+\/=]+$/.test(u));
const custom=()=>[...urls,...old()].slice(0,3);
// only very large pictures are resized, and only down to 5120px
async function sharp(file){const i=await createImageBitmap(file),k=5120/Math.max(i.width,i.height);if(k>=1&&file.size<2e7)return file;
 const c=document.createElement('canvas'),f=Math.min(1,k);c.width=i.width*f;c.height=i.height*f;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return new Promise(ok=>c.toBlob(ok,'image/jpeg',.95))}

// app order
const DEFAULT=['settings','cloud','messages','eyegpt','drive','soccer'];
const order=()=>[...new Set([...(P.order||DEFAULT),...DEFAULT,...Object.keys(APPS)])].filter(i=>APPS[i]);
let shown='';
function layout(){const o=order();if(o.join()===shown)return;shown=o.join();
 for(const id of o){const a=APPS[id];delete APPS[id];APPS[id]=a}
 $('#home').textContent='';for(const id in APPS){const b=btn($('#home'),'',()=>launch(id));b.className='app';icon(b,id,'');el('span',b,APPS[id].name)}dock()}
window.orderPage=(g,redo)=>{const o=order();o.forEach((id,i)=>{const r=el('div',g);r.className='file';const s=el('span',r,(i+1)+'. '+APPS[id].name);s.style.marginRight='auto';
 for(const[label,d]of[['↑',-1],['↓',1]]){const b=btn(r,label,()=>{const n=[...o];[n[i],n[i+d]]=[n[i+d],n[i]];P.order=n;apply();redo()});b.disabled=!o[i+d];b.setAttribute('aria-label','Move '+APPS[id].name+(d<0?' up':' down'))}});
 btn(g,'Reset to default order',()=>{delete P.order;P.order=null;apply();redo()})};

window.wallPicker=(g,redo)=>{const box=el('div',g),grid=el('div',box);grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px';
 for(const name in walls){const b=btn(grid,'',()=>{P.wall=name;apply();redo()});b.title=name;b.setAttribute('aria-label',name+' wallpaper');b.style.cssText=`height:110px;background:${walls[name]};border:3px solid ${P.wall===name?'var(--a)':'transparent'}`}
 const up=el('input',el('label',box,'Use my own picture'));up.type='file';up.accept='image/*';
 up.onchange=async()=>{try{const list=[await sharp(up.files[0]),...await saved()].slice(0,3);await store('readwrite',s=>s.put(list,ME));show(list);P.wall='My photo 1';apply();redo()}catch(e){notify('Could not save that picture')}};
 if(custom().length)btn(box,'Remove my pictures',async()=>{await store('readwrite',s=>s.delete(ME));show([]);P.customs=[];P.wall='Horizon';apply();redo()})};
const base=apply;apply=()=>{if(typeof ME!=='undefined'&&ME&&ME!==owner){owner=ME;ready=false;show([]);saved().then(show,()=>{}).then(()=>{ready=true;apply()})}
 for(let i=1;i<=3;i++)delete walls['My photo '+i];custom().forEach((u,i)=>walls['My photo '+(i+1)]=`url("${u}") center/cover no-repeat`);
 if(!walls[P.wall]&&!(!ready&&String(P.wall).startsWith('My photo')))P.wall='Horizon';base();layout()};

// EyeGPT: Google Gemini through Firebase AI Logic, so no secret key is in the code
const GUIDE=`You are EyeGPT, the helper built into eyephone, a phone-style website. Keep answers short, friendly and suitable for all ages. When asked how to do something on eyephone, give short numbered steps using only the facts below. If the facts don't cover it, say you're not sure instead of guessing. You can't tap or change anything yourself.
Getting around: tap an app icon to open it. On phones and tablets the bottom bar has Search, Home and Apps (open apps and closing them). On computers the bottom bar has the eyephone launcher and app icons, windows can be dragged, split left or right, minimized or maximized, and right-clicking the home screen gives a menu.
EyeSettings: Account (profile photo, sign out). Appearance (dark theme, wallpapers, your own picture, accent color; up to 3 own pictures). App order (up and down arrows, reset). Display (text size, reduce motion, brightness). Notifications (on or off, message previews, app alerts). Sounds (message sound). Privacy & Security (auto sign-out, blocked users). Storage. About. Password change is not available for online accounts yet.
EyeMessage: type a friend's exact username in the search box and press Enter or tap the name, then type and send. The picture button sends a photo from EyeCloud. Block and Report are at the top of a chat; reports are only saved on that device and no moderator receives them.
EyeCloud: upload photos, view, download or delete them. They are stored only on this device.
EyeGPT: that's you. New chat clears the conversation.
EyeDrive: a racing game. For multiplayer one person creates a room and friends join with its code.
EyeSoccer: a soccer game.`;
let model,loading;
const limit=(p,step)=>Promise.race([p,new Promise((ok,no)=>setTimeout(()=>no(Error('Stuck at: '+step)),60000))]);
function getModel(){return loading||=load().catch(e=>{loading=null;throw e})}
async function load(){if(model)return model;
 if(!window.EYE_APPCHECK)throw Error('setup');
 const at=f=>import(`https://www.gstatic.com/firebasejs/13.5.0/firebase-${f}.js`);
 const[A,C,AI]=await limit(Promise.all([at('app'),at('app-check'),at('ai')]),'downloading Firebase');
 const app=A.initializeApp(window.EYE_FIREBASE,'eyegpt');
 const check=window.eyeCheck||=C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider(window.EYE_APPCHECK),isTokenAutoRefreshEnabled:true});
 await limit(C.getToken(check),'the security check');
 return model=AI.getGenerativeModel(AI.getAI(app,{backend:new AI.GoogleAIBackend()}),{model:window.EYE_AI_MODEL||'gemini-3.5-flash-lite',systemInstruction:GUIDE})}
function rich(d,t){d.textContent='';t.split('```').forEach((part,i)=>{if(i%2)return el('pre',d,part.replace(/^\w*\n/,''));
 part.replace(/^#+ /gm,'').replace(/^\s*\* /gm,'• ').split('**').forEach((s,j)=>el(j%2?'b':'span',d,s))})}
function explain(e){const s=String(e.code||'')+' '+String(e.message||'');
 if(s.includes('setup'))return 'EyeGPT can’t find its key yet. Refresh the page and try again.';
 if(/app-?check|recaptcha/i.test(s))return 'The security check failed. Check the App Check key in Firebase.';
 if(/429|quota/i.test(s))return 'The free limit is used up for now. Try again later.';
 return 'I couldn’t answer that.'}
function eyegpt(m){m.className='full chat gp';const key='eyeGPT_'+ME;let chat=J(key,[]),busy=false;
 const box=el('div',m);box.className='panes open';const pane=el('div',box);pane.className='pane';
 const h=el('div',pane);h.className='head';el('i',h,'✦').className='orb';el('b',h,'EyeGPT');btn(h,'New chat',()=>{if(busy)return;chat=[];W(key,chat);draw()});
 const th=el('div',pane);th.className='thread';const f=el('form',pane);f.className='compose';const i=field(f,'Ask EyeGPT anything');i.maxLength=2000;i.autocomplete='off';el('button',f,'↑').setAttribute('aria-label','Send');
 const bubble=(t,me)=>{const d=el('div',th);d.className=me?'me':'them';me?d.textContent=t:rich(d,t);th.scrollTop=th.scrollHeight;return d};
 const draw=()=>{th.textContent='';chat.forEach(x=>bubble(x.text,x.role==='user'));if(chat.length)return;
  const w=el('section',th);el('i',w,'✦').className='orb big';el('h2',w,'Hi '+ME+', what’s up?');
  for(const q of['How do I change my wallpaper?','How do I message a friend?','How do I move my apps around?','Give me a fun fact'])btn(w,q,()=>{i.value=q;f.requestSubmit()});
  el('small',w,'Runs on Google Gemini. It can make mistakes.')};
 f.onsubmit=async e=>{e.preventDefault();const q=i.value.trim();if(!q||busy)return;busy=true;i.value='';th.querySelector('section')?.remove();bubble(q,true);
  const wait=bubble('');wait.classList.add('dots');for(let n=0;n<3;n++)el('s',wait);
  try{const M=await getModel(),past=[...chat.slice(-20),{role:'user',text:q}];
   const r=await limit(M.generateContentStream({contents:past.map(x=>({role:x.role,parts:[{text:x.text}]}))}),'waiting for Gemini');
   let a='';const it=r.stream[Symbol.asyncIterator]();for(;;){const n=await limit(it.next(),'waiting for Gemini');if(n.done)break;a+=n.value.text();wait.classList.remove('dots');rich(wait,a);th.scrollTop=th.scrollHeight}
   chat.push({role:'user',text:q},{role:'model',text:a});chat=chat.slice(-30);W(key,chat)}
  catch(err){console.error(err);wait.textContent=explain(err);el('small',wait,String(err.message||err).slice(0,220))}
  wait.classList.remove('dots');busy=false;th.scrollTop=th.scrollHeight};
 draw();getModel().catch(()=>{})}
APPS.eyegpt={name:'EyeGPT',cls:'gpt',icon:svg('eye'),mount:eyegpt};
el('style',document.head,`.gpt{background:linear-gradient(135deg,#0f766e,#7c3aed)!important}
.gp .pane{background:radial-gradient(circle at 15% 0,#7c3aed2e,#0000 45%),radial-gradient(circle at 90% 100%,#0d94882e,#0000 45%)}
.orb{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#0d9488,#7c3aed);color:#fff;font-style:normal}.orb.big{width:72px;height:72px;font-size:34px;box-shadow:0 8px 30px #7c3aed77}
.gp .thread section{margin:auto;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}.gp .thread section button{width:min(320px,100%);border-radius:14px}
.gp .thread .me{background:linear-gradient(135deg,#7c3aed,#2563eb)}.gp .thread>div{white-space:pre-wrap;line-height:1.45;padding:10px 15px}.gp .thread div div{all:unset}
.gp pre{white-space:pre-wrap;background:#0003;padding:10px;border-radius:10px}.gp .compose button{background:linear-gradient(135deg,#0d9488,#7c3aed)}
.dots s{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:currentColor;animation:dot 1s infinite}.dots s:nth-child(2){animation-delay:.15s}.dots s:nth-child(3){animation-delay:.3s}@keyframes dot{40%{translate:0 -6px;opacity:.4}}
.app i,.ic{box-shadow:inset 0 1px 0 #fff5,0 8px 18px #0006;background-image:linear-gradient(160deg,#ffffff38,#0000 55%)}
.app span{text-shadow:0 1px 4px #000a;font-weight:600;margin-top:2px}.win{border:1px solid #fff3;border-radius:18px}#widget{text-shadow:0 2px 14px #0008}`);
apply();
})();
