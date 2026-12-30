// EyeStore: downloadable apps, mini games, and friends' game stats
(()=>{
const css=el('style',document.head);
// same line style as the built-in icons: white outline with a peach accent
Object.assign(I,{
store:'M5 8h14l-1 12H6L5 8zM9 8V7a3 3 0 0 1 6 0v1|M12 12a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
snake:'M4 18h6a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7|M18 4a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
merge:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4z|M13 13h7v7h-7z',
ttt:'M9 4v16M15 4v16M4 9h16M4 15h16|M12 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3z',
memory:'M4 7h10v13H4zM9 4h11v13h-3|M9 11a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z',
react:'M13 3L5 13h6l-1 8 9-11h-6z|M18 17a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
calc:'M6 3h12v18H6zM9 7h6M9 12h1M14 12h1M9 16h1|M14.5 14.5a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 0 0 0-3.6z',
pad:'M6 3h9l4 4v14H6zM9 11h7M9 15h5|M9 6a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3z',
timer:'M12 6a7.5 7.5 0 1 0 0 15a7.5 7.5 0 0 0 0-15zM10 3h4M12 9v4|M12 12a1.7 1.7 0 1 0 0 3.4a1.7 1.7 0 0 0 0-3.4z',
paint:'M4 20l3-1L19 7l-2-2L5 17zM14 8l2 2|M18 16a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z',
cdown:'M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9|M12 16.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3z',
pass:'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4|M12 14a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
units:'M4 16L16 4l4 4L8 20zM9 11l2 2M12 8l2 2|M7 14.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3z',
tip:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6|M15 14a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 0 0 0-3.2z',
todo:'M5 4h14v16H5zM8 10l2 2 5-5M8 16h5|M16.5 14.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3z',
flash:'M8 3h8v4l-2 3v11h-4V10L8 7zM8 7h8|M12 12a1.3 1.3 0 1 0 0 2.6a1.3 1.3 0 0 0 0-2.6z',
pomo:'M12 7c-10 0-10 14 0 14s10-14 0-14zM12 7V3M9 5l3 2 3-2|M12 12a2 2 0 1 0 0 4a2 2 0 0 0 0-4z',
color:'M12 3s7 8 7 12a7 7 0 0 1-14 0c0-4 7-12 7-12z|M12 13a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z',
world:'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18|M12 10a2 2 0 1 0 0 4a2 2 0 0 0 0-4z'});
const add=(id,name,emoji,color,about,mount,get=1)=>{APPS[id]={name,cls:'x-'+id,icon:I[id]?svg(id):emoji,about,mount,get};css.textContent+=`.x-${id}{background-color:${color}!important}`};
css.textContent+=`.st{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px;overflow:auto;text-align:center}.st .card{width:min(440px,100%);padding:12px;border-radius:14px;background:#8882;text-align:left;display:flex;flex-wrap:wrap;align-items:center;gap:8px}.st .card span{flex:1;min-width:150px}.st .card small{display:block;opacity:.7}.st .tabs{display:flex;gap:8px}.st .on{background:var(--a);color:#fff}.st .gr{display:grid;gap:6px;width:min(300px,100%)}.st .gr button{aspect-ratio:1;font-size:24px;padding:0}.st canvas{width:min(320px,100%);border-radius:12px;touch-action:none}.st textarea{width:100%;flex:1;min-height:200px}`;
// ---- stats (saved on your public profile so friends can read them) ----
function rec(g,{r,score,low}){const all=users(),me={...all[ME]},st={...me.stats},s={n:0,w:0,l:0,d:0,...st[g]};s.n++;if(r)s[r]++;if(score!=null&&(s.best==null||(low?score<s.best:score>s.best)))s.best=score;s.at=Date.now();st[g]=s;me.stats=st;W('eyeUsers',{...all,[ME]:me});open.store?.m.redraw?.()}
addEventListener('message',e=>{if(e.origin!==location.origin||e.data?.eye!=='stat'||!ME)return;const d=e.data;if(d.game==='soccer')rec('soccer',{r:d.r,score:d.goals});if(d.game==='drive')rec('drive',{r:d.place===1?'w':'l',score:d.time,low:true});});
css.textContent+=`.as{display:flex;flex-direction:column;height:100%;text-align:left}.as .pg{flex:1;overflow:auto;padding:14px 20px}.as h1{font-size:34px;font-weight:800;margin:0 0 14px}.as h2{font-size:21px;margin:22px 0 4px}.as .row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #8884}.as .row>span{flex:1;min-width:0}.as .row b,.as .row small{display:block}.as small{opacity:.6}.as .act{display:flex;flex-direction:column;align-items:center;gap:4px}.as .act button{border:0;border-radius:99px;min-width:72px;padding:6px 14px;min-height:0;background:#8883;color:#007aff;font-weight:700}.as .act button+button{background:none;font-size:11px;font-weight:400;padding:0;opacity:.7}.as .hero{background-image:linear-gradient(150deg,#ff7a45,#7c2d9c 55%,#1d2a6b);border-radius:20px;padding:18px;color:#fff;box-shadow:0 10px 28px #0004}.as .hero small{color:#fff;opacity:.8;font-weight:700}.as .hero h3{font-size:28px;margin:4px 0}.as .hero p{margin:0 0 70px}.as .hero .row{border:0;border-top:1px solid #fff5;padding-bottom:0}.as .hero .act button{background:#fff3;color:#fff}.as input{width:100%;box-sizing:border-box;border-radius:12px;margin-bottom:6px}.as .card{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #8884}.as .card span{flex:1}.as nav{display:flex;border-top:1px solid #8884}.as nav button{flex:1;background:none;border:0;color:inherit;display:flex;flex-direction:column;align-items:center;padding:6px}.as nav i{font-style:normal;font-size:20px}.as nav .on{color:#007aff}`;
// ---- store ----
let tab='today';
function setApps(l){P.apps=l;apply()}
function store(m){m.className='full';let q='';
 const row=(list,id)=>{const a=APPS[id],c=el('div',list);c.className='row';icon(c,id,'ic');const s=el('span',c);el('b',s,a.name);el('small',s,a.about);pill(c,id)};
 const pill=(c,id)=>{const a=APPS[id],w=el('div',c);w.className='act';
  if(has(id)){btn(w,'OPEN',()=>launch(id));sure(w,'Delete',()=>{close(id);setApps(P.apps.filter(x=>x!==id));draw()}).classList?.add('del')}
  else btn(w,'GET',e=>{const b=w.firstChild;b.textContent='•••';b.disabled=true;setTimeout(()=>{setApps([...(P.apps||[]),id]);notify(a.name+' installed');draw()},900)})};
 const ids=()=>Object.keys(APPS).filter(i=>APPS[i].get);
 const list=(box,title,arr)=>{if(title)el('h2',box,title);const l=el('div',box);arr.forEach(i=>row(l,i));if(!arr.length)el('p',l,'No results')};
 const draw=()=>{m.textContent='';const wrap=el('div',m);wrap.className='as';const box=el('div',wrap);box.className='pg';
  const names={today:['Today','★'],apps:['Apps','▦'],search:['Search','⌕'],friends:['Friends','☺']};if(!names[tab])tab='today';
  if(tab==='today')el('small',box,new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}).toUpperCase());
  el('h1',box,names[tab][0]);
  if(tab==='today'){const all=ids(),f=all[new Date().getDate()%all.length];if(f){const h=el('div',box);h.className="hero";el('small',h,'APP OF THE DAY');el('h3',h,APPS[f].name);el('p',h,APPS[f].about);const b=el('div',h);b.className='row';icon(b,f,'ic');const t=el('span',b);el('b',t,APPS[f].name);pill(b,f)}list(box,'Try these',all.filter(i=>i!==f).slice(0,4))}
  else if(tab==='apps'){list(box,'Games',ids().filter(i=>i==='drive'||i==='soccer'));list(box,'All apps',ids().filter(i=>i!=='drive'&&i!=='soccer'))}
  else if(tab==='search'){const i=el('input',box);i.placeholder='Apps and games';i.value=q;const out=el('div',box),find=()=>{out.textContent='';list(out,'',ids().filter(k=>(APPS[k].name+' '+APPS[k].about).toLowerCase().includes(q.toLowerCase())))};i.oninput=()=>{q=i.value;find()};find()}
  else friends(box);
  const nav=el('nav',wrap);for(const k in names){const b=btn(nav,'',()=>{tab=k;draw()});el('i',b,names[k][1]);el('small',b,names[k][0]);if(k===tab)b.className='on'}};
 const friends=box=>{
  const f=el('form',box),i=field(f,'Friend’s exact username');el('button',f,'Add friend');
  f.onsubmit=e=>{e.preventDefault();const n=i.value.trim().toLowerCase();if(!/^[a-z0-9_]{3,16}$/.test(n)||n===ME)return notify('Enter a friend’s username');window.lookUp?.(n);if(!window.EYE_FIREBASE&&!users()[n])return notify('No user found');P.friends=[...new Set([...(P.friends||[]),n])];apply();draw()};
  for(const n of[ME,...(P.friends||[])]){window.lookUp?.(n);const u=users()[n],c=el('div',box);c.className='card';avatar(c,n);const s=el('span',c);el('b',s,n===ME?'You':u?.name||n);
   const games=Object.entries(u?.stats||{}).sort((a,b)=>b[1].at-a[1].at),ago=t=>{const x=(Date.now()-t)/6e4;return x<60?Math.max(1,x|0)+' min ago':x<1440?(x/60|0)+' h ago':(x/1440|0)+' days ago'};
   el('small',s,games.length?'Last played '+(APPS[games[0][0]]?.name||games[0][0])+', '+ago(games[0][1].at):u?'No games played yet':'Loading, or no such user');
   if(n!==ME)sure(c,'Remove',()=>{P.friends=P.friends.filter(x=>x!==n);apply();draw()});
   for(const[g,v]of games){const r=el('small',c,`${APPS[g]?.name||g}: ${+v.n} played`+(v.w||v.l||v.d?` · ${+v.w}W ${+v.l}L ${+v.d}D`:'')+(v.best!=null?` · best ${+v.best}${g==='react'?' ms':g==='drive'?' s':g==='memory'?' moves':g==='soccer'?' goals':''}`:''));r.style.width='100%'}}};
 m.redraw=()=>{if(!m.contains(document.activeElement)||document.activeElement.tagName!=='INPUT')draw()};draw()}
