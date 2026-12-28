// Online mode: Firebase Auth + Firestore, mirrored into the local cache the apps already read.
if(window.EYE_FIREBASE)(async()=>{
const load=f=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=`https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-${f}-compat.js`;s.onload=ok;s.onerror=no;document.head.append(s)});
try{for(const f of['app','auth','firestore'])await load(f)}catch(e){return notify('Could not reach the server')}
firebase.initializeApp(window.EYE_FIREBASE);
const auth=firebase.auth(),fs=firebase.firestore(),mail=n=>n+'@eyephone.example',local=W,fail=()=>notify('Could not save online'),signedIn=ME;
const enter=n=>{local('eyeUsers',{...users(),[n]:users()[n]||{}});sessionStorage.eyeS=localStorage.eyeS=n;location.reload()};
signOut=async()=>{await auth.signOut();sessionStorage.removeItem('eyeS');localStorage.removeItem('eyeS');localStorage.removeItem('eyeMsgs');location.reload()};
const form=document.querySelector('#gate form');
if(form){const[u,p]=form.querySelectorAll('input'),err=form.querySelector('p'),[go,mk,rc]=form.querySelectorAll('button');rc.remove();form.querySelector('small').textContent='Your account works on any computer.';
 const run=async create=>{const n=u.value.trim().toLowerCase();if(!/^[a-z0-9_]{3,16}$/.test(n))return err.textContent='Username: 3–16 letters, numbers or _';try{if(create){await auth.createUserWithEmailAndPassword(mail(n),p.value);await fs.doc('users/'+n).set({photo:''})}else await auth.signInWithEmailAndPassword(mail(n),p.value);enter(n)}catch(e){err.textContent=e.code=='auth/email-already-in-use'?'That username is taken.':create?'Could not create the account: '+e.code:'Wrong username or password.'}};
 form.onsubmit=e=>{e.preventDefault();run(false)};mk.onclick=()=>run(true);return}
auth.onAuthStateChanged(user=>{if(!user||user.email!==mail(signedIn))return signOut();
 // People are loaded one exact username at a time; the database refuses to list everyone.
 local('eyeUsers',{[ME]:users()[ME]||{}});const watched=new Set();
 window.lookUp=n=>{if(!/^[a-z0-9_]{3,16}$/.test(n)||watched.has(n))return;watched.add(n);let off;
  off=fs.doc('users/'+n).onSnapshot(d=>{if(!d.exists){if(n!==ME&&!d.metadata.fromCache){off?.();watched.delete(n)}return}local('eyeUsers',{...users(),[n]:d.data()});open.messages?.m.redraw?.()},fail)};
 lookUp(ME);
 let first=true;
 fs.collection('messages').where('members','array-contains',ME).onSnapshot(q=>{const all=q.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.t-b.t);
  if(!first&&q.docChanges().some(c=>c.type=='added'&&c.doc.data().to==ME)){notify('New message','msg');if(P.ding)beep()}first=false;local('eyeMsgs',all);all.forEach(x=>lookUp(x.from===ME?x.to:x.from));open.messages?.m.redraw()},fail);
 fs.doc('blocks/'+ME).onSnapshot(d=>local('eyeBlocks',{[ME]:d.data()?.list||[]}),fail);
 fs.doc('prefs/'+ME).get().then(d=>{if(d.exists){Object.assign(P,d.data());apply()}
  let t;const base=apply;apply=()=>{base();clearTimeout(t);t=setTimeout(()=>fs.doc('prefs/'+ME).set({...P}).catch(fail),600)}},fail);
 // EyeCloud: files live in your account, split into pieces small enough for Firestore.
 const files=fs.collection('users/'+ME+'/files'),PART=900000,MAX=2e7;let remote,queue=Promise.resolve();
 const pieces=async(id,n)=>{for(let i=0;i<n;i++)await files.doc(id).collection('parts').doc(String(i)).delete()};
 const sync=async()=>{if(!remote)return;let changed=false;const have=new Map((await mine()).map(f=>[f.id,f]));
  for(const[id,f]of have){if(remote.has(id))continue;
   if(f.synced){await tx('readwrite',s=>s.delete(id));changed=true;continue}
   if(f.dir||!f.blob||f.size>MAX)continue;
   try{const bytes=new Uint8Array(await f.blob.arrayBuffer()),parts=Math.ceil(bytes.length/PART);
    for(let i=0;i<parts;i++)await files.doc(id).collection('parts').doc(String(i)).set({data:firebase.firestore.Blob.fromUint8Array(bytes.slice(i*PART,(i+1)*PART))});
    const meta={name:f.name,size:f.size,type:f.type||'',date:f.date,folder:f.folder||'',parts};await files.doc(id).set(meta);remote.set(id,meta);
    if((await mine()).some(x=>x.id===id))await tx('readwrite',s=>s.put({...f,synced:true}));changed=true}catch(e){notify('Could not sync '+f.name)}}
  for(const[id,d]of remote){if(have.has(id))continue;
   try{const got=[];for(let i=0;i<d.parts;i++)got.push((await files.doc(id).collection('parts').doc(String(i)).get()).data().data.toUint8Array());
    await tx('readwrite',s=>s.put({id,owner:ME,name:d.name,size:d.size,type:d.type,date:d.date,folder:d.folder,blob:new Blob(got,{type:d.type}),synced:true}));changed=true}catch(e){notify('Could not download '+d.name)}}
  if(changed)open.cloud?.m.redraw?.()};
 window.cloudSync=()=>queue=queue.then(sync).catch(()=>notify('EyeCloud could not sync'));
 window.cloudDel=async id=>{const d=remote?.get(id);remote?.delete(id);try{await files.doc(id).delete();await pieces(id,d?.parts||0)}catch(e){fail()}};
 files.onSnapshot({includeMetadataChanges:true},q=>{if(q.metadata.fromCache||q.metadata.hasPendingWrites)return;remote=new Map(q.docs.map(d=>[d.id,d.data()]));cloudSync()},()=>notify('EyeCloud sync needs the new Firebase rules'));
 W=(k,v)=>{if(k=='eyeMsgs'){const old=new Map(J(k,[]).map(x=>[x.id,x]));v.forEach(x=>{if(!x.id){const ref=fs.collection('messages').doc();x.id=ref.id;ref.set({from:x.from,to:x.to,text:x.text,t:x.t,...(x.img&&{img:x.img}),read:0,members:[x.from,x.to]}).catch(()=>notify('Message not delivered'))}else if(x.read&&!old.get(x.id)?.read)fs.doc('messages/'+x.id).update({read:1}).catch(fail)})}
  if(k=='eyeUsers'&&v[ME])fs.doc('users/'+ME).set({photo:v[ME].photo||'',...(v[ME].name&&{name:v[ME].name})},{merge:true}).catch(fail);
  if(k=='eyeBlocks')fs.doc('blocks/'+ME).set({list:v[ME]||[]}).catch(fail);
  local(k,v)};
});
})();
