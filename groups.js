// EyeMessage tabs: Messages + Group Channel (public channels, private chats, voice max 7)
(()=>{
const css=document.createElement('style');css.textContent=`.gm{display:flex;flex-direction:column;height:100%}.gm>nav{display:flex}.gm>nav button{flex:1;border-radius:0}.gm>nav .on{background:var(--a);color:#fff}
.gm>.body{flex:1;min-height:0;overflow:hidden;position:relative}.gc{display:flex;height:100%;background:#313338;color:#eee}.gc aside{width:190px;flex:none;overflow:auto;background:#2b2d31;padding:6px}
.gc aside button{display:block;width:100%;text-align:left;background:none;color:#ccc;border:0;padding:7px}.gc aside .on{background:#404249;color:#fff}.gc aside .sub{padding-left:22px;font-size:.9em}
.gc section{flex:1;display:flex;flex-direction:column;min-width:0}.gc header{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;border-bottom:1px solid #0004}.gc header b{margin-right:auto}
.gc .log{flex:1;overflow:auto;padding:8px;overflow-wrap:anywhere}.gc .log p{margin:4px 0}.gc form{display:flex;gap:6px;padding:8px}.gc input{flex:1;min-width:0}@media(max-width:600px){.gc aside{width:130px}}`;document.head.append(css);
window.nm=n=>users()[n]?.name||n;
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
 let channels=[],chats=[],sel={k:'channels',id:'general'},open_=true,posts=[],voice=[],offs=[],live=[];
 const state=id=>(P.ch||{})[id];
 const setState=(id,v)=>{P.ch={...P.ch,[id]:v};apply();draw()};
 const fail=()=>notify('Group Channel needs the new Firebase rules');
 const root=el('div',m);root.className='gc';const side=el('aside',root),main=el('section',root),head=el('header',main),log=el('div',main);log.className='log';
 const f=el('form',main),input=el('input',f);input.maxLength=1000;input.placeholder='Message';el('button',f,'Send');
 const ref=()=>db().collection(sel.k).doc(sel.id);
 f.onsubmit=e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';ref().collection('posts').add({from:ME,text,t:Date.now()}).catch(fail)};
 const pick=(k,id)=>{sel={k,id};posts=[];voice=[];live.forEach(u=>u());
  live=[ref().collection('posts').orderBy('t','desc').limit(60).onSnapshot(q=>{posts=q.docs.map(d=>d.data()).reverse();draw()},fail)];
  if(k==='chats')live.push(ref().collection('voice').onSnapshot(q=>{voice=q.docs.filter(d=>Date.now()-d.data().t<40000).map(d=>d.id);draw()},fail));draw()};
 const texted=()=>[...new Set(msgs().map(x=>x.from===ME?x.to:x.from))];
 const ask=(q)=>(prompt(q)||'').trim().slice(0,30);
 function draw(){if(!m.isConnected)return;side.textContent='';head.textContent='';
  el('small',side,'CHANNELS');
  for(const c of[{id:'general',name:'general'},...channels.filter(c=>c.id!=='general')]){if(state(c.id)==='off')continue;btn(side,'# '+c.name+(state(c.id)==='mute'?' 🔕':''),()=>pick('channels',c.id)).className=sel.id===c.id?'on':''}
  btn(side,'+ Channel',()=>{const name=ask('Channel name');if(name)db().collection('channels').add({name,by:ME}).then(r=>pick('channels',r.id),fail)});
  if(channels.some(c=>state(c.id)==='off')||state('general')==='off')btn(side,'Show disabled',()=>{P.ch={};apply();draw()});
  btn(side,(open_?'▾':'▸')+' CHATS',()=>{open_=!open_;draw()});
  if(open_){for(const c of chats){btn(side,'💬 '+c.name,()=>pick('chats',c.id)).className=sel.id===c.id?'on':'';if(sel.id===c.id||call?.id===c.id)btn(side,'🔊 Voice'+(sel.id===c.id?` ${voice.length}/7`:''),()=>join(db().collection('chats').doc(c.id),draw)).className='sub'}
   btn(side,'+ Chat',()=>{const name=ask('Chat name');if(name)db().collection('chats').add({name,by:ME,members:[ME]}).then(r=>pick('chats',r.id),fail)})}
  const chat=chats.find(c=>c.id===sel.id),ch=channels.find(c=>c.id===sel.id);
  el('b',head,chat?'💬 '+chat.name:'# '+(ch?.name||'general'));
  if(sel.k==='channels'){btn(head,state(sel.id)==='mute'?'Unmute':'Mute',()=>setState(sel.id,state(sel.id)==='mute'?'':'mute'));btn(head,'Disable',()=>{setState(sel.id,'off');sel={};live.forEach(u=>u());posts=[];draw()})}
  else if(chat){el('small',head,chat.members.map(nm).join(', '));
   btn(head,'+ Add',()=>{const list=texted().filter(n=>!chat.members.includes(n));if(!list.length)return notify('Text someone first, then add them');const who=ask('Add who? '+list.join(', ')).toLowerCase();if(list.includes(who))ref().update({members:[...chat.members,who]}).catch(fail)});
   btn(head,call?.id===chat.id?'Leave voice':'Join voice',()=>call?.id===chat.id?leave():join(ref(),draw))}
  f.hidden=!sel.id;log.textContent='';if(voice.length)el('p',log,'🔊 In voice: '+voice.map(nm).join(', '));
  for(const p of posts){if(blocked(ME,p.from))continue;const r=el('p',log);el('b',r,nm(p.from)+': ');r.append(p.text)}
  log.scrollTop=log.scrollHeight}
 if(!window.firebase?.firestore){el('p',head,'Sign in online to use Group Channel');f.hidden=true;return}
 offs=[db().collection('channels').onSnapshot(q=>{channels=q.docs.map(d=>({...d.data(),id:d.id}));draw()},fail),
  db().collection('chats').where('members','array-contains',ME).onSnapshot(q=>{chats=q.docs.map(d=>({...d.data(),id:d.id}));draw()},fail)];
 pick('channels','general');
 m.stop=()=>{offs.concat(live).forEach(u=>u());leave()}}
APPS.messages.mount=m=>{m.className='full';const w=el('div',m);w.className='gm';const nav=el('nav',w),body=el('div',w);body.className='body';let gbox,inner;
 const show=g=>{gbox?.stop?.();body.textContent='';[...nav.children].forEach((b,i)=>b.className=i==g?'on':'');const d=el('div',body);d.style.height='100%';if(g){gbox=d;inner=null;groups(d)}else{gbox=null;inner=d;orig(d);d.classList.add('win-chat')}};
 btn(nav,'Messages',()=>show(0));btn(nav,'Group Channel',()=>show(1));
 m.redraw=()=>inner?.redraw?.();
 const watch=setInterval(()=>{if(!m.isConnected){clearInterval(watch);gbox?.stop?.()}},2000);show(0)};
})();
