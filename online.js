// online.js – Online-Räume über die Firebase Realtime Database.
// Jede Person schreibt nur ihren eigenen Eintrag unter raeume/<Raum>/<Kennung>; beim Verlassen löscht ihn der Server.
window.onlineRaum = !window.FIREBASE_CONFIG ? null : async () => {
  const V='https://www.gstatic.com/firebasejs/11.10.0/', cfg=window.FIREBASE_CONFIG;
  const [A,U,D]=await Promise.all(['app','auth','database'].map(n=>import(V+`firebase-${n}.js`)));
  const app=A.initializeApp(cfg), auth=U.getAuth(app); if(!auth.currentUser) await U.signInAnonymously(auth);
  const db=D.getDatabase(app), id=auth.currentUser.uid+'_'+Math.random().toString(36).slice(2,8);
  let versatz=0; D.onValue(D.ref(db,'.info/serverTimeOffset'),s=>{ versatz=s.val()||0; });
  return { takt:.1, zeit:()=>Date.now()+versatz,          // gemeinsame Uhr, damit überall dieselbe Person Gastgeber ist
    async join(name){
      const raum=D.ref(db,'raeume/'+name), ich=D.child(raum,id), leute=new Map(), ab=[]; let mein={}, hoerer=null, fehler=null, weg=false, geplant=false;
      const melde=()=>{ if(geplant||weg) return; geplant=true; queueMicrotask(()=>{ geplant=false; if(hoerer&&!weg) hoerer({peers:[...leute].map(([peer,presence])=>({peer,sameTab:peer===id,kind:'viewer',presence}))}); }); };
      const aus=e=>{ if(weg) return; weg=true; ab.forEach(f=>f()); if(fehler) fehler(e); };
      const setze=s=>{ leute.set(s.key,s.key===id?mein:s.val()||{}); melde(); };
      // Erst lesen dürfen, dann gilt der Raum als betreten
      const start=await Promise.race([D.get(raum),new Promise((_,no)=>setTimeout(()=>no(Error('Zeitüberschreitung')),10000))]); if(start.size>=24) throw { code:'limit_reached' }; start.forEach(s=>{ leute.set(s.key,s.val()||{}); });
      ab.push(D.onChildAdded(raum,setze,aus),D.onChildChanged(raum,setze),D.onChildRemoved(raum,s=>{ if(s.key===id) return; leute.delete(s.key); melde(); }));
      // Nach einem Funkloch den eigenen Eintrag wiederherstellen
      ab.push(D.onValue(D.ref(db,'.info/connected'),s=>{ if(s.val()!==true||weg) return; D.onDisconnect(ich).remove().catch(()=>{}); if(mein.n) D.set(ich,mein).catch(()=>{}); }));
      return { name,
        async presence(neu){ if(weg) return; mein={...mein,...neu}; for(const k in mein) if(mein[k]===null) delete mein[k]; leute.set(id,mein); melde(); if(!mein.n) return; try{ await D.update(ich,neu); }catch(e){ if(e&&e.code==='PERMISSION_DENIED') aus(e); throw e; } },
        onPeers(f,err){ hoerer=f; fehler=err; melde(); },
        async leave(){ if(weg) return; weg=true; ab.forEach(f=>f()); await D.onDisconnect(ich).cancel().catch(()=>{}); await D.remove(ich).catch(()=>{}); } };
    } };
};