add('store','EyeStore','🛍️','#0a84ff','',store,0);
// ---- apps ----
const page=m=>{m.className='full';const b=el('div',m);b.className='st';b.style.height='100%';return b};
const live=m=>m.isConnected&&!m.closest('.min');
const grid=(b,n)=>{const g=el('div',b);g.className='gr';g.style.gridTemplateColumns=`repeat(${n},1fr)`;return g};
const arrows=(m,c,f)=>{c.tabIndex=0;c.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();f(d)}};let s;c.onpointerdown=e=>{s=[e.clientX,e.clientY];c.focus()};c.onpointerup=e=>{const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.hypot(x,y)>20)f(Math.abs(x)>Math.abs(y)?[Math.sign(x),0]:[0,Math.sign(y)])};c.style.touchAction='none';setTimeout(()=>c.focus())};
add('calc','Calculator','🧮','#374151','Quick sums.',m=>{const b=page(m),o=el('h2',b,'0'),g=grid(b,4);let s='';for(const k of'789/456*123-0.=+C')btn(g,k,()=>{if(k==='C')s='';else if(k==='='){try{s=String(+Function('return('+s+')')().toFixed(8))}catch(e){s=''}}else s+=k;o.textContent=s||'0'})});
add('pad','Notes','📝','#a16207','A private notepad.',m=>{const b=page(m),a=el('textarea',b);a.value=P.pad||'';a.maxLength=5000;a.oninput=()=>{P.pad=a.value;apply()}});
add('timer','Stopwatch','⏱️','#0f766e','Time anything.',m=>{const b=page(m),o=el('h1',b,'0.0 s');let start=0,sum=0;const now=()=>sum+(start?Date.now()-start:0);btn(b,'Start / Stop',()=>{if(start){sum=now();start=0}else start=Date.now()});btn(b,'Reset',()=>{sum=0;start=0});const t=setInterval(()=>{if(!m.isConnected)return clearInterval(t);o.textContent=(now()/1000).toFixed(1)+' s'},100)});
add('paint','Sketch','🎨','#9d174d','Doodle with your finger.',m=>{const b=page(m),col=el('input',b),c=el('canvas',b),g=c.getContext('2d');col.type='color';col.value='#e11d48';c.width=c.height=640;const clear=()=>{g.fillStyle='#fff';g.fillRect(0,0,640,640)};clear();btn(b,'Clear',clear);let last;const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*640/r.height]};c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=at(e)};c.onpointerup=()=>last=null;c.onpointermove=e=>{if(!last)return;const p=at(e);g.strokeStyle=col.value;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(...last);g.lineTo(...p);g.stroke();last=p}});

