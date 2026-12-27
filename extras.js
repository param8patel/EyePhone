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
const custom=()=>(P.customs||[]).filter(u=>/^data:image\/jpeg;base64,[\w+\/=]+$/.test(u));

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
 up.onchange=async()=>{try{const u=await shrink(up.files[0]),list=[u,...custom()].slice(0,3);P.customs=list;P.wall='My photo 1';apply();redo()}catch(e){notify('That file is not a picture')}};
 if(custom().length)btn(box,'Remove my pictures',()=>{P.customs=[];P.wall='Horizon';apply();redo()})};

const base=apply;apply=()=>{for(let i=1;i<=3;i++)delete walls['My photo '+i];custom().forEach((u,i)=>walls['My photo '+(i+1)]=`url("${u}") center/cover`);
 if(!walls[P.wall])P.wall='Horizon';base();layout()};

// EyeGPT: Google Gemini through Firebase AI Logic, so no secret key is in the code
let model;
async function getModel(){if(model)return model;
 if(!window.EYE_APPCHECK)throw Error('setup');
 const at=f=>import(`https://www.gstatic.com/firebasejs/13.5.0/firebase-${f}.js`);
 const[A,C,AI]=await Promise.all([at('app'),at('app-check'),at('ai')]);
 const app=A.initializeApp(window.EYE_FIREBASE,'eyegpt');
 C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider(window.EYE_APPCHECK),isTokenAutoRefreshEnabled:true});
 return model=AI.getGenerativeModel(AI.getAI(app,{backend:new AI.GoogleAIBackend()}),{model:window.EYE_AI_MODEL||'gemini-3.8-flash',systemInstruction:'You are EyeGPT, the friendly assistant built into eyephone. Keep answers short, clear and suitable for all ages.'})}
function eyegpt(m){m.className='full chat';const key='eyeGPT_'+ME;let chat=J(key,[]),busy=false;
 const box=el('div',m);box.className='panes open';const pane=el('div',box);pane.className='pane';
 const h=el('div',pane);h.className='head';el('b',h,'EyeGPT');btn(h,'New chat',()=>{if(busy)return;chat=[];W(key,chat);draw()});
 const th=el('div',pane);th.className='thread';const f=el('form',pane);f.className='compose';const i=field(f,'Ask EyeGPT');i.maxLength=2000;el('button',f,'↑').setAttribute('aria-label','Send');
 const bubble=(t,me)=>{const d=el('div',th,t);d.className=me?'me':'them';d.style.whiteSpace='pre-wrap';th.scrollTop=th.scrollHeight;return d};
 const draw=()=>{th.textContent='';bubble('Hi, I’m EyeGPT. I run on Google Gemini and can make mistakes.');chat.forEach(x=>bubble(x.text,x.role==='user'))};
 f.onsubmit=async e=>{e.preventDefault();const q=i.value.trim();if(!q||busy)return;busy=true;i.value='';bubble(q,true);const wait=bubble('Thinking…');
  try{const M=await getModel(),past=[...chat.slice(-20),{role:'user',text:q}];
   const r=await M.generateContent({contents:past.map(x=>({role:x.role,parts:[{text:x.text}]}))});
   const a=r.response.text();chat.push({role:'user',text:q},{role:'model',text:a});chat=chat.slice(-30);W(key,chat);wait.textContent=a}
  catch(err){wait.textContent=err.message==='setup'?'EyeGPT needs one-time setup. See EYEGPT-SETUP.txt.':'I couldn’t answer that. '+(err.message||'').slice(0,200);i.value=q}
  busy=false;th.scrollTop=th.scrollHeight};
 draw()}
APPS.eyegpt={name:'EyeGPT',cls:'gpt',icon:svg('eye'),mount:eyegpt};
el('style',document.head,'.gpt{background:linear-gradient(135deg,#0f766e,#7c3aed)!important}');
apply();
})();
