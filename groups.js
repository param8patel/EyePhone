// EyeMessage tabs: Messages + Group Channel (public channels, private chats, voice max 7)
(()=>{
const css=document.createElement('style');css.textContent=`.gm{display:flex;flex-direction:column;height:100%}.gm>nav{display:flex}.gm>nav button{flex:1;border-radius:0}.gm>nav .on{background:var(--a);color:#fff}
.gm>.body{flex:1;min-height:0;overflow:hidden;position:relative}.gc{display:flex;height:100%;background:#313338;color:#eee}.gc aside{width:190px;flex:none;overflow:auto;background:#2b2d31;padding:6px}
.gc aside button{display:block;width:100%;text-align:left;background:none;color:#ccc;border:0;padding:7px}.gc aside .on{background:#404249;color:#fff}.gc aside .sub{padding-left:22px;font-size:.9em}
.gc section{flex:1;display:flex;flex-direction:column;min-width:0}.gc header{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;border-bottom:1px solid #0004}.gc header b{margin-right:auto}
.gc header button,.gc form button{background:#5865f2;color:#fff;border:0}.gc .log{flex:1;overflow:auto;padding:8px;overflow-wrap:anywhere}.gc .log p{margin:4px 0}.gc form{display:flex;gap:6px;padding:8px}.gc input{flex:1;min-width:0}@media(max-width:600px){.gc aside{width:130px}}`;css.textContent+=`
.gm>nav{gap:4px;margin:8px auto;padding:3px;border-radius:12px;background:#8883;width:min(360px,92%)}.gm>nav button{border:0;border-radius:9px;background:none;font-weight:600;padding:6px}.gm>nav .on{background:linear-gradient(135deg,#2f9bff,#5865f2);box-shadow:0 2px 8px #0004}
.gm .side{width:300px;background:#8881}.gm .side:before{content:'Messages';font:800 28px system-ui;padding:4px 6px}.gm .side input{border-radius:12px;border:0;background:#8883;padding:9px 12px}
.gm .row{border-radius:14px;padding:10px 8px;gap:10px}.gm .row:hover{background:#8882}.gm .row.sel{background:linear-gradient(135deg,#0a84ff,#3f6cf6);color:#fff}
.gm .row .av,.gm .head .av{width:44px;height:44px;border-radius:50%;background:linear-gradient(160deg,#a5b4c8,#6b778c);color:#fff;display:grid;place-items:center;object-fit:cover;font-weight:700}
.gm .pane>.head{background:#8881;justify-content:center;gap:10px}.gm .head b{margin-right:auto;font-size:17px}.gm .head button{border:0;border-radius:99px;background:#8883;font-size:13px;padding:6px 12px}
.gm .thread div{padding:9px 14px;max-width:72%;line-height:1.35;animation:up .2s}.gm .thread .me{background:linear-gradient(180deg,#3ba2ff,#0a7cff);color:#fff;border-bottom-right-radius:5px}.gm .thread .them{background:#8883;border-bottom-left-radius:5px}
.gm .compose input{padding:10px 16px;border:1px solid #8886;background:none}@keyframes up{from{opacity:0;transform:translateY(8px)}}
.gc{background:#313338;color:#dbdee1}.gc aside{width:230px;padding:0 8px 8px}.gc h3{margin:0 -8px 8px;padding:14px 16px;border-bottom:1px solid #0006;color:#fff;font-size:16px}.gc aside small{display:block;padding:8px;font-size:11px;font-weight:800;letter-spacing:.08em;color:#949ba4}
.gc aside button{border-radius:8px;font-weight:600;color:#949ba4;margin:2px 0;padding:8px 10px}.gc aside button:hover{background:#35373c;color:#dbdee1}.gc aside button.on{background:#404249;color:#fff}.gc aside .sub{width:calc(100% - 14px);margin-left:14px;padding-left:10px;border-left:2px solid #4e5058;border-radius:0 8px 8px 0}
.gc header{padding:12px 16px;box-shadow:0 2px 6px #0004}.gc header b{color:#fff;font-size:17px}.gc header small{opacity:.6;width:100%;order:3}.gc header button{border-radius:8px;padding:6px 12px;font-size:13px}
.gc .gmsg{display:flex;gap:12px;padding:2px 8px;border-radius:6px;margin-top:12px}.gc .gmsg.same{margin-top:0}.gc .gmsg:hover{background:#2e3035}.gc .gmsg>.av{width:40px;height:40px;border-radius:50%;flex:none;display:grid;place-items:center;background:#5865f2;color:#fff;font-weight:700;object-fit:cover}.gc .same .gap{width:40px;flex:none}.gc .gmsg p{margin:2px 0;line-height:1.4}.gc .gmsg time{font-size:11px;color:#949ba4;margin-left:8px}
.gc .hi{margin:24px 8px}.gc .hi h2{color:#fff;margin:0;font-size:26px}
.gc form{padding:0 16px 14px}.gc form input{background:#383a40;border:0;border-radius:10px;color:#fff;padding:12px 16px}.gc form button{border-radius:10px;padding:0 18px}
@media(max-width:600px){.gc aside{width:128px}.gm .side{width:100%}.gc .gmsg>.av,.gc .same .gap{width:30px;height:30px}}`;css.textContent+=`.gc aside button.vc{width:calc(100% - 30px);margin-left:30px;font-size:13px;padding:5px 8px}.gc aside button.vc.live{background:#248046;color:#fff}.gc aside .who{margin-left:48px;font-size:12px;color:#949ba4}`;css.textContent+=`.tools button{background:none;border:0;color:inherit;opacity:.7;font-size:12px;padding:2px 6px;cursor:pointer}`;document.head.append(css);
window.nm=n=>(window.lookUp?.(n),users()[n]?.name||n);
// Edit and Delete on your own messages. ref is a Firestore doc; without one, a direct message is changed.
let openMsg;
window.msgTools=(node,x,ref,redraw)=>{const key=x.id||x.t,box=el('span',node);box.className='tools';
 const save=async text=>{try{const online=window.EYE_FIREBASE||ref,doc=ref||(online&&firebase.firestore().doc('messages/'+x.id));
   if(online)await(text===null?doc.delete():doc.update({text,edited:true}));
   else{const all=J('eyeMsgs',[]),same=m=>m.t===x.t&&m.from===x.from&&m.to===x.to;W('eyeMsgs',text===null?all.filter(m=>!same(m)):all.map(m=>same(m)?{...m,text,edited:true}:m));redraw()}
  }catch(e){notify('Could not change it. Publish the new Firebase rules.')}};
 const b=(label,f)=>{btn(box,label,e=>{}).onclick=e=>{e.stopPropagation();f()}};
 const show=()=>{box.textContent='';if(openMsg!==key)return b('⋯',()=>{openMsg=key;show()});
  if(!x.img)b('Edit',()=>{const t=(prompt('Edit message',x.text)||'').trim().slice(0,1000);openMsg=null;show();if(t&&t!==x.text)save(t)});
  b('Delete',()=>{if(confirm('Delete this message for everyone?'))save(null)});b('✕',()=>{openMsg=null;show()})};
 if(x.edited){const s=el('small',node,' (edited)');s.style.cssText='display:inline;opacity:.6'}
 node.append(box);show()};
const orig=APPS.messages.mount;
let call=null;
const db=()=>firebase.firestore();
async function leave(){const c=call;if(!c)return;call=null;c.off.forEach(f=>f());clearInterval(c.beat);Object.values(c.peers).forEach(p=>p.pc.close());c.mic.getTracks().forEach(t=>t.stop());await c.ref.collection('voice').doc(ME).delete().catch(()=>{});c.redraw()}
async function join(ref,redraw){await leave();let mic;try{
 const here=(await ref.collection('voice').get()).docs.filter(d=>d.id!==ME&&Date.now()-d.data().t<40000).map(d=>d.id);
 if(here.length>=7)return notify('Voice is full (7 max)');
 mic=await navigator.mediaDevices.getUserMedia({audio:true});
 const c=call={id:ref.id,ref,mic,peers:{},off:[],redraw},sig=ref.collection('signals'),start=Date.now();
 const beat=()=>ref.collection('voice').doc(ME).set({t:Date.now()});await beat();c.beat=setInterval(beat,15000);
 const peer=n=>{c.peers[n]?.pc.close();const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),a=new Audio();a.autoplay=true;mic.getTracks().forEach(t=>pc.addTrack(t,mic));pc.ontrack=e=>{a.srcObject=e.streams[0];a.play().catch(()=>{})};c.peers[n]={pc,a};return pc};
 const send=async(to,pc)=>{await new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();pc.addEventListener('icegatheringstatechange',()=>pc.iceGatheringState==='complete'&&ok());setTimeout(ok,3000)});await sig.add({from:ME,to,t:Date.now(),type:pc.localDescription.type,sdp:pc.localDescription.sdp})};
 c.off.push(sig.where('to','==',ME).onSnapshot(q=>q.docChanges().forEach(async x=>{if(x.type!=='added')return;const d=x.doc.data();x.doc.ref.delete();if(d.t<start-5000)return;
  if(d.type==='offer'){const pc=peer(d.from);await pc.setRemoteDescription(d);await pc.setLocalDescription(await pc.createAnswer());send(d.from,pc)}else c.peers[d.from]?.pc.setRemoteDescription(d)})));
 for(const n of here){const pc=peer(n);await pc.setLocalDescription(await pc.createOffer());send(n,pc)}
 redraw()}catch(e){mic?.getTracks().forEach(t=>t.stop());await leave();notify('Could not join voice. Allow the microphone and check the new rules.')}}