add('cdown','Countdown','⏳','#7c3aed','Set a timer that counts down.',m=>{const b=page(m),o=el('h1',b,'05:00'),row=el('div',b);row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;justify-content:center';
 const mins=el('input',row);mins.type='number';mins.min=0;mins.max=180;mins.value=5;mins.style.width='72px';el('span',row,'min');
 const secs=el('input',row);secs.type='number';secs.min=0;secs.max=59;secs.value=0;secs.style.width='72px';el('span',row,'sec');
 let left=0,end=0,run=false;const fmt=n=>{const m=Math.floor(n/60),s=n%60;return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0')};
 const tick=()=>{if(!run)return;left=Math.max(0,Math.ceil((end-Date.now())/1000));o.textContent=fmt(left);if(!left){run=false;o.textContent='Done!';o.style.color='var(--a)';try{navigator.vibrate?.([200,100,200])}catch(e){}notify('Countdown finished')}};
 btn(b,'Start',()=>{if(run)return;const t=(+mins.value||0)*60+(+secs.value||0);if(t<=0)return;left=t;end=Date.now()+t*1000;run=true;o.style.color='';tick()});
 btn(b,'Pause',()=>{if(!run)return;run=false;left=Math.max(0,Math.ceil((end-Date.now())/1000));mins.value=Math.floor(left/60);secs.value=left%60});
 btn(b,'Reset',()=>{run=false;left=0;o.textContent=fmt((+mins.value||0)*60+(+secs.value||0));o.style.color=''});
 const t=setInterval(()=>{if(!m.isConnected)return clearInterval(t);tick()},200)});
add('pass','Password','🔐','#0f766e','Generate a strong password.',m=>{const b=page(m),o=el('h2',b,'—');o.style.cssText='word-break:break-all;font-family:ui-monospace,monospace;font-size:18px;user-select:all';
 const len=el('input',b);len.type='number';len.min=6;len.max=64;len.value=16;len.style.width='80px';el('span',b,' length');
 const opts=el('div',b);opts.style.cssText='display:flex;flex-wrap:wrap;gap:8px;justify-content:center';
 const mk=(lab,on)=>{const l=el('label',opts);l.style.cssText='display:flex;gap:4px;align-items:center';const c=el('input',l);c.type='checkbox';c.checked=on;el('span',l,lab);return c};
 const u=mk('A–Z',1),l=mk('a–z',1),n=mk('0–9',1),s=mk('!@#',1);
 const gen=()=>{const pools=[];if(u.checked)pools.push('ABCDEFGHJKLMNPQRSTUVWXYZ');if(l.checked)pools.push('abcdefghijkmnopqrstuvwxyz');if(n.checked)pools.push('23456789');if(s.checked)pools.push('!@#$%&*?-_+');
  if(!pools.length){o.textContent='Pick at least one set';return}const all=pools.join('');let p='';for(let i=0;i<pools.length;i++)p+=pools[i][Math.random()*pools[i].length|0];
  while(p.length<(+len.value||16))p+=all[Math.random()*all.length|0];o.textContent=[...p].sort(()=>Math.random()-.5).join('')};
 btn(b,'Generate',gen);btn(b,'Copy',async()=>{try{await navigator.clipboard.writeText(o.textContent);notify('Copied')}catch(e){notify('Select & copy manually')}});gen()});
add('units','Units','📐','#1d4ed8','Convert length, weight, temperature.',m=>{const b=page(m),cats={Length:{m:1,km:1e-3,cm:100,mm:1e3,mi:0.000621371,yd:1.09361,ft:3.28084,in:39.3701},Weight:{kg:1,g:1e3,mg:1e6,lb:2.20462,oz:35.274},Temp:{C:1,F:1,K:1}};
 const cat=el('select',b),from=el('select',b),to=el('select',b),inp=el('input',b),out=el('h2',b,'—');inp.type='number';inp.value=1;inp.style.width='120px';
 Object.keys(cats).forEach(k=>{const o=el('option',cat,k);o.value=k});
 const fill=()=>{from.textContent=to.textContent='';Object.keys(cats[cat.value]).forEach(u=>{el('option',from,u).value=u;el('option',to,u).value=u});to.selectedIndex=1;go()};
 const go=()=>{const c=cat.value,a=+inp.value,fu=from.value,tu=to.value;if(c==='Temp'){let x=a;if(fu==='F')x=(a-32)*5/9;else if(fu==='K')x=a-273.15;if(tu==='F')x=x*9/5+32;else if(tu==='K')x=x+273.15;out.textContent=x.toFixed(4)+' '+tu}else{const base=a/cats[c][fu];out.textContent=(base*cats[c][tu]).toFixed(6).replace(/\.?0+$/,'')+' '+tu}};
 cat.onchange=from.onchange=to.onchange=inp.oninput=go;fill()});
add('tip','Tip','💸','#b45309','Split a bill and add a tip.',m=>{const b=page(m),bill=el('input',b),tip=el('input',b),people=el('input',b),o=el('div',b);
 bill.type=tip.type=people.type='number';bill.placeholder='Bill';tip.placeholder='Tip %';people.placeholder='People';bill.value=50;tip.value=18;people.value=2;
 [bill,tip,people].forEach(i=>i.style.width='100px');
 const go=()=>{const B=+bill.value||0,T=(+tip.value||0)/100,n=Math.max(1,+people.value||1),tipAmt=B*T,tot=B+tipAmt;o.innerHTML=`<b>Tip</b> $${tipAmt.toFixed(2)}<br><b>Total</b> $${tot.toFixed(2)}<br><b>Each</b> $${(tot/n).toFixed(2)}`};
 bill.oninput=tip.oninput=people.oninput=go;go()});
add('todo','Todo','✅','#15803d','Checklist that saves on this device.',m=>{const b=page(m),list=el('div',b),row=el('div',b);row.style.cssText='display:flex;gap:8px;width:100%';
 const inp=el('input',row);inp.placeholder='New task';inp.style.flex='1';inp.maxLength=120;
 let items=Array.isArray(P.todo)?P.todo.map(x=>({...x})):[] ;
 const save=()=>{P.todo=items;apply()};
 const draw=()=>{list.textContent='';if(!items.length){el('small',list,'No tasks yet');return}
  items.forEach((it,i)=>{const r=el('div',list);r.style.cssText='display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:6px 0;border-bottom:1px solid #8883';
   const c=el('input',r);c.type='checkbox';c.checked=!!it.done;c.onchange=()=>{it.done=c.checked;save();draw()};
   const s=el('span',r,it.t);s.style.cssText='flex:1;'+(it.done?'text-decoration:line-through;opacity:.55':'');
   btn(r,'✕',()=>{items.splice(i,1);save();draw()}).style.cssText='padding:2px 8px;border:0;background:transparent;opacity:.6'})};
 btn(row,'Add',()=>{const t=inp.value.trim();if(!t)return;items.unshift({t,done:false});inp.value='';save();draw()});
 inp.onkeydown=e=>{if(e.key==='Enter')row.lastChild.click()};draw()});
add('flash','Flashlight','🔦','#eab308','Full-screen light for dark rooms.',m=>{const b=page(m);b.style.cssText='height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#111;color:#fff';
 let on=false;const o=el('div',b);o.style.cssText='width:120px;height:120px;border-radius:50%;background:#333;box-shadow:0 0 0 0 #ff0';
 const lab=el('b',b,'Off');
 const set=v=>{on=v;lab.textContent=on?'On — tap to turn off':'Off — tap to turn on';o.style.background=on?'#fff':'#333';o.style.boxShadow=on?'0 0 80px 40px #fffd':'none';b.style.background=on?'#fafafa':'#111';b.style.color=on?'#111':'#fff';m.style.background=on?'#fff':'';try{if(on)document.documentElement.requestFullscreen?.()}catch(e){}};
 o.onclick=b.onclick=()=>set(!on);btn(b,'Toggle',()=>set(!on));set(false)});
add('pomo','Pomodoro','🍅','#dc2626','25 min focus, 5 min break.',m=>{const b=page(m),o=el('h1',b,'25:00'),mode=el('b',b,'Focus');mode.style.opacity='.7';
 let left=25*60,run=false,focus=true,end=0;
 const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 const applyMode=()=>{left=(focus?25:5)*60;o.textContent=fmt(left);mode.textContent=focus?'Focus':'Break';b.style.borderTop=focus?'4px solid #dc2626':'4px solid #16a34a'};
 const tick=()=>{if(!run)return;left=Math.max(0,Math.ceil((end-Date.now())/1000));o.textContent=fmt(left);if(!left){run=false;notify(focus?'Focus done — take a break':'Break over — back to work');focus=!focus;applyMode();try{navigator.vibrate?.([120,80,120])}catch(e){}}};
 btn(b,'Start / Pause',()=>{if(run){run=false;left=Math.max(0,Math.ceil((end-Date.now())/1000))}else{end=Date.now()+left*1000;run=true}});
 btn(b,'Skip',()=>{run=false;focus=!focus;applyMode()});
 btn(b,'Reset',()=>{run=false;focus=true;applyMode()});
 applyMode();const t=setInterval(()=>{if(!m.isConnected)return clearInterval(t);tick()},200)});
add('color','Color','🎨','#db2777','Pick a color and copy its hex.',m=>{const b=page(m),inp=el('input',b),sw=el('div',b),hex=el('h2',b,'#e11d48');
 inp.type='color';inp.value='#e11d48';inp.style.cssText='width:100%;height:48px;padding:0;border:0';
 sw.style.cssText='width:100%;height:100px;border-radius:12px;background:#e11d48';
 const go=()=>{hex.textContent=inp.value;sw.style.background=inp.value};inp.oninput=go;
 btn(b,'Copy hex',async()=>{try{await navigator.clipboard.writeText(inp.value);notify('Copied '+inp.value)}catch(e){notify(inp.value)}});
 const rand=()=>{inp.value='#'+Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0');go()};btn(b,'Random',rand);go()});
add('world','World Clock','🌍','#0369a1','Local time plus a few cities.',m=>{const b=page(m),box=el('div',b);box.style.cssText='width:100%;text-align:left';
 const zones=[['Local',undefined],['New York','America/New_York'],['London','Europe/London'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney'],['UTC','UTC']];
 const rows=zones.map(([name,tz])=>{const r=el('div',box);r.style.cssText='display:flex;justify-content:space-between;padding:10px 4px;border-bottom:1px solid #8883';el('span',r,name);const t=el('b',r,'—');return[t,tz]});
 const tick=()=>{const now=new Date();rows.forEach(([t,tz])=>{try{t.textContent=tz?now.toLocaleTimeString(undefined,{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit'}):now.toLocaleTimeString()}catch(e){t.textContent='—'}})};
 tick();const id=setInterval(()=>{if(!m.isConnected)return clearInterval(id);tick()},1000)});

apply();
})();