function groups(m){
 const channels=['general','bugs','ideas'].map(n=>({id:n,name:n}));let chats=[],sel={k:'channels',id:'general'},open_=true,posts=[],offs=[],live=[];const rooms={},roomOffs={};
 const inVoice=id=>(rooms[id]||[]).filter(v=>Date.now()-v.t<40000).map(v=>v.id);
 const state=id=>(P.ch||{})[id];
 const setState=(id,v)=>{P.ch={...P.ch,[id]:v};apply();draw()};
 const fail=()=>notify('Group Channel needs the new Firebase rules');
 const root=el('div',m);root.className='gc';const side=el('aside',root),main=el('section',root),head=el('header',main),log=el('div',main);log.className='log';
 const f=el('form',main),input=el('input',f);input.maxLength=1000;input.placeholder='Message';el('button',f,'Send');
 const ref=()=>db().collection(sel.k).doc(sel.id);
 f.onsubmit=e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';ref().collection('posts').add({from:ME,text,t:Date.now()}).catch(fail)};
 const pick=(k,id)=>{sel={k,id};posts=[];live.forEach(u=>u());
  live=[ref().collection('posts').orderBy('t','desc').limit(60).onSnapshot(q=>{posts=q.docs.map(d=>({...d.data(),id:d.id})).reverse();draw()},fail)];
  draw()};
 const texted=()=>[...new Set(msgs().map(x=>x.from===ME?x.to:x.from))];
 const ask=(q)=>(prompt(q)||'').trim().slice(0,30);
 function draw(){if(!m.isConnected)return;const stick=log.scrollHeight-log.scrollTop-log.clientHeight<60,at=log.scrollTop;side.textContent='';head.textContent='';
  el('h3',side,'EyePhone');el('small',side,'CHANNELS');
  const chatList=()=>{
  btn(side,(open_?'▾':'▸')+' Chats',()=>{open_=!open_;draw()}).className='sub';
  if(open_){for(const c of chats){btn(side,'💬 '+c.name,()=>pick('chats',c.id)).className=sel.id===c.id?'sub on':'sub';
    const who=inVoice(c.id),mine=call?.id===c.id;
    btn(side,'🔊 '+c.name+' voice '+who.length+'/7'+(mine?' (tap to leave)':''),()=>{if(call?.id===c.id)return leave();pick('chats',c.id);join(db().collection('chats').doc(c.id),draw)}).className=mine?'vc live':'vc';
    for(const n of who)el('div',side,nm(n)).className='who'}
   btn(side,'+ Chat',()=>{const name=ask('Chat name');if(name)db().collection('chats').add({name,by:ME,members:[ME]}).then(r=>pick('chats',r.id),fail)}).className='sub'}
  };
  for(const c of channels){if(state(c.id)!=='off'){btn(side,'# '+c.name+(state(c.id)==='mute'?' 🔕':''),()=>pick('channels',c.id)).className=sel.id===c.id?'on':''}if(c.id==='general')chatList()}
  if(channels.some(c=>state(c.id)==='off'))btn(side,'Show disabled',()=>{P.ch={};apply();draw()});
  const chat=chats.find(c=>c.id===sel.id),ch=channels.find(c=>c.id===sel.id);
  el('b',head,chat?'💬 '+chat.name:'# '+(ch?.name||sel.id||''));
  if(sel.k==='channels'){btn(head,state(sel.id)==='mute'?'Unmute':'Mute',()=>setState(sel.id,state(sel.id)==='mute'?'':'mute'));btn(head,'Disable',()=>{setState(sel.id,'off');sel={};live.forEach(u=>u());posts=[];draw()})}
  else if(chat){el('small',head,chat.members.map(nm).join(', '));
   btn(head,'+ Add',()=>{const list=texted().filter(n=>!chat.members.includes(n));if(!list.length)return notify('Text someone first, then add them');const who=ask('Add who? '+list.join(', ')).toLowerCase();if(list.includes(who))ref().update({members:[...chat.members,who]}).catch(fail)});
   btn(head,call?.id===chat.id?'Leave voice':'Join voice',()=>call?.id===chat.id?leave():join(ref(),draw))}
  f.hidden=!sel.id;log.textContent='';const voice=sel.k==='chats'?inVoice(sel.id):[];if(voice.length)el('p',log,'🔊 In voice: '+voice.map(nm).join(', '));
  if(!posts.length&&sel.id){const hi=el('div',log);hi.className='hi';el('h2',hi,'Welcome to '+(chat?chat.name:'#'+sel.id));el('p',hi,chat?'Only people in this chat can see it.':'This is the start of the channel.')}
  let last;for(const p of posts){if(blocked(ME,p.from))continue;const same=last&&last.from===p.from&&p.t-last.t<3e5;last=p;const r=el('div',log);r.className='gmsg'+(same?' same':'');
   if(same)el('span',r).className='gap';else avatar(r,p.from);const body=el('div',r);if(!same){const n=el('b',body,nm(p.from));n.style.color=`hsl(${[...p.from].reduce((a,c)=>a+c.charCodeAt(0),0)*47%360},75%,72%)`;el('time',body,new Date(p.t).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}const line=el('p',body,p.text);if(p.from===ME)msgTools(line,p,ref().collection('posts').doc(p.id))}
  log.scrollTop=stick?log.scrollHeight:at}
 if(!window.firebase?.firestore){el('p',head,'Sign in online to use Group Channel');f.hidden=true;return}
 offs=[db().collection('chats').where('members','array-contains',ME).onSnapshot(q=>{chats=q.docs.map(d=>({...d.data(),id:d.id}));
   for(const c of chats)roomOffs[c.id]||=db().collection('chats').doc(c.id).collection('voice').onSnapshot(v=>{rooms[c.id]=v.docs.map(d=>({id:d.id,t:d.data().t}));draw()},fail);
   draw()},fail)];
 pick('channels','general');m.redraw=draw;
 m.stop=()=>{offs.concat(live,Object.values(roomOffs)).forEach(u=>u());leave()}}
APPS.messages.mount=m=>{m.className='full';const w=el('div',m);w.className='gm';const nav=el('nav',w),body=el('div',w);body.className='body';let gbox,inner;
 const show=g=>{gbox?.stop?.();body.textContent='';[...nav.children].forEach((b,i)=>b.className=i==g?'on':'');const d=el('div',body);d.style.height='100%';if(g){gbox=d;inner=null;groups(d)}else{gbox=null;inner=d;orig(d);d.classList.add('win-chat')}};
 btn(nav,'Messages',()=>show(0));btn(nav,'Group Channel',()=>show(1));
 m.redraw=()=>(gbox||inner)?.redraw?.();
 const watch=setInterval(()=>{if(!m.isConnected){clearInterval(watch);gbox?.stop?.()}},2000);show(0)};
})();
