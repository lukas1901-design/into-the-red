// spiel.js – Menü, Fahrphysik, Kameras, Anzeige, Ton und Online-Raum
{
const $=id=>document.getElementById(id), el=(t,c,x)=>{ const e=document.createElement(t); if(c)e.className=c; if(x!=null)e.textContent=x; return e; };
const now=()=>performance.now()/1000, touchy=matchMedia('(pointer:coarse)').matches, ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
let bereit=false; const VMAX=68, txt=(n,t)=>{ if(n.textContent!==t) n.textContent=t; }, winkel=a=>Math.atan2(Math.sin(a),Math.cos(a));
const uhr=t=>{ t=Math.max(0,Math.floor(t)); const h=t/3600|0,m=t/60%60|0,s=String(t%60).padStart(2,'0'); return h?`${h}:${String(m).padStart(2,'0')}:${s}`:`${m}:${s}`; };
const km=m=>(Math.max(0,m)/1000).toFixed(1).replace('.',',');

// ---------- Gespeicherte Einstellungen ----------
const DEF={ modus:'solo', land:6, fest:'', code:'', stufe:0, wx:'zufall', cam:'cockpit', farbe:0, hilfe:1, sens:100, grafik:'auto', ton:60, warn:true, wackel:ruhig?0:100, autoQ:null, name:'', raum:'', tz:'nacht', rand:'planke', grip:100, ps:400, vmax:245, bremse:100, maus:false, mausS:50, mausL:'gas', mausR:'bremse', tasten:null, wischer:'auto', unschaerfe:ruhig||touchy?0:50, korn:touchy?30:50, karte:false };
// Werkswerte des Autos; online fahren alle damit, sonst gewinnt der stärkste Regler
const NORM={ grip:100, ps:400, vmax:245, bremse:100 }, werte=()=>fahrt&&fahrt.opt.r?NORM:S, vtop=c=>c.kind==='p'?werte().vmax/3.6:VMAX;
const AKTION=[['links','Links lenken',['KeyA','ArrowLeft']],['rechts','Rechts lenken',['KeyD','ArrowRight']],['gas','Gas',['KeyW','ArrowUp']],['bremse','Bremse, rückwärts',['KeyS','ArrowDown']],['drift','Handbremse',['Space','']],['nitro','Nitro',['ShiftLeft','ShiftRight']],['kamera','Kamera wechseln',['KeyC','']],['zurueck','Zurück auf die Straße',['KeyR','']],['auf','Zu den anderen aufschließen',['KeyT','']],['pause','Pause',['KeyP','']],['wischer','Scheibenwischer',['KeyV','']],['stumm','Ton ein und aus',['KeyM','']]], tastenNorm=()=>Object.fromEntries(AKTION.map(a=>[a[0],[...a[2]]]));
let S={...DEF}; try{ const a=JSON.parse(localStorage.getItem('blindkurve')||'{}'); if(a.stufe==null&&a.diff!=null) a.stufe=a.diff; for(const k in DEF) if(k in a) S[k]=a[k]; }catch(e){}
if(typeof S.wackel==='boolean') S.wackel=S.wackel?100:0; { const n=tastenNorm(); for(const k in n) if(S.tasten&&Array.isArray(S.tasten[k])) n[k]=[0,1].map(i=>String(S.tasten[k][i]||'')); S.tasten=n; } for(const [k,a,z] of [['grip',60,140],['ps',150,800],['vmax',160,320],['bremse',60,150],['wackel',0,100],['unschaerfe',0,100],['korn',0,100],['mausS',10,100]]) S[k]=Number.isFinite(+S[k])?clamp(+S[k],a,z):DEF[k];
const rein=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
const sauber=c=>({ land:clamp(c.land|0,0,6), code:rein(c.code)||'START', stufe:clamp(c.stufe|0,0,2), ...wetter(c) });
// Online stecken Tageszeit und Streckenrand als Ziffer hinter dem Wetter, damit die Datenbankregeln gleich bleiben
const ZEITEN=['tag','abend','nacht'], funk=c=>{ const s=sauber(c); return { land:s.land, code:s.code, stufe:s.stufe, wx:s.wx+(ZEITEN.indexOf(s.tz)+(s.rand==='unfall'?3:0)) }; };
function wetter(c){ const m=/^(trocken|regen|zufall)([0-5])?$/.exec(c.wx), z=m&&m[2]; return { wx:m?m[1]:'zufall', tz:z?ZEITEN[+z%3]:ZEITEN.includes(c.tz)?c.tz:'nacht', rand:(z?+z>2:c.rand==='unfall')?'unfall':'planke' }; }
const wuerfeln=()=>{ let c; do c=randomCode(); while(c===S.code); S.code=rein(S.fest)||c; }; wuerfeln(); Object.assign(S,sauber(S)); const save=()=>{ try{ localStorage.setItem('blindkurve',JSON.stringify(S)); }catch(e){} };

// ---------- Darstellung ----------
const cv=$('bild'); let ren; try{ ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}); }catch(e){ $('ladeT').textContent='Dieses Spiel braucht 3D-Grafik (WebGL), die in diesem Browser nicht verfügbar ist.'; throw e; }
ren.autoClear=false; ren.outputEncoding=THREE.sRGBEncoding; ren.toneMapping=THREE.CustomToneMapping; ren.toneMappingExposure=1; const uLicht=new Umgebungslicht(ren), effekt=new Effekte(ren); ren.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(), kabine=new THREE.Scene(), kSun=new THREE.DirectionalLight(0xffffff,.7); kabine.add(kSun,kSun.target); const kRot=new THREE.PointLight(0xff4a38,0,1.5,1.6); kRot.position.set(0,.93,.86); kabine.add(kRot);
let q=1, pr=1; function qual(){ q=S.grafik==='auto'?Math.min(S.autoQ==null?2:S.autoQ,touchy?1:2):+S.grafik; pr=Math.min(devicePixelRatio||1,[.8,1.4,2][q]); ren.shadowMap.enabled=q>1; groesse(); }
let W=1,H=1; function groesse(){ W=innerWidth;H=innerHeight; ren.setPixelRatio(pr); ren.setSize(W,H,false); }
addEventListener('resize',groesse);

let T=null, welt=null, weltKey='', cars=[], views=[], mode='menu', fahrt=null, zeit=0, pausiert=false;
function ladeWelt(c){ const schatten=q>0&&S.modus!=='split', key=[c.code,c.land,c.stufe,c.wx,c.tz,c.rand,q,schatten].join('|'); if(key===weltKey) return; weltKey=key;
  if(welt) welt.dispose(); T=makeRoad(c.code,c.land,c.stufe,c.wx); welt=buildWorld(T,{q,schatten,tz:c.tz,unfall:c.rand==='unfall'}); { const n=schatten&&q>1&&c.tz==='nacht'; if(spot[0].castShadow!==n) spot[0].castShadow=n; } scene.add(welt.root); scene.fog=welt.fog; }
const umg={}, griff=s=>{ T.env(s,umg); return lerp(LEVELS[umg.a].grip,LEVELS[umg.b].grip,umg.w)*(1-.16*umg.nass); };

// ---------- Autos ----------
const O={},spot=[0,1].map(()=>{ const l=new THREE.SpotLight(0xfff4e2,0,210,.62,.5,1.1); l.shadow.mapSize.set(1024,1024); l.shadow.camera.near=2; l.shadow.bias=-.0006; l.shadow.normalBias=.05; scene.add(l,l.target); return l; });
// Dunst im Lichtkegel: weiche Scheiben vor dem Auto
const dunst=[9,17,30].map((z,i)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false,color:0xfff0d8,opacity:0})); m.userData={z,g:[7,13,22][i]}; m.visible=false; scene.add(m); return m; });
function lampen(c,i,einzeln){ const rt=c.raus?zeit-c.rausT:0, li=(welt.licht||0)*(c.raus?(rt<.5?(Math.sin(rt*70)>0?.8:.1):.28):1),l=spot[i]; if(!l.map) l.map=scheinBild(); l.angle=.62; l.penumbra=.5; l.intensity=li*10; vA.set(0,1.45,.9).applyQuaternion(qA.setFromEuler(c.mesh.rotation)).add(c.mesh.position); l.position.copy(vA); U.uLP.value.copy(vA); vA.set(0,-.1,38).applyQuaternion(qA).add(c.mesh.position); l.target.position.copy(vA); U.uLD.value.copy(vA).sub(l.position).normalize(); U.uLI.value=li*(welt.nacht>.5?.65:1); if(einzeln) spot[1].intensity=0;
  const na=(welt.ev.nass||0), sn=welt.schnee||0; for(const d of dunst){ d.visible=li>.05&&q>0; if(!d.visible) continue; if(!d.material.map){ d.material.map=merk('dunstT',()=>canvasTex(128,128,x=>{ const g=x.createRadialGradient(64,64,0,64,64,64); for(let k=0;k<=8;k++){ const t=k/8; g.addColorStop(t,`rgba(255,255,255,${(Math.pow(1-t,2)*.9).toFixed(3)})`); } x.fillStyle=g; x.fillRect(0,0,128,128); })); d.material.needsUpdate=true; } d.position.copy(U.uLP.value).addScaledVector(U.uLD.value,d.userData.z); d.position.y+=.5; d.scale.set(d.userData.g*1.5,d.userData.g*.62,1); d.material.opacity=li*(.035+.05*na+.06*sn); } }
function neuesAuto(kind,name,color,ix){ const c={kind,name,color,prog:START-ix*9,d:ix%2?-T.half*.45:T.half*.45,v:0,vx:0,vz:0,steer:0,h:0,x:0,y:0,z:0,idx:null,nitro:.35,rutsch:0,rad:0,bump:0,zuS:0,boost:false,brems:false,pkt:0,fak:1,weit:START-ix*9,halt:0};
  c.mesh=buildCar(color,false); scene.add(c.mesh); T.at(c.prog,c.d,O); Object.assign(c,{x:O.x,y:O.y,z:O.z,h:O.h,slope:O.slope}); return c; }
function autoWeg(c){ scene.remove(c.mesh); c.mesh.userData.free(); cars=cars.filter(x=>x!==c); }
function raeumeAutos(){ for(const c of [...cars]) autoWeg(c); cars=[]; for(const v of views){ if(v.cock) v.cock.userData.free(); v.hud.remove(); } views=[]; spot.forEach(l=>l.intensity=0); dunst.forEach(d=>d.visible=false); }

// Fahrphysik der menschlichen Fahrer
function fahre(c,inp,dt){ if(c.raus) return rutschAus(c,dt);
  const F=werte(), kraft=Math.pow(F.ps/400,.75), sens=S.sens/100, D=STUFEN[fahrt.cfg.stufe], grip=griff(c.s)*F.grip/100; let steer=clamp(inp.steer*sens,-1,1), gas=inp.gas, br=inp.brems;
  const fx=Math.sin(c.h),fz=Math.cos(c.h), rx=-fz,rz=fx; let vf=c.vx*fx+c.vz*fz, vl=c.vx*rx+c.vz*rz; const sp=Math.abs(vf), off=Math.abs(c.d)>T.half;
  const G=21*grip*(off?1-.45*D.gras:1), hb=inp.drift&&vf>1; if(hb) gas=0;
  const beta=sp>3?Math.atan2(vl,sp):0, quer=Math.abs(beta); c.heck=c.heck||0; if(hb&&sp>6) c.heck=Math.min(1,c.heck+dt*7); else c.heck=Math.max(0,c.heck-dt*(sp<5?4:gas>0&&quer>.14&&vl*steer<0?.32:1.9)); const heck=c.heck;
  if(+S.hilfe&&sp>6){ const a=T.at(c.s+8+sp*.42,clamp(c.d*.8,-T.half*.75,T.half*.75),{}), w=Math.atan2(a.x-c.x,a.z-c.z)-(c.dri?Math.atan2(c.vx,c.vz):c.h), e=-Math.atan2(Math.sin(w),Math.cos(w)), need=clamp(e*2.2*sp/12,-1,1), m=(+S.hilfe===2?.75:.38)*(1-.55*Math.abs(inp.steer))*(c.dri?1.1:1-.85*heck); steer=clamp(steer+need*m,-1,1); }
  if(fahrt.cfg.stufe===0&&vf>12){ const lim=T.limit(c.idx,21*grip*1.02,200,24*grip); if(vf>lim*1.08) { gas=0; br=Math.max(br,clamp((vf/lim-1.08)*4,0,.8)); } }
  c.steer+=clamp(steer-c.steer,-dt*(Math.abs(steer)<Math.abs(c.steer)?9:5.2),dt*(Math.abs(steer)<Math.abs(c.steer)?9:5.2));
  // Ein Tipp auf die Handbremse beim Einlenken löst den Drift aus; danach läuft er weiter, bis man gegenlenkt oder vom Gas geht
  if(inp.drift&&!c.hbAlt) c.hbT=.45; else c.hbT=Math.max(0,(c.hbT||0)-dt); c.hbAlt=!!inp.drift;
  if(c.hbT>0&&vf>8.5&&Math.abs(inp.steer)>.12&&(!c.dri||Math.sign(inp.steer)!==c.dri)){ c.dri=Math.sign(inp.steer); c.driT=0; c.driF=1; c.hbT=0; }
  c.boost=inp.nitro&&c.nitro>0&&gas>0&&vf>5; if(c.boost) c.nitro=Math.max(0,c.nitro-dt*.36);
  const top=F.vmax/3.6*(c.boost?1.2:1)*(c.wind?1.05:1);
  if(c.dri){ drifte(c,inp.drift,inp.gas,br,steer,G,kraft,F,D,top,off,dt); return; }
  if(gas>0) vf+=dt*gas*(1-.4*heck)*((c.boost?9.5+15.5*kraft:15.5*kraft)*Math.max(0,1-Math.pow(Math.max(vf,0)/top,1.7))+(vf<0?14:0)); else vf-=Math.sign(vf)*Math.min(sp,dt*(1.6+sp*.03));
  if(vf>top) vf-=dt*8; if(br>0){ if(vf>.6) vf=Math.max(0,vf-dt*br*27*grip*F.bremse/100); else vf=Math.max(-9,vf-dt*br*8); }
  if(off&&sp>9) vf-=vf*dt*.62*D.gras; vf-=dt*9.8*.45*(c.slope||0)*(fx*(c.tx||0)+fz*(c.tz||0));
  if(hb) vf=Math.max(0,vf-dt*(sp>6?7.5:12)*Math.min(1,grip));
  let w=c.steer*Math.min(1.55,G*1.12/Math.max(sp,1))*Math.min(1,sp/6)*Math.sign(vf||1)*(1+2*heck);
  if(heck>.02){ if(w*beta<0) w*=Math.max(0,1-quer/(hb?1.3:.95)); w+=beta*(hb?.3:1.05)*heck; }      // Querlage begrenzen, Heck richtet sich mit der Zeit wieder aus
  c.gier=(c.gier||0)+(w-(c.gier||0))*Math.min(1,dt*lerp(40,8,heck)); c.h-=c.gier*dt; c.beta=beta*Math.min(1,heck*2);
  const halt=lerp(8.5*grip*(off?.6:1),1.35*Math.min(1,grip),Math.min(1,heck*1.6)), vl0=vl; vl*=Math.exp(-halt*dt); if(heck>.05&&gas>0) vf+=(Math.abs(vl0)-Math.abs(vl))*Math.sin(quer)*1.1; c.rutsch=Math.abs(vl);
  if(heck>.3&&c.rutsch>3.5) c.nitro=Math.min(1,c.nitro+dt*.24); else if(c.wind) c.nitro=Math.min(1,c.nitro+dt*.13); else if(!c.boost) c.nitro=Math.min(1,c.nitro+dt*.018);
  const f2x=Math.sin(c.h),f2z=Math.cos(c.h); c.vx=fx*vf+rx*vl; c.vz=fz*vf+rz*vl; c.x+=c.vx*dt; c.z+=c.vz*dt; void f2x;void f2z;
  c.v=vf; c.brems=br>.1; c.off=off; abschluss(c,dt); }
function abschluss(c,dt){ const D=STUFEN[fahrt.cfg.stufe]; verorte(c,dt); hindernisse(c);
  if(c.s<30){ c.z+=dt*20; if(c.vz<0) c.vz=0; }
  if(frei()) return;
  const lim=T.half+RAND-.95, a=Math.abs(c.d); if(a>lim){ const s=Math.sign(c.d), nx=-O.tz*s,nz=O.tx*s, vn=c.vx*nx+c.vz*nz; c.x-=nx*(a-lim); c.z-=nz*(a-lim); c.d=s*lim;
    if(vn>0){ c.vx-=nx*vn*1.25; c.vz-=nz*vn*1.25; const k=Math.max(.35,1-vn*.022*(.6+D.gras*.5)); c.vx*=k;c.vz*=k; c.bump=Math.max(c.bump,Math.min(1,vn/12)); if(vn>2) ton.krach(vn/14); if(vn>5) c.dri=0;
      const t=Math.atan2(O.tx,O.tz), e=Math.atan2(Math.sin(t-c.h),Math.cos(t-c.h)); if(Math.abs(e)<1.4) c.h+=e*Math.min(1,.1+vn*.035); } }
}
// Drift: Die Lenkung bestimmt die Querlage, die Querlage bestimmt, wie eng die Kurve wird
function drifte(c,hb,gas,br,steer,G,kraft,F,D,top,off,dt){ let V=Math.hypot(c.vx,c.vz), phi=Math.atan2(c.vx,c.vz), be=winkel(c.h-phi); const r=c.dri; c.driT+=dt; c.hbD=hb?(c.hbD||0)+dt:0;
  c.steer+=clamp(steer-c.steer,-dt*7,dt*7); const zieht=hb||c.driT<.45;
  c.driF=gas>0||zieht?Math.min(1,c.driF+dt*3):Math.max(0,c.driF-dt*1.5);                        // ohne Gas fängt sich das Heck
  const soll=-r*(clamp(.30+.42*c.steer*r,-.08,.72)*c.driF+(hb?Math.min(.8,.15+Math.max(0,c.hbD-.3)*.9):0));
  const quer=Math.abs(be), gmax=G*1.08/Math.max(V,7); let dphi=Math.sign(be)*gmax*.95*Math.min(1,quer/.6); { const w=6+V*.5, a=T.at(c.s+w,clamp(c.d*.7,-T.half*.6,T.half*.6),{}), e=winkel(Math.atan2(a.x-c.x,a.z-c.z)-phi); dphi=lerp(dphi,clamp(e*V/w*1.9,-gmax,gmax),[.2,.62,.85][+S.hilfe]||0); }      // Lenkhilfe hält die Kurvenlinie
  const dbe=clamp((soll-be)*(c.driT<.5?6.5:4.5),-3.4,3.4);
  phi+=dphi*dt; be+=dbe*dt; c.h=phi+be; c.gier=-(dphi+dbe);
  const schub=(c.boost?9.5+15.5*kraft:15.5*kraft)*Math.max(0,1-Math.pow(V/top,1.7)); V+=dt*((hb?0:gas*schub*.72)-Math.sin(Math.min(quer,1.57))*8.5-(hb?6:0)-br*20*F.bremse/100-(gas>0?0:1.6)-(off&&V>9?V*.62*D.gras:0)-9.8*.45*(c.slope||0)*(Math.sin(phi)*(c.tx||0)+Math.cos(phi)*(c.tz||0))); V=Math.max(0,V);
  c.vx=Math.sin(phi)*V; c.vz=Math.cos(phi)*V; c.x+=c.vx*dt; c.z+=c.vz*dt; const vf=V*Math.cos(be); c.rutsch=Math.abs(V*Math.sin(be)); c.beta=be; c.heck=.45;
  if(c.rutsch>3.5) c.nitro=Math.min(1,c.nitro+dt*.24); c.v=vf; c.brems=br>.1; c.off=off;
  if((c.driT>.55&&Math.abs(be)<.10)||V<5) c.dri=0; abschluss(c,dt); }
function verorte(c,dt){ const p=T.project(c.x,c.z,c.idx); c.s=c.prog=p.s; c.d=p.d; c.idx=p.i; T.at(p.s,p.d,O); c.y=O.y; c.slope=O.slope; c.tx=O.tx;c.tz=O.tz; gelaende(c); }
const frei=()=>!!fahrt&&fahrt.cfg.rand==='unfall';
// Ohne Leitplanke fährt das Auto auf der Böschung und im Gelände weiter
function gelaende(c){ c.nick=null; if(!frei()||Math.abs(c.d)<T.half+1.5) return; const y=O.y+T.drop(c.d), h=(x,z,d)=>welt.hoehe(x,z,d,y), fx=Math.sin(c.h),fz=Math.cos(c.h), q=-(fx*O.tz)+fz*O.tx; c.y=h(c.x,c.z,c.d); const v=h(c.x+fx*1.5,c.z+fz*1.5,c.d+q*1.5),r=h(c.x-fx*1.5,c.z-fz*1.5,c.d-q*1.5); c.y=Math.max(c.y,(v+r)/2); c.nick=clamp((v-r)/3,-.7,.7); }
// Hindernisse: leichte Pfosten fallen um, an festen ist die Fahrt vorbei
function hindernisse(c){ if(!frei()||Math.abs(c.d)<T.half+1.2) return; const fx=Math.sin(c.h),fz=Math.cos(c.h);
  for(const l of welt.fest(c.s)) for(const h of l){ if(h.weg) continue; const dx=h.x-c.x,dz=h.z-c.z; if(dx*dx+dz*dz>(h.r+3.2)**2) continue; for(const o of [1.55,0,-1.45]){ const px=c.x+fx*o,pz=c.z+fz*o; let nx=h.x-px,nz=h.z-pz,ab;
      if(h.haus){ const [a,b,co,si]=h.haus, u=-(nx*co-nz*si),w=-(nx*si+nz*co), cu=clamp(u,-a,a),cw=clamp(w,-b,b), eu=cu-u,ew=cw-w; ab=Math.hypot(eu,ew); if(ab<.01){ ab=0; const n=Math.hypot(nx,nz)||1; nx/=n;nz/=n; } else { nx=(eu*co+ew*si)/ab; nz=(-eu*si+ew*co)/ab; } ab-=.92; } else { const n=Math.hypot(nx,nz)||.01; ab=n-h.r-.92; nx/=n;nz/=n; }
      if(ab>=0) continue; const vn=c.vx*nx+c.vz*nz; if(h.um){ welt.umlegen(h); c.vx*=.93;c.vz*=.93; c.bump=Math.max(c.bump,.35); ton.krach(.25); break; }
      c.x+=nx*ab; c.z+=nz*ab; if(vn>6.5){ unfall(c,'Gegen '+h.was+' geprallt',vn); c.vx-=nx*vn*1.35; c.vz-=nz*vn*1.35; return; } if(vn>0){ c.vx-=nx*vn*1.2; c.vz-=nz*vn*1.2; if(vn>1.5) ton.krach(vn/14); } break; } }
  const p=welt.pegel(c.s); if(p&&c.y<p[0]+.1) return unfall(c,'Das Auto liegt '+p[1],8); if(Math.abs(c.d)>T.half+RAND+42) unfall(c,'Zu weit von der Straße abgekommen',4); }
// Ein Reh erwischt: ohne Leitplanke ab 50 km/h das Aus, sonst viel Tempo und der Faktor weg
function wildUnfall(c){ if(!welt.wild||c.raus||mode!=='race'||!welt.wild.treffer(c)) return; const v=Math.hypot(c.vx,c.vz); if(frei()&&v>14) return unfall(c,'Gegen ein Reh geprallt',v*.5); const k=v>14?.45:.7; c.vx*=k;c.vz*=k; c.dri=0; c.fak=1; c.rotT=0; c.dr=0; c.bump=Math.max(c.bump,.8); ton.krach(.6); melde(c,'Reh angefahren',true); }
function unfall(c,grund,vn){ if(c.raus||c.kind!=='p') return; c.raus=true; c.dri=0; c.dr=0; c.fak=1; c.rot=false; c.rausT=zeit; c.grund=grund; c.auf=/geprallt/.test(grund)?Math.abs(c.v)*3.6:0; c.dreh=clamp((Math.random()<.5?-1:1)*vn*.09,-2.2,2.2); c.bump=1; ton.krach(.9); setTimeout(()=>ton.krach(.5),130); const v=views.find(v=>v.car===c); if(v&&(views.length>1)) { v.ruf='Unfall!'; v.rufBis=zeit+1e9; } if(views.length===1) c.neuBest=bestwert(); }
// Nach dem Aufprall rutscht das Auto aus
function rutschAus(c,dt){ const b=Math.exp(-2.6*dt); c.vx*=b;c.vz*=b; c.dreh*=Math.exp(-2.2*dt); c.h+=c.dreh*dt; c.x+=c.vx*dt; c.z+=c.vz*dt; c.v=Math.hypot(c.vx,c.vz); c.steer*=b; c.rutsch=c.v; c.brems=true; c.boost=false; c.beta=0; verorte(c,dt);
  if(!fahrt.ende&&zeit-c.rausT>1.5&&cars.every(a=>a.kind!=='p'||a.raus)) endeAuf(); }
const ich=()=>cars.find(c=>c.kind==='p')||views[0].car;
function zurueck(c,s=c.prog){ if(c.raus) return; c.weit=Math.max(c.weit||0,s); c.dr=0; T.at(Math.max(s,60),0,O); Object.assign(c,{x:O.x,z:O.z,h:O.h,vx:0,vz:0,v:0,steer:0,idx:null,heck:0,gier:0,beta:0,dri:0}); verorte(c,0); c.y=O.y; }

// ---------- Punkte ----------
// Je Meter ein Punkt mal Faktor. Der Faktor wächst im roten Bereich, immer schneller; neben der Straße ist er weg.
const STUFENPUNKTE=[1,1.25,1.5], zahl=n=>Math.round(n).toLocaleString('de-DE'); let best={}; try{ best=JSON.parse(localStorage.getItem('blindkurve-best')||'{}')||{}; }catch(e){}
function punkte(c,dt){ if(c.raus) return; const m=STUFENPUNKTE[fahrt.cfg.stufe], rot=c.rpm>=.85&&c.v>8&&!c.off; c.rot=rot; if(rot){ c.rotT=(c.rotT||0)+dt; c.fak=Math.min(10,c.fak+dt*(.22+.11*c.rotT)); c.halt=4; } else { c.rotT=Math.max(0,(c.rotT||0)-dt*2); if((c.halt-=dt)<0) c.fak=Math.max(1,c.fak-dt*.25); }
  if(c.off){ c.offT=(c.offT||0)+dt; c.dr=0; if(c.offT>.25&&c.fak>1){ if(c.fak>=1.3) melde(c,'Faktor verloren',true); c.fak=1; c.rotT=0; } } else c.offT=0;
  const d=c.prog-c.weit; if(d>0){ if(d<5&&!c.off) c.pkt+=d*c.fak*m; c.weit=c.prog; }
  if(c.rutsch>3.5&&c.v>8&&!c.off){ c.dr=(c.dr||0)+c.rutsch*dt*7*c.fak*m; c.drT=0; } else if(c.dr>0&&(c.drT=(c.drT||0)+dt)>.35){ if(c.dr>=30){ c.pkt+=c.dr; melde(c,'Drift +'+zahl(c.dr)); } c.dr=0; } }
function melde(c,t,schlecht){ const v=views.find(v=>v.car===c); if(v){ v.mel=t; v.melBis=zeit+1.8; v.e.mel.classList.toggle('weg',!!schlecht); } }
const bestK=c=>c.stufe+(c.rand==='unfall'?'u':'');
function bestwert(){ if(!fahrt||views.length!==1) return; const p=Math.round(ich().pkt||0),s=bestK(fahrt.cfg); S.letzte=p; if(p>(+best[s]||0)){ best[s]=p; try{ localStorage.setItem('blindkurve-best',JSON.stringify(best)); }catch(e){} return true; } }
addEventListener('pagehide',bestwert);

// Auto im Menü: fährt von selbst, damit man die neue Strecke sieht
function fahreSelbst(c,dt){ const g=griff(c.prog), i=Math.round(c.prog/STEP), ziel=T.limit(i,11*g,40,12); c.v+=clamp(ziel-c.v,-dt*20,dt*9); c.d+=(T.half*.45-c.d)*Math.min(1,dt); c.prog+=c.v*dt; setzeAufStrecke(c); c.h=O.h; c.steer=clamp(O.k*22,-1,1); }
function setzeAufStrecke(c){ T.at(c.prog,c.d,O); c.s=c.prog; c.x=O.x;c.y=O.y;c.z=O.z;c.slope=O.slope;c.vx=O.tx*c.v;c.vz=O.tz*c.v; }
function fahreNetz(c,dt){ const n=c.netz; if(!n) return; const alt=Math.min(now()-n.t,.6), soll=n.prog+n.v*alt; c.v+=(n.v-c.v)*Math.min(1,dt*8); c.prog+=c.v*dt; const e=soll-c.prog; c.prog+=Math.abs(e)>25?e:e*Math.min(1,dt*5); c.d+=(n.d-c.d)*Math.min(1,dt*8); c.dh=(c.dh||0)+(n.dh-(c.dh||0))*Math.min(1,dt*8); c.steer+=(n.st-c.steer)*Math.min(1,dt*8); setzeAufStrecke(c); c.h=O.h+c.dh; c.tx=O.tx; c.tz=O.tz; gelaende(c); }

function kontakte(){ for(const c of cars) if(c.kind==='p') c.wind=false;
  for(let i=0;i<cars.length;i++) for(let j=i+1;j<cars.length;j++){ const a=cars[i],b=cars[j]; if(a.weg||b.weg) continue; const g=b.prog-a.prog; const s=b.d-a.d;
    if(Math.abs(s)<2&&Math.abs(g)<34&&Math.abs(g)>5){ const h=g>0?a:b,v=g>0?b:a; if(h.kind==='p'&&v.v>25) h.wind=true; }
    const og=4.25-Math.abs(g),os=1.95-Math.abs(s); if(og<=0||os<=0) continue; const beide=[a,b].filter(c=>c.kind!=='net').length||1;
    const schieb=(c,ds,dd,dv)=>{ if(c.kind==='net') return; const tx=c.tx||0,tz=c.tz||1; c.x+=tx*ds-tz*dd; c.z+=tz*ds+tx*dd; c.vx+=tx*dv-tz*dd*5; c.vz+=tz*dv+tx*dd*5; };
    if(os<og*.7){ const m=Math.sign(s||1)*os/beide; schieb(a,0,-m,0); schieb(b,0,m,0); stoss(a,b,.18); }
    else { const m=Math.sign(g||1)*og/beide, dv=(b.v-a.v)*Math.sign(g||1); if(dv<0){ const e=Math.abs(b.v-a.v)*.55*Math.sign(g||1); schieb(a,-m,0,-e); schieb(b,m,0,e); stoss(a,b,Math.min(1,Math.abs(dv)/14)); } else { schieb(a,-m,0,0); schieb(b,m,0,0); } } } }
let letzterKrach=0; function stoss(a,b,k){ if(a.kind!=='p'&&b.kind!=='p') return; for(const c of [a,b]) c.bump=Math.max(c.bump,k*.7); if(mode==='race'&&zeit-letzterKrach>.18){ letzterKrach=zeit; ton.krach(k*.8); } }

// ---------- Eingabe ----------
const taste={}, t0={l:0,r:0,b:0,n:0,d:0}; const spielend=()=>mode==='race'||mode==='count';
const ist=(e,a)=>S.tasten[a].includes(e.code), belegt=c=>AKTION.some(a=>S.tasten[a[0]].includes(c)); let fange=null;
addEventListener('keydown',e=>{ if(fange){ e.preventDefault(); e.stopPropagation(); fange(e.code); return; } if(!$('einst').hidden){ if(e.code==='Escape'){ e.preventDefault(); einstZu(); } return; } if(e.target.matches&&e.target.matches('input[type=text],select')) return; if(mode!=='menu'&&$('pause').hidden&&(/^(Arrow|Space|Enter)/.test(e.code)||belegt(e.code))&&spielend()&&!pausiert&&!fahrt.ende&&!e.ctrlKey&&!e.metaKey) e.preventDefault(); if(e.repeat) return; taste[e.code]=1;
  if(spielend()){ if(e.code==='Escape'||ist(e,'pause')) pause(); if(ist(e,'stumm')){ S.stumm=!S.stumm; } if(!pausiert){ if(ist(e,'wischer')) views.forEach(v=>wische(v)); if(ist(e,'kamera')) kamera(); if(ist(e,'auf')) aufschliessen(e.shiftKey?1:0); if(ist(e,'zurueck')&&mode==='race') zurueck(views[0].car); if(e.code==='Backspace'&&views[1]&&mode==='race') zurueck(views[1].car); } } });
addEventListener('keyup',e=>{ taste[e.code]=0; }); const maus={x:0,l:0,r:0}, mausAn=()=>S.maus&&!touchy&&views.length===1; addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse') return; const x=(e.clientX/W-.5)*2; if(Math.abs(x-maus.x)>.004) maus.x=x; });
const knopf=(e,v)=>{ if(e.pointerType==='mouse'&&(!v||e.target===cv)) maus[e.button===2?'r':'l']=v; }; addEventListener('pointerdown',e=>knopf(e,1)); addEventListener('pointerup',e=>knopf(e,0)); addEventListener('contextmenu',e=>{ if(spielend()&&mausAn()) e.preventDefault(); });
addEventListener('blur',()=>{ maus.l=maus.r=0; for(const k in taste) taste[k]=0; if(spielend()&&!pausiert&&S.modus!=='online') pause(); });
for(const [id,k] of [['tl','l'],['tr','r'],['tb','b'],['tn','n'],['td','d']]){ const b=$(id), an=v=>e=>{ e.preventDefault(); t0[k]=v; b.classList.toggle('an',!!v); }; b.addEventListener('pointerdown',an(1)); for(const n of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(n,an(0)); b.addEventListener('contextmenu',e=>e.preventDefault()); }
function eingabe(n){ const k=taste, o={steer:0,gas:0,brems:0,nitro:false,drift:false}, split=views.length>1;
  if(n===0&&split){ o.steer=(k.KeyD?1:0)-(k.KeyA?1:0); o.gas=k.KeyW?1:0; o.brems=k.KeyS?1:0; o.nitro=!!k.ShiftLeft; o.drift=!!k.Space; }
  else if(n===0){ const t=a=>S.tasten[a].some(c=>c&&k[c]); o.steer=(t('rechts')?1:0)-(t('links')?1:0); o.gas=t('gas')?1:0; o.brems=t('bremse')?1:0; o.nitro=t('nitro'); o.drift=t('drift');
    if(mausAn()){ if(!o.steer){ const x=Math.max(0,Math.abs(maus.x)-.02)*S.mausS/50*1.5; o.steer=Math.sign(maus.x)*Math.min(1,Math.pow(x,1.35)); } for(const [m,a] of [['l',S.mausL],['r',S.mausR]]) if(maus[m]){ if(a==='gas') o.gas=1; if(a==='bremse') o.brems=1; if(a==='nitro') o.nitro=true; if(a==='drift') o.drift=true; } }
    if(touchy&&!split){ o.steer+=t0.r-t0.l; o.brems=Math.max(o.brems,t0.b); o.gas=o.brems?0:1; o.nitro=o.nitro||!!t0.n; o.drift=o.drift||!!t0.d; } }
  else { o.steer=(k.ArrowRight?1:0)-(k.ArrowLeft?1:0); o.gas=k.ArrowUp?1:0; o.brems=k.ArrowDown?1:0; o.nitro=!!k.Enter; o.drift=!!k.ShiftRight; }
  try{ const g=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(Boolean)[n]; if(g){ const a=g.axes[0]||0; if(Math.abs(a)>.12) o.steer=Math.sign(a)*Math.pow((Math.abs(a)-.12)/.88,1.4); const B=i=>g.buttons[i]?g.buttons[i].value:0; if(B(7)>.05)o.gas=B(7); if(B(6)>.05){o.brems=B(6);} if(B(0)>.5)o.nitro=true; if(B(2)>.5&&views[n]) wische(views[n]); if(B(1)>.5||B(5)>.5)o.drift=true; } }catch(e){}
  o.steer=clamp(o.steer,-1,1); return o; }

// ---------- Ton ----------
const ton={ ctx:null, an(){ if(this.ctx){ this.ctx.resume&&this.ctx.resume(); return; } try{ const A=new (window.AudioContext||window.webkitAudioContext)(); this.ctx=A; this.aus=A.createGain(); this.aus.connect(A.destination); const buf=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=buf.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1; this.buf=buf;
    const rausch=(typ,f,Q)=>{ const s=A.createBufferSource(); s.buffer=buf; s.loop=true; const b=A.createBiquadFilter(); b.type=typ;b.frequency.value=f;b.Q.value=Q; const g=A.createGain(); g.gain.value=0; s.connect(b).connect(g).connect(this.aus); s.start(); return {g,b}; };
    this.wind=rausch('lowpass',500,.4); this.reifen=rausch('bandpass',1150,3.5); this.kies=rausch('lowpass',240,.8);
    this.mot=[0,1].map(()=>{ const g=A.createGain(); g.gain.value=0; const f=A.createBiquadFilter(); f.type='lowpass'; f.frequency.value=700; f.Q.value=1.4; const o=[['sawtooth',1],['square',.5],['sawtooth',2.01]].map(([t,m],i)=>{ const n=A.createOscillator(),h=A.createGain(); n.type=t; h.gain.value=[.5,.42,.16][i]; n.connect(h).connect(f); n.start(); return {n,m}; }); f.connect(g).connect(this.aus); return {g,f,o}; }); }catch(e){ this.ctx=null; } },
  setze(p,v){ p.setTargetAtTime(v,this.ctx.currentTime,.05); },
  frame(){ if(!this.ctx) return; const aktiv=(spielend())&&!pausiert; this.setze(this.aus.gain,aktiv&&!S.stumm?S.ton/100*.55:0); let v=0,r=0,k=0; this.mot.forEach((m,i)=>{ const c=views[i]&&views[i].car; if(!c||mode==='menu'){ this.setze(m.g.gain,0); return; } const f=44+c.rpm*128; m.o.forEach(o=>this.setze(o.n.frequency,f*o.m)); this.setze(m.f.frequency,380+c.rpm*1500+(c.boost?900:0)); this.setze(m.g.gain,.13+c.rpm*.12); v=Math.max(v,Math.abs(c.v)/VMAX); r=Math.max(r,c.rutsch>3?Math.min(1,(c.rutsch-3)/7):0); if(c.off) k=Math.max(k,Math.min(1,Math.abs(c.v)/25)); });
    this.setze(this.wind.g.gain,v*v*.34); this.setze(this.reifen.g.gain,r*.32); this.setze(this.kies.g.gain,k*.6); },
  wisch(){ if(!this.ctx||!spielend()) return; const A=this.ctx,j=A.currentTime; for(const [t,l] of [[0,WISCH_D*.46],[WISCH_D*.52,WISCH_D*.44]]){ const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(); s.buffer=this.buf; f.type='bandpass'; f.Q.value=1.1; f.frequency.setValueAtTime(420,j+t); f.frequency.linearRampToValueAtTime(760,j+t+l*.5); f.frequency.linearRampToValueAtTime(380,j+t+l); g.gain.setValueAtTime(.0001,j+t); g.gain.linearRampToValueAtTime(.085,j+t+l*.3); g.gain.linearRampToValueAtTime(.0001,j+t+l); s.connect(f).connect(g).connect(this.aus); s.start(j+t,Math.random()); s.stop(j+t+l+.02); } },
  piep(f,l=.16){ if(!this.ctx) return; const A=this.ctx,o=A.createOscillator(),g=A.createGain(); o.type='square'; o.frequency.value=f; g.gain.setValueAtTime(.16,A.currentTime); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+l); o.connect(g).connect(this.aus); o.start(); o.stop(A.currentTime+l); },
  krach(k){ if(!this.ctx||!spielend()) return; const A=this.ctx,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(); s.buffer=this.buf; f.type='lowpass'; f.frequency.value=700; g.gain.setValueAtTime(Math.min(.9,.15+k),A.currentTime); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.28); s.connect(f).connect(g).connect(this.aus); s.start(0,Math.random()); s.stop(A.currentTime+.3); } };

// ---------- Anzeige je Fahrer ----------
// Übersicht: Fahrtrichtung zeigt nach oben, die Straße voraus wird sichtbar
function zeichneKarte(c,ich){ const w=c.clientWidth||132,h=c.clientHeight||112,dp=2; if(c.width!==w*dp){ c.width=w*dp;c.height=h*dp; } const g=c.getContext('2d'); g.setTransform(dp,0,0,dp,0,0); g.clearRect(0,0,w,h);
  const vor=ich?760:3000, m=h*.8; let fx,fz,s=(h-22)/620,x0,z0; const i0=ich?ich.idx||0:START/STEP; T.bis(i0+vor/STEP);
  if(ich){ fx=Math.sin(ich.h);fz=Math.cos(ich.h);x0=ich.x;z0=ich.z; } else { const e=i0+vor/STEP; let ax=1e9,bx=-1e9; fx=0;fz=1; for(let i=i0;i<=e;i++){ ax=Math.min(ax,T.X[i]);bx=Math.max(bx,T.X[i]); } s=Math.min((w-16)/(T.Z[e]-T.Z[i0]),(h-16)/(bx-ax||1)); x0=(ax+bx)/2; z0=T.Z[i0]; }
  const P=(x,z)=>{ const dx=x-x0,dz=z-z0,r=-dx*fz+dz*fx,v=dx*fx+dz*fz; return ich?[w/2+r*s,m-v*s]:[8+v*s,h/2+r*s]; };
  for(const [lw,co] of [[8,'#0b0b0c'],[4,'#fff']]){ g.lineWidth=lw;g.strokeStyle=co;g.lineJoin=g.lineCap='round'; g.beginPath(); for(let i=Math.max(0,i0-(ich?45:0));i<=i0+vor/STEP;i+=2) g.lineTo(...P(T.X[i],T.Z[i])); g.stroke(); }
  if(ich) for(const a of cars){ const me=a===ich,[x,y]=P(a.x,a.z); if(x<4||y<4||x>w-4||y>h-4) continue; g.fillStyle=a.color; g.strokeStyle='#fff'; g.lineWidth=2; g.beginPath(); me?(g.moveTo(x,y-8),g.lineTo(x+6,y+6),g.lineTo(x-6,y+6),g.closePath()):g.arc(x,y,5,0,7); g.fill(); g.stroke(); } }
function neueAnsicht(car,i){ const h=el('div','hud'); h.innerHTML='<div class="stand"><b></b><span class="fak"></span><span class="km"></span><span class="mel"></span></div><canvas class="mini"></canvas><div class="andere"></div><div class="warn" hidden><svg viewBox="0 0 40 40" fill="none" stroke-width="5.5" stroke-linejoin="round"><path/></svg><span></span></div><div class="ruf"></div><div class="tacho"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="88" fill="#0b0b0cd9"/><path d="M33.7 122.5L24.2 128.0M22.4 108.1L16.6 109.7M25.0 90.0L14.0 90.0M22.4 71.9L16.6 70.3M33.7 57.5L24.2 52.0M40.5 40.5L36.3 36.3M57.5 33.7L52.0 24.2M71.9 22.4L70.3 16.6M90.0 25.0L90.0 14.0M108.1 22.4L109.7 16.6M122.5 33.7L128.0 24.2M139.5 40.5L143.7 36.3M146.3 57.5L155.8 52.0M157.6 71.9L163.4 70.3" stroke="#fff" stroke-width="2.5"/><path d="M155.0 90.0L166.0 90.0M157.6 108.1L163.4 109.7M146.3 122.5L155.8 128.0" stroke="#ff2a1f" stroke-width="4"/><path d="M170.6 81.5A81 81 0 0 1 159.4 131.7" fill="none" stroke="#ff2a1f" stroke-width="4"/><g font-size="13" font-weight="600" text-anchor="middle"><text x="42.4" y="122.1" fill="#fff">0</text><text x="35.0" y="94.6" fill="#fff">1</text><text x="42.4" y="67.1" fill="#fff">2</text><text x="62.5" y="47.0" fill="#fff">3</text><text x="90.0" y="39.6" fill="#fff">4</text><text x="117.5" y="47.0" fill="#fff">5</text><text x="137.6" y="67.1" fill="#fff">6</text><text x="145.0" y="94.6" fill="#ff5a50">7</text><text x="137.6" y="122.1" fill="#ff5a50">8</text></g><path class="zeiger" d="M86.5 35L89 11H91L93.5 35Z" fill="#ff2a1f"/></svg><div class="tempo"><b></b>km/h</div><div class="nitro"><div><i></i></div>Nitro</div></div>'; $('huds').append(h);
  const s=x=>h.querySelector(x), v={car,i,hud:h,cam:new THREE.PerspectiveCamera(70,1,.4,3200),kcam:new THREE.PerspectiveCamera(70,1,.03,20),cock:buildCockpit(car.color,false),art:S.cam,e:{pkt:s('.stand b'),fak:s('.fak'),km:s('.km'),mel:s('.mel'),mini:s('.mini'),andere:s('.andere'),tacho:s('.tacho'),warn:s('.warn'),pfeil:s('.warn path'),wt:s('.warn span'),ruf:s('.ruf'),tempo:s('.tempo b'),ni:s('.nitro i'),nadel:s('.zeiger')},ruf:'',rufBis:0,look:0,fov:70};
  return v; }
function layout(){ const n=views.length, neben=W/H>1.1; views.forEach((v,i)=>{ v.r=n<2?[0,0,W,H]:neben?[i*W/2,0,W/2,H]:[0,i*H/2,W,H/2]; const [x,y,w,h]=v.r; Object.assign(v.hud.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'}); }); }
function hud(v,bild){ const c=v.car,e=v.e; T.env(c.s,umg); const land=LEVELS[umg.w>.5?umg.b:umg.a].name; txt(e.pkt,zahl(c.pkt+(c.dr||0))); txt(e.fak,'× '+c.fak.toFixed(1).replace('.',',')); e.fak.classList.toggle('rot',!!c.rot); txt(e.km,km(c.prog-START)+' km'); const mz=zeit<(v.melBis||0); txt(e.mel,mz?v.mel:''); e.tacho.hidden=v.art==='cockpit'&&(!touchy||H>W); e.mini.hidden=!S.karte; txt(e.tempo,String(Math.round(Math.abs(c.v)*3.6))); e.ni.style.width=c.nitro*100+'%'; e.nadel.style.transform=`rotate(${(-120+240*clamp(c.rpm||0,0,1)).toFixed(1)}deg)`;
  if(v.land&&v.land!==land) rufe(c,land,2.6); v.land=land;
  if(S.karte&&bild%3===0) zeichneKarte(e.mini,c); if(fahrt.ende&&bild%15===0) malEnde(); if(bild%12===0&&cars.length>1){ const l=cars.filter(a=>a!==c).sort((a,b)=>b.prog-a.prog); while(e.andere.children.length<l.length) e.andere.append(el('div')); while(e.andere.children.length>l.length) e.andere.lastChild.remove(); l.forEach((a,i)=>{ const g=a.prog-c.prog,n=e.andere.children[i],m=Math.abs(g); n.style.borderColor=a.color; txt(n,a.raus?`${a.name}: ausgeschieden, ${zahl(a.pkt||0)} P.`:`${a.name}: ${m<12?'neben dir':(m<950?Math.round(m/10)*10+' m':km(m)+' km')+(g>0?' voraus':' zurück')}${a.kind==='demo'?'':', '+zahl(a.pkt||0)+' P.'}`); }); } else if(cars.length<2) e.andere.replaceChildren();
  let w=null; if(S.warn&&mode==='race'&&!c.raus){ const i0=c.idx||0; T.bis(i0+140); let a=1; while(a<60&&Math.abs(T.K[i0+a])>1/130&&Math.sign(T.K[i0+a])===Math.sign(T.K[i0])) a++; const b=a+Math.round((45+c.v*2.1)/STEP); for(let n=a;n<b;n++){ const k=T.K[i0+n]; if(Math.abs(k)>1/95){ let m=0,j=n; while(j<n+40&&Math.sign(T.K[i0+j])===Math.sign(k)&&Math.abs(T.K[i0+j])>1/130){ m=Math.max(m,Math.abs(T.K[i0+j])); j++; } w={r:k>0,R:1/m,m:n*STEP}; break; } } }
  e.warn.hidden=!w; if(w){ const p=w.R<34?'M12 36V14a8 8 0 0 1 16 0v14M20 22l8 9 8-9':w.R<58?'M12 36V17h20M24 8l10 9-10 9':'M12 36C12 22 18 14 29 9M18 7l12 1-3 12'; e.pfeil.setAttribute('d',p); e.pfeil.setAttribute('transform',w.r?'':'matrix(-1 0 0 1 40 0)'); e.warn.classList.toggle('mild',w.R>=58); txt(e.wt,Math.round(w.m/10)*10+' m'); }
  let ruf=zeit<v.rufBis?v.ruf:''; if(mode==='count'){ const n=Math.ceil(fahrt.t0-zeit); ruf=n>3?'Bereit machen':String(n); } txt(e.ruf,ruf); }
function rufe(c,t,l=2){ const v=views.find(v=>v.car===c); if(v){ v.ruf=t; v.rufBis=zeit+l; } }
// ---------- Scheibe und Wischer ----------
const wische=v=>{ const g=v.glas; if(!g||zeit-g.w1<WISCH_D+.05) return; g.w0=g.w1; g.w1=zeit; if(g.regen+g.schnee>.05&&v.art==='cockpit') ton.wisch(); };
function glas(v,i,dt){ const c=v.car, g=v.glas||(v.glas={ w1:-99,w0:-199,start:-30,regen:0,schnee:0,zeit:0 }), sn=welt.schnee||0, na=welt.ev.nass||0, rs=sn>.5?0:na, ss=sn*(.55+.45*na); if(g.regen+g.schnee<.02&&rs+ss>.02) g.start=Math.max(g.start,zeit-30); const k=Math.min(1,dt*.8); if(!g.da){ g.da=true; g.regen=rs; g.schnee=ss; } g.regen+=(rs-g.regen)*k; g.schnee+=(ss-g.schnee)*k; g.zeit=zeit; g.tempo=clamp(Math.abs(c.v)/60,0,1);
  const st=Math.max(g.regen,g.schnee); if(st<.03&&zeit-g.w1>WISCH_D) return; if(st>.03&&(S.wischer==='auto'||views.length>1||touchy)&&!c.raus&&zeit-g.w1>WISCH_D+lerp(2.6,.35,clamp(st*.55+g.tempo*.45,0,1))) wische(v);
  const f=welt.fog.color, li=welt.licht||0, h=x=>Math.pow(clamp(x,0,1),1/2.2); g.farbe=[h(f.r)*.92+li*.15,h(f.g)*.92+li*.15,h(f.b)*.95+li*.15]; g.arm=[.035,.035,.038].map(x=>x*(li>.5?.55:1)); effekt.scheibe(i,v.r,H,pr,v.kcam,g); }

// ---------- Kameras ----------
const qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),eA=new THREE.Euler(0,0,0,'YXZ'),vA=new THREE.Vector3(),vB=new THREE.Vector3();
function autoLage(c,dt){ const m=c.mesh; m.position.set(c.x,c.y,c.z); const r=(c.roll||0)+((-c.steer*Math.min(1,Math.abs(c.v)/30)*.035)-(c.roll||0))*Math.min(1,dt*6); c.roll=r; const cos=c.tx!=null?Math.sin(c.h)*c.tx+Math.cos(c.h)*c.tz:1; m.rotation.set(c.nick!=null?-Math.atan(c.nick):-Math.atan(c.slope||0)*cos,c.h,-r); c.rad+=c.v*dt/.384; m.userData.stelle(c); m.visible=!c.weg;
  const vt=vtop(c),g=[0,.19,.32,.47,.63,.8,9],a=Math.abs(c.v)/vt; let i=1; while(a>g[i])i++; c.gang=Math.min(i,6); const lo=g[i-1],hi=i>5?.96:g[i]; let rz=clamp(.28+.72*(a-lo)/(hi-lo),.12,1); if(c.boost) rz=Math.max(rz,.93); c.rpm=(c.rpm||0)+(rz-(c.rpm||0))*Math.min(1,dt*12); c.bump*=Math.exp(-dt*5); }
function stelleKamera(v,dt){ const c=v.car,cam=v.cam,[,,w,h]=v.r,asp=w/h, sp=clamp(Math.abs(c.v)/VMAX,0,1.2), basis=clamp(2*Math.atan(Math.tan(.83)/asp)*57.3,50,82); v.fov+=(basis+(v.art==='hinten'?-6:0)+sp*8+(c.boost?9:0)-v.fov)*Math.min(1,dt*5); cam.fov=v.fov; cam.aspect=asp;
  const wk=S.wackel/100, zz=wk*((c.off?.018:.0035)*sp+c.bump*.09), jx=(Math.random()-.5)*zz,jy=(Math.random()-.5)*zz; v.look+=(c.steer*-.13-(c.beta||0)*.55-v.look)*Math.min(1,dt*5); v.pitch=(v.pitch||0)+(((c.brems?-.02:0)+(c.boost?.014:0))-(v.pitch||0))*Math.min(1,dt*6);
  qA.setFromEuler(c.mesh.rotation);
  if(v.art==='hinten'){ const f=c.h-(c.beta||0)*.7, k=Math.min(1,dt*6); v.ch=v.ch==null?f:v.ch+Math.atan2(Math.sin(f-v.ch),Math.cos(f-v.ch))*k; vA.set(c.x-Math.sin(v.ch)*(5.9+sp*1.2),c.y+2.0,c.z-Math.cos(v.ch)*(5.9+sp*1.2)); vA.x+=jx;vA.y+=jy; cam.position.copy(vA); vB.set(c.x+Math.sin(v.ch)*7,c.y+1.05+c.slope*7,c.z+Math.cos(v.ch)*7); cam.up.set(0,1,0); cam.lookAt(vB); }
  else { const eye=v.art==='haube'?vA.set(0,1.13,1.02):vA.set(0,1.0,.3); eye.x+=jx; eye.y+=jy; eA.set(-(v.art==='haube'?.05:.1)+v.pitch,Math.PI+v.look,c.roll*.5||0); qB.setFromEuler(eA); if(v.art==='cockpit'){ v.kcam.position.copy(eye); v.kcam.quaternion.copy(qB); v.kcam.fov=v.fov; v.kcam.aspect=asp; v.kcam.updateProjectionMatrix(); } cam.position.copy(eye).applyQuaternion(qA).add(c.mesh.position); cam.quaternion.copy(qA).multiply(qB); }
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function kamera(){ const a=['cockpit','haube','hinten']; S.cam=a[(a.indexOf(S.cam)+1)%3]; views.forEach(v=>v.art=S.cam); malEinst(); save(); }
function male(cam,r,v){ ren.setClearColor(welt.fog.color); scene.environment=kabine.environment=uLicht.hole(welt.schluessel); const [x,y,w,h]=r; ren.setViewport(x,H-y-h,w,h); ren.setScissor(x,H-y-h,w,h); ren.setScissorTest(true); ren.clear(); ren.render(scene,cam); void v; }
const menuCam=new THREE.PerspectiveCamera(58,1,.4,3200); let mk={x:0,y:0,z:0,init:false};
function zeichne(dt,bild){
  if(mode==='menu'){ const l=$('loch').getBoundingClientRect(), r=[Math.floor(l.left),Math.floor(l.top),Math.ceil(l.width)+2,Math.ceil(l.height)+2]; const c=cars[Math.floor(zeit/9)%Math.max(1,cars.length)]; if(!c) return; 
    const p=Math.floor(zeit/9)%3, a=c.h+(p===0?2.6:p===1?-.55:.9), R=p===1?9:7.5; menuCam.aspect=r[2]/r[3]; menuCam.fov=58; menuCam.position.set(c.x+Math.sin(a)*R,c.y+(p===1?3.6:1.7),c.z+Math.cos(a)*R); menuCam.lookAt(c.x,c.y+.8,c.z); menuCam.updateProjectionMatrix(); menuCam.updateMatrixWorld(); welt.view(menuCam,zeit,{x:c.vx,z:c.vz},c.s); lampen(c,0); { const l=spot[1]; l.map=null; l.angle=.5; l.penumbra=1; l.position.copy(menuCam.position); l.position.y+=2.5; l.target.position.set(c.x,c.y+.5,c.z); l.intensity=(welt.licht||0)*.55; } male(menuCam,r); return; }
  views.forEach((v,i)=>{ if(fahrt.ende&&fahrt.opt.r){ const z=cars.filter(a=>!a.raus).sort((a,b)=>b.prog-a.prog)[0]; if(z&&v.car!==z){ v.selbst=v.selbst||v.car; v.car=z; v.art='hinten'; v.ch=null; } else if(!z&&v.selbst) v.car=v.selbst; }
    const c=v.car; stelleKamera(v,dt); const eigen=v.art==='hinten'; c.mesh.visible=true;
    c.mesh.visible=eigen; welt.view(v.cam,zeit,{x:c.vx,z:c.vz},c.s); if(views.length>1) for(let k=0;k<views.length;k++) if(k!==i) lampen(views[k].car,k); lampen(c,i,views.length<2); for(const d of dunst) d.quaternion.copy(v.cam.quaternion);
    if(views.length<2&&eigen&&welt.licht>.05){ const l=spot[1]; l.map=null; l.angle=.5; l.penumbra=1; l.position.copy(v.cam.position); l.position.y+=2; l.target.position.set(c.x,c.y+.6,c.z); l.intensity=.22*welt.licht; }
    male(v.cam,v.r,v); c.mesh.visible=true;
    if(S.unschaerfe&&q>0&&!pausiert){ const t=clamp(Math.abs(c.v)/VMAX,0,1.25), k=S.unschaerfe/100*t*t*(c.boost?.17:.115)*(eigen?.4:1); if(k>.004){ vA.set(c.x+Math.sin(c.h)*90,v.cam.position.y+(c.slope||0)*60,c.z+Math.cos(c.h)*90).project(v.cam); v.gier=(v.gier||0)+(clamp(c.steer*t*.018,-.03,.03)*S.unschaerfe/100-(v.gier||0))*.2; effekt.unschaerfe(i,v.r,H,pr,k,eigen?0:v.gier,clamp(vA.x*.5+.5,-.5,1.5),clamp(vA.y*.5+.5,0,1)); } }
    if(v.art==='cockpit') glas(v,i,dt);
    if(v.art==='cockpit'){ v.cock.userData.stelle(c); v.cock.userData.zeige(c); kRot.intensity=(welt.licht||0)*.27; kabine.add(v.cock); kSun.color.copy(U.uSonnF.value).multiplyScalar(1.6); const s=[welt.sd.x,welt.sd.y,welt.sd.z],ca=Math.cos(-c.h),sa=Math.sin(-c.h); kSun.position.set(s[0]*ca+s[2]*sa,s[1],-s[0]*sa+s[2]*ca); ren.clearDepth(); ren.render(kabine,v.kcam); kabine.remove(v.cock); }
    if(S.korn||welt.licht) effekt.korn(zeit,S.korn/100*.13,.35+.35*(welt.licht||0)); });
}

// ---------- Fahrt ----------
function ladeOrt(){ const l=$('loch').getBoundingClientRect(), m=!$('menu').hidden&&l.width>0, p=x=>m?x+'px':''; Object.assign($('lade').style,{inset:m?'auto':'',left:p(l.left),top:p(l.top),width:p(l.width),height:p(l.height)}); $('lade').classList.toggle('drin',m); }
addEventListener('resize',ladeOrt); ladeOrt();
const ladeAn=(t,f)=>{ if(!bereit) return; ladeOrt(); $('ladeT').textContent=t; $('lade').hidden=false; setTimeout(()=>{ try{ f(); }finally{ $('lade').hidden=true; } },30); };
function starte(cfg,opt={}){ const c=sauber(cfg); mode='laden'; $('menu').hidden=true; $('pause').hidden=$('ende').hidden=true; pausiert=false; if(S.grafik==='auto') qual();
  ladeAn('Straße wird gebaut',()=>{ raeumeAutos(); ladeWelt(c); fahrt={cfg:c,opt,t0:0}; const n=S.modus==='split'?2:1;
    cars.push(neuesAuto('p',n===2?'Spieler 1':(S.name||'Du'),CAR_COLORS[S.farbe],opt.platz||0)); if(n===2) cars.push(neuesAuto('p','Spieler 2',CAR_COLORS[(+S.farbe+2)%8],1));
    if(opt.ab) zurueck(cars[0],opt.ab); for(const a of cars){ a.idx=null; verorte(a,0); views.push(neueAnsicht(a,views.length)); } layout(); welt.lade(cars,true);
    $('touch').hidden=!(touchy&&views.length===1); document.body.classList.toggle('mobil',touchy); document.body.classList.toggle('duell',views.length>1); $('pauseK').hidden=false;
    zeit=0; const los=opt.count||n===2; mode=los?'count':'race'; fahrt.t0=los?(opt.count?Math.max(1,5-(now()-opt.count)):3):0; fahrt.piep=4; cars.forEach(a=>autoLage(a,1)); if(!los) rufe(cars[0],'Gute Fahrt',1.6); if(opt.r) netz.autos(); }); }
const platzierung=()=>cars.filter(c=>c.kind!=='demo').sort((a,b)=>(b.pkt||0)-(a.pkt||0));
function endeAuf(){ fahrt.ende=true; bestwert(); malEnde(); $('ende').hidden=false; $('touch').hidden=true; $('pauseK').hidden=true; const b=[...$('ende').querySelectorAll('button')].find(b=>!b.hidden); if(b) b.focus({preventScroll:true}); }
function malEnde(){ const on=!!fahrt.opt.r, viele=cars.length>1, c=ich(), alle=cars.every(a=>a.raus), gast=on&&netz.gast(); txt($('endeT'),viele?(alle?'Runde vorbei':'Ausgeschieden'):c.auf?'Unfall':'Ausgeschieden');
  txt($('endeI'),views.length>1?'':`${c.grund}${c.auf>15?' mit '+Math.round(c.auf)+' km/h':''}.`); $('endeP').hidden=viele; if(!viele){ txt($('endeZ'),zahl(c.pkt)); txt($('endeB'),c.neuBest?'Neuer Bestwert!':`Bestwert ${zahl(+best[bestK(fahrt.cfg)]||0)}`); txt($('endeK'),km(c.prog-START)+' km in '+uhr(c.rausT-fahrt.t0)); }
  $('endeL').hidden=!viele; if(viele) $('endeL').replaceChildren(...platzierung().map((a,i)=>{ const li=el('li'); li.append(el('b','',String(i+1)),el('span','',a.name),el('span','',a.raus?km(a.prog-START)+' km':'fährt noch'),el('span','',zahl(a.pkt||0))); if(a===c&&views.length===1) li.className='ich'; return li; }));
  $('gleich').hidden=on; $('neuE').hidden=gast; txt($('neuE'),on?'Neue Runde für alle':'Neue Straße'); $('warte').hidden=!gast; }
$('gleich').onclick=()=>starte(S); $('neuE').onclick=()=>{ S.fest=''; wuerfeln(); save(); if(fahrt.opt.r) netz.neueFahrt(); else starte(S); }; $('menuE').onclick=()=>{ if(fahrt&&fahrt.opt.r) netz.fertig(); zumMenu(); };
function pause(){ if(!spielend()||fahrt.ende) return; if(!$('pause').hidden){ $('pause').hidden=true; pausiert=false; return; } const on=!!fahrt.opt.r; pausiert=!on; $('pauseT').textContent=on?'Die Fahrt läuft weiter':'Pause'; $('pauseI').textContent=views.map(v=>`${views.length>1?v.car.name+': ':''}${km(v.car.prog-START)} km gefahren`).join(', ')+` in ${uhr(zeit-fahrt.t0)}. ${views.length>1?'':zahl(views[0].car.pkt)+' Punkte, Bestwert '+zahl(Math.max(+best[bestK(fahrt.cfg)]||0,views[0].car.pkt))+'. '}Straßencode ${T.code}.`; bestwert(); $('neueP').hidden=on&&netz.gast(); $('aufP').hidden=cars.length<2; $('pause').hidden=false; $('weiter').focus({preventScroll:true}); }
// Wer zurückliegt, kann sich direkt hinter die vorderste Person setzen
function aufschliessen(){ if(mode!=='race'||cars.length<2) return; const v=cars.filter(c=>!c.raus).sort((a,b)=>b.prog-a.prog)[0]; if(!v) return; const z=views.length>1?views.map(v=>v.car).sort((a,b)=>a.prog-b.prog)[0]:views[0].car; if(z===v||v.prog-z.prog<30) return; zurueck(z,v.prog-14); z.vx=Math.sin(z.h)*v.v*.8; z.vz=Math.cos(z.h)*v.v*.8; views.forEach(x=>x.ch=null); welt.lade(views.map(x=>x.car),true); }
function zumMenu(){ bestwert(); mode='menu'; pausiert=false; for(const i of ['pause','ende','touch','pauseK']) $(i).hidden=true; $('menu').hidden=false; fahrt=null; if(!netz.gast()) wuerfeln(); save(); netz.teile(); menueWelt(true); malMenue(); }
let mwT=0; function menueWelt(sofort){ clearTimeout(mwT); if(mode!=='menu') return; const f=()=>{ if(mode!=='menu') return; ladeAn('Straße wird gebaut',()=>{ if(mode!=='menu') return; raeumeAutos(); ladeWelt(aktCfg()); const a=neuesAuto('demo','',CAR_COLORS[S.farbe],0); a.prog=START+40; a.v=18; setzeAufStrecke(a); a.h=O.h; cars.push(a); zeit=0; welt.lade(cars,true); streckenInfo(); }); }; sofort?f():mwT=setTimeout(f,220); }

function schritt(dt){ zeit+=dt; if(mode==='count'){ const n=Math.ceil(fahrt.t0-zeit); if(n<fahrt.piep&&n>0&&n<4) ton.piep(440); fahrt.piep=n; if(zeit>=fahrt.t0){ mode='race'; ton.piep(880,.45); views.forEach(v=>rufe(v.car,'Los!',1)); } else return; }
  for(const c of cars){ if(c.kind==='p'&&c.raus) rutschAus(c,dt); else if(c.kind==='p'){ const i=views.findIndex(v=>v.car===c); fahre(c,window.spielTest&&spielTest.pilot?spielTest.pilot(c,T):views[i].inp||(views[i].inp=eingabe(i)),dt); if(mode==='race') punkte(c,dt); wildUnfall(c); } else if(c.kind==='demo') fahreSelbst(c,dt); else fahreNetz(c,dt); } if(cars.length>1) kontakte(); }
let alt=0,rest=0,bild=0,lang=0; function loop(ms){ requestAnimationFrame(loop); if(window.spielTest&&spielTest.halt) return; const t=ms/1000, roh=t-alt; alt=t; bilde(Math.min(roh,.1)); if(S.grafik==='auto'&&mode==='race'&&roh<.2){ lang=lang*.97+roh*.03; if(lang>.034&&pr<=.71&&bild%200===0&&q>0){ S.autoQ=q-1; save(); } if(lang>.026&&bild%90===0&&pr>.7){ pr=Math.max(.7,pr*.85); groesse(); lang=.016; } } }
function bilde(dt){ if(!welt||mode==='laden'||!cars.length) return; if(mode==='menu'&&cars[0].kind!=='demo') return; bild++; if(views.length===1&&!fahrt.opt.r&&ich().raus&&zeit-ich().rausT<.45) dt*=.3; for(const v of views) v.inp=null; if(!pausiert){ rest+=dt; let n=0; while(rest>=1/120&&n<14){ schritt(1/120); rest-=1/120; n++; } if(n>=14) rest=0; welt.tick(dt); if(welt.wild) welt.wild.tick(dt,cars,welt.licht||0); welt.lade(views.length?views.map(v=>v.car):cars); cars.forEach(c=>autoLage(c,dt)); }
  zeichne(pausiert?0:dt,bild); if(spielend()) views.forEach(v=>hud(v,bild)); ton.frame(); netzSenden(); }

// ---------- Menü ----------
const aktCfg=()=>netz.gast()?netz.cfg||S:S;
const INFO={ solo:'Einfach fahren. Die Straße entsteht vor dir immer weiter und endet nie.', split:'Geteilter Bildschirm an einem Computer: links WASD, rechts Pfeiltasten, oder zwei Controller.', online:'Gemeinsam auf derselben Straße, jeder am eigenen Gerät, bis zu 8 Personen.' };
// Landschaften rund um das Instrument, alle 40 Grad eine; „Weltreise“ zuerst
const RUND=[6,0,1,2,3,4,5]; $('land').innerHTML=RUND.map((v,i)=>{ const w=(i*40-210)*Math.PI/180, r=i===3?57:55, tx=i<3?'-100%':i>3?'0':'-50%', l=LEVELS[v]||{name:'Weltreise',hint:'Alle Landschaften im Wechsel'}; return `<button data-v="${v}" title="${l.hint}" style="left:${(50+r*Math.cos(w)).toFixed(2)}%;top:${(50+r*Math.sin(w)).toFixed(2)}%;transform:translate(${tx},-50%)">${l.name}</button>`; }).join('');
function malMenue(){ const o=S.modus==='online', gast=netz.gast(), c=aktCfg(); for(const k of ['modus','land','stufe','wx','tz','rand']) for(const b of $(k).querySelectorAll('button')){ b.setAttribute('aria-pressed',String(k==='modus'?S[k]:c[k])===b.dataset.v); if(k!=='modus') b.disabled=gast; }
  $('nadel').style.transform=`rotate(${RUND.indexOf(+c.land)*40-120}deg)`; txt($('modusInfo'),INFO[S.modus]); txt($('stufeInfo'),STUFEN[c.stufe].info); txt($('randInfo'),c.rand==='unfall'?'Keine Planke. Wer gegen Bäume, Felsen, Häuser oder Laternen fährt, scheidet aus.':'Die Planke hält dich auf der Strecke, du kannst nicht ausscheiden.'); { const p=+best[bestK(c)]||0; txt($('best'),(p?`Bestwert ${zahl(p)} Punkte`:'Noch kein Bestwert')+(S.letzte?`, letzte Fahrt ${zahl(S.letzte)}`:'')); } $('online').hidden=!o; $('neu').disabled=$('code').disabled=gast; if(document.activeElement!==$('code')) $('code').value=S.fest; if(document.activeElement!==$('name')) $('name').value=S.name; if(document.activeElement!==$('raum')) $('raum').value=netz.name||S.raum; txt($('codeInfo'),S.fest?'Es kommt immer diese Straße. Feld leeren für Zufall.':'Leer: Jede Fahrt bekommt eine neue Zufallsstraße.');
  const st=$('start'), dabei=o&&netz.raum&&netz.laeuft(); st.disabled=!bereit||o&&(!netz.raum||(gast&&!dabei)); st.textContent=o?(!netz.raum?'Erst einen Raum wählen':dabei?'Einsteigen':gast?'Der Gastgeber startet':'Für alle losfahren'):'Losfahren'; st.classList.toggle('lang',st.textContent.length>10); }
function streckenInfo(){ if(!T) return; const g=aktCfg(); $('info').textContent=`Straße ${T.code}: die ersten 3 km${g.land>5?', Start: '+LEVELS[T.zone(0)].name:''}`; zeichneKarte($('karte'),null); }
function geaendert(strecke){ Object.assign(S,sauber(S)); save(); malMenue(); if(strecke) menueWelt(); netz.teile(); }
for(const k of ['modus','land','stufe','wx','tz','rand']) $(k).addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b||b.disabled) return; const v=b.dataset.v; S[k]=['land','stufe'].includes(k)?+v:v; if(k==='modus'&&v==='online') netz.verbinde(); if(k==='modus'&&v!=='online') netz.raus(); geaendert(true); });
$('neu').onclick=()=>{ S.fest=''; wuerfeln(); geaendert(true); }; $('code').oninput=e=>{ S.fest=rein(e.target.value); wuerfeln(); geaendert(true); }; $('code').onblur=malMenue;
// ---------- Einstellungsseite ----------
const E=$('einst'), felder=[...E.querySelectorAll('[data-k]')], FORM={ ps:v=>v+' PS', vmax:v=>v+' km/h' }, tastenName={ Space:'Leertaste', ArrowLeft:'←', ArrowRight:'→', ArrowUp:'↑', ArrowDown:'↓', ShiftLeft:'Umschalt links', ShiftRight:'Umschalt rechts', ControlLeft:'Strg links', ControlRight:'Strg rechts', AltLeft:'Alt', AltRight:'Alt Gr', Enter:'Eingabe', Tab:'Tab', Backspace:'Rücktaste', NumpadEnter:'Eingabe (Ziffernblock)' }; let layout2=null; if(navigator.keyboard&&navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then(m=>{ layout2=m; malEinst(); }).catch(()=>{});
const nameTaste=c=>!c?'–':tastenName[c]||(layout2&&layout2.get(c)||c.replace(/^(Key|Digit)/,'').replace(/^Numpad/,'Ziffernblock ')).toUpperCase();
function malEinst(){ for(const f of felder){ const k=f.dataset.k; if(f.type==='range'){ f.value=S[k]; const o=f.parentElement.querySelector('output'); if(o) txt(o,(FORM[k]||(v=>v+' %'))(S[k])); } else if(f.type==='checkbox') f.checked=S[k]; else if(f.tagName==='SELECT') f.value=S[k]; else for(const b of f.querySelectorAll('button')) b.setAttribute('aria-pressed',b.dataset.v===String(S[k])); }
  $('nurMaus').hidden=!S.maus; $('mausWahl').hidden=$('tastenTeil').hidden=$('wischWahl').hidden=touchy; txt($('wischInfo'),S.wischer==='auto'?'Sie laufen los, sobald Schnee oder Regen auf die Scheibe fällt.':`Ein Druck auf ${S.tasten.wischer.filter(Boolean).map(nameTaste).join(' oder ')||'die Wischertaste'} wischt einmal.`); txt($('psInfo'),S.ps===400?'Beschleunigung wie ab Werk.':`Beschleunigt etwa ${(Math.pow(S.ps/400,.75)).toFixed(1).replace('.',',')}-mal so stark wie ab Werk.`); txt($('farbInfo'),'Online fährt jeder mit den Werten ab Werk, damit es fair bleibt.');
  for(const b of $('tastenListe').querySelectorAll('button')) if(!b.classList.contains('horcht')) txt(b,nameTaste(S.tasten[b.dataset.a][+b.dataset.i])); }
$('tastenListe').innerHTML='<span></span><span class="kopf">Taste</span><span class="kopf">Zweite Taste</span>'+AKTION.map(a=>`<span>${a[1]}</span>`+[0,1].map(i=>`<button data-a="${a[0]}" data-i="${i}" aria-label="${a[1]}, ${i?'zweite ':''}Taste"></button>`).join('')).join('');
$('tastenListe').onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; if(fange) fange('Escape'); b.classList.add('horcht'); txt(b,'Taste drücken'); fange=c=>{ fange=null; b.classList.remove('horcht'); const {a,i}=b.dataset; if(c==='Delete'||c==='Backspace') S.tasten[a][+i]=''; else if(c!=='Escape'){ for(const n in S.tasten) S.tasten[n]=S.tasten[n].map(x=>x===c?'':x); S.tasten[a][+i]=c; } save(); malEinst(); }; };
function gesetzt(k){ if(k==='grafik') qual(); if(k==='cam') views.forEach(v=>v.art=S.cam); save(); malEinst(); if((k==='grafik'||k==='farbe')&&mode==='menu') menueWelt(); if(k==='farbe') netz.ich(); if(k==='ton') S.stumm=false; }
for(const f of felder){ const k=f.dataset.k; if(f.type==='range') f.oninput=()=>{ S[k]=+f.value; gesetzt(k); }; else if(f.type==='checkbox') f.onchange=()=>{ S[k]=f.checked; gesetzt(k); }; else if(f.tagName==='SELECT') f.onchange=()=>{ S[k]=f.value; gesetzt(k); }; else f.onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; const v=b.dataset.v; S[k]=v==='true'?true:v==='false'?false:k==='cam'||k==='grafik'||k==='wischer'?v:+v; gesetzt(k); }; }
$('autoNorm').onclick=()=>{ Object.assign(S,NORM); gesetzt('grip'); }; $('tastenNorm').onclick=()=>{ S.tasten=tastenNorm(); for(const k of ['maus','mausS','mausL','mausR','sens']) S[k]=DEF[k]; gesetzt('maus'); };
for(const b of $('reiter').children) b.onclick=()=>reiter(b.dataset.r); $('reiter').onkeydown=ev=>{ const d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0; if(!d) return; const l=[...$('reiter').children],n=l[(l.findIndex(b=>b.tabIndex===0)+d+l.length)%l.length]; reiter(n.dataset.r); n.focus(); };
function reiter(r){ if(fange) fange('Escape'); for(const b of $('reiter').children){ const an=b.dataset.r===r; b.setAttribute('aria-selected',an); b.tabIndex=an?0:-1; $('r-'+b.dataset.r).hidden=!an; } E.querySelector('.blaetter').scrollTop=0; }
let zuletzt=null; function einstAuf(){ zuletzt=document.activeElement; malEinst(); E.hidden=false; $('menu').inert=$('pause').inert=true; $('reiter').querySelector('[tabindex="0"]').focus({preventScroll:true}); } function einstZu(){ if(fange) fange('Escape'); E.hidden=true; $('menu').inert=$('pause').inert=false; if(zuletzt) zuletzt.focus({preventScroll:true}); }
$('einstK').onclick=$('einstP').onclick=einstAuf; $('fertig').onclick=einstZu; reiter('fahren'); malEinst();
$('name').oninput=e=>{ S.name=e.target.value.slice(0,14); save(); netz.ich(); };
$('start').onclick=()=>{ ton.an(); if(S.modus==='online') netz.starte(); else starte(S); };
$('weiter').onclick=pause; $('pauseK').onclick=pause; $('aufP').onclick=()=>{ pause(); aufschliessen(); }; $('neueP').onclick=()=>{ S.fest=''; wuerfeln(); save(); if(fahrt.opt.r) netz.neueFahrt(); else starte(S); }; $('menuP').onclick=()=>{ if(fahrt&&fahrt.opt.r) netz.fertig(); zumMenu(); };
addEventListener('pointerdown',()=>{ if(ton.ctx) ton.ctx.resume(); });

// ---------- Online-Raum: jeder sendet nur seinen eigenen Zustand ----------
const rausP=a=>a[5]-4*Math.round(a[5]/4)>1.2||a[5]-4*Math.round(a[5]/4)<-1.2;
const netz={ api:undefined, raum:null, name:'', leute:[], cfg:null, letzte:null, r:0, jt:0, sende:0,
  sag(t){ txt($('netz'),t); },
  verbinde(){ return this.vb||(this.vb=this.verbinden().finally(()=>{ this.vb=null; })); },
  async verbinden(){ if(this.api) return this.api; this.sag('Verbindung wird aufgebaut …'); try{ this.api=window.onlineRaum?await onlineRaum():null; }catch(e){ console.error(e); this.api=null; } if(!this.api){ this.api=undefined; this.sag('Die Online-Verbindung klappt gerade nicht. Prüfe dein Internet und tippe noch einmal auf „Online“.'); return null; } if(!this.raum) this.sag('Eröffne einen Raum oder gib den Code deiner Freunde ein.'); return this.api; },
  async rein(code){ code=code.toUpperCase().replace(/[^A-Z0-9]/g,''); if(!code){ this.sag('Bitte zuerst einen Raumcode eingeben.'); return; } const a=await this.verbinde(); if(!a) return; await this.raus(); this.sag('Raum wird betreten …'); try{ const r=await a.join('bk-'+code.toLowerCase()); this.raum=r; this.name=code; S.raum=code; save(); this.jt=Math.round(a.zeit()); this.letzte=null; this.r=0; this.ich(); r.onPeers(c=>this.neu(c.peers),()=>{ this.raum=null; this.leute=[]; this.sag('Die Verbindung zum Raum ist abgebrochen. Tritt mit dem Code erneut bei.'); this.liste(); }); this.sag(`Raum ${code}: Teile den Code oder schick den Einladungslink.`); }catch(e){ this.sag(e&&e.code==='not_permitted'?'Du darfst diesem Raum nicht beitreten.':e&&e.code==='limit_reached'?'Dieser Raum ist voll.':'Der Raum ist gerade nicht erreichbar. Versuche es gleich noch einmal.'); } this.liste(); },
  async raus(){ const r=this.raum; this.raum=null; this.leute=[]; this.cfg=null; this.name=''; if(r) try{ await r.leave(); }catch(e){} this.liste(); },
  ich(){ if(this.raum) this.raum.presence({n:S.name||'Gast',c:+S.farbe,jt:this.jt}).catch(()=>{}); },
  wirt(){ const l=this.leute; return l.length?[...l].sort((a,b)=>a.jt-b.jt||(a.peer<b.peer?-1:1))[0]:null; }, gast(){ const w=this.raum&&this.wirt(); return !!(w&&!w.ich); },
  laeuft(){ const w=this.wirt(); return this.leute.some(l=>!l.ich&&Array.isArray(l.p)&&l.p[0]===this.r&&!rausP(l.p))&&this.r>0&&!!w; },
  neu(ps){ const vorher=this.wirt(), lief=this.laeuft(); this.leute=ps.filter(p=>p.kind==='viewer'&&p.presence&&p.presence.jt).slice(0,24).map(p=>({peer:p.peer,ich:p.sameTab,name:String(p.presence.n||'Gast').slice(0,14),c:clamp(p.presence.c|0,0,7),jt:+p.presence.jt||9e15,h:p.presence.h,p:p.presence.p}));
    const w=this.wirt(); if(w&&!w.ich&&w.h&&typeof w.h==='object'){ const h=w.h,cfg=sauber(h.cfg||{}), alt=JSON.stringify(this.cfg), r=+h.r||0; this.cfg=cfg; this.r=Math.max(this.r,r); if(this.letzte==null) this.letzte=r; else if(r>this.letzte){ this.letzte=r; if(mode!=='laden') this.los(cfg,r,{count:now()}); } if(alt!==JSON.stringify(cfg)&&mode==='menu'){ malMenue(); menueWelt(); } }
    if(w&&w.ich&&(!vorher||!vorher.ich)){ if(this.cfg&&vorher){ Object.assign(S,this.cfg); } this.cfg=null; this.teile(); }
    this.autos(); this.liste(); if(mode==='menu'&&lief!==this.laeuft()) malMenue(); },
  // Autos der anderen: erscheinen beim Einsteigen, verschwinden beim Verlassen
  autos(){ if(!fahrt||!fahrt.opt.r||mode==='laden'||!views.length) return; const da=new Set(); for(const l of this.leute){ const a=l.p; if(l.ich||!Array.isArray(a)||a[0]!==fahrt.opt.r||!a.every(Number.isFinite)||a[1]>5e6) continue; if(da.size>=7) break; da.add(l.peer); let c=cars.find(x=>x.peer===l.peer);
      if(!c){ const frei=CAR_COLORS.filter(f=>!cars.some(x=>x.color===f)), f=CAR_COLORS[l.c]; T.bis(Math.ceil(Math.max(0,a[1])/STEP)); c=neuesAuto('net',l.name,frei.includes(f)?f:frei[0],0); c.peer=l.peer; c.prog=Math.max(0,a[1]); cars.push(c); }
      const x={prog:Math.max(0,a[1]),d:clamp(a[2],-T.half-RAND-50,T.half+RAND+50),dh:clamp(a[3],-3.2,3.2),v:clamp(a[4],-12,100),st:clamp(a[5]-4*Math.round(a[5]/4),-1,1)}; c.pkt=Math.max(0,Math.round(a[5]/4)); c.raus=rausP(a); c.name=l.name; if(!c.netz||c.netz.prog!==x.prog||c.netz.v!==x.v) c.netz={...x,t:now()}; }
    for(const c of [...cars]) if(c.kind==='net'&&!da.has(c.peer)) autoWeg(c); },
  liste(){ const u=$('leute'), w=this.wirt(), k=JSON.stringify([this.name,this.leute.map(l=>[l.peer,l.name,l.c]),w&&w.peer]); if(k===this.lk) return; this.lk=k; u.replaceChildren(...this.leute.map(l=>{ const li=el('li'),i=el('i'); i.style.background=CAR_COLORS[l.c]; li.append(i,el('span','',l.name+(l.ich?' (du)':'')+(w&&w.peer===l.peer?', Gastgeber':''))); return li; })); $('verlassen').hidden=$('einladen').hidden=!this.raum; $('eroeffnen').hidden=!!this.raum; if(mode==='menu') malMenue(); },
  teile(){ if(this.raum&&!this.gast()) this.raum.presence({h:{r:this.r,cfg:funk(S)}}).catch(()=>{}); },
  starte(){ if(!this.raum) return; if(this.laeuft()){ const m=this.leute.filter(l=>!l.ich&&Array.isArray(l.p)&&l.p[0]===this.r&&!rausP(l.p)&&l.p.every(Number.isFinite)).sort((a,b)=>b.p[1]-a.p[1])[0]; this.los(this.gast()?this.cfg:sauber(S),this.r,{ab:clamp(m.p[1]-15,60,5e6)}); } else if(!this.gast()) this.neueFahrt(); },
  neueFahrt(){ this.r++; this.letzte=this.r; this.teile(); this.los(sauber(S),this.r,{count:now()}); },
  los(cfg,r,o){ S.modus='online'; const p=[...this.leute].sort((a,b)=>a.jt-b.jt||(a.peer<b.peer?-1:1)).findIndex(l=>l.ich); starte(cfg,{r,platz:clamp(p,0,7),...o}); },
  fertig(){ if(this.raum) this.raum.presence({p:null}).catch(()=>{}); } };
function netzSenden(){ if(!netz.raum||!fahrt||!fahrt.opt.r||!spielend()) return; const t=now(); if(t-netz.sende<netz.api.takt) return; netz.sende=t; const c=ich(); T.at(c.prog,c.d,O); const f=(x,n=100)=>Math.round(x*n)/n; netz.raum.presence({p:[fahrt.opt.r,f(c.prog),f(c.d),f(winkel(c.h-O.h),1000),f(c.v),Math.round(c.pkt)*4+(c.raus?1.5:f(c.steer))]}).catch(()=>{}); }
$('einladen').onclick=async()=>{ const l=location.origin+location.pathname+'#raum-'+netz.name; try{ await navigator.clipboard.writeText(l); netz.sag('Link kopiert. Wer ihn öffnet, landet direkt in Raum '+netz.name+'.'); }catch(e){ netz.sag('Einladungslink: '+l); } };
$('beitreten').onclick=()=>netz.rein($('raum').value); $('eroeffnen').onclick=()=>netz.rein(randomCode()); $('verlassen').onclick=async()=>{ await netz.raus(); netz.sag('Eröffne einen Raum oder gib den Code deiner Freunde ein.'); malMenue(); };

// ---------- Los ----------
// Ohne Firebase-Zugangsdaten bleibt der Online-Modus ausgeblendet
if(!window.onlineRaum){ document.querySelector('#modus [data-v=online]').hidden=true; if(S.modus==='online') S.modus='solo'; }
qual(); if(touchy) document.documentElement.classList.add('touch'); if(S.modus==='online') netz.verbinde(); malMenue(); $('start').disabled=true;
// Einladungslink: …/#raum-ABCDE öffnet direkt den Raum
function ausLink(){ const m=/^#raum-([a-z0-9]{1,8})$/i.exec(location.hash); if(!m||!window.onlineRaum) return; history.replaceState(null,'',location.pathname); const c=m[1].toUpperCase(); if(netz.raum&&netz.name===c) return; if(mode!=='menu'&&mode!=='laden'){ if(fahrt&&fahrt.opt.r) netz.fertig(); zumMenu(); } S.modus='online'; S.raum=c; malMenue(); netz.rein(c); }
ausLink(); addEventListener('hashchange',ausLink);
ladeMaterial(touchy?0:q,(f,t)=>{ $('ladeT').textContent=t||`Landschaften werden geladen: ${Math.round(f*100)} %`; }).then(()=>{ bereit=true; malMenue(); menueWelt(true); requestAnimationFrame(loop); }).catch(e=>{ console.error(e); $('ladeT').textContent='Das Spiel konnte nicht vollständig geladen werden. Bitte lade die Seite neu.'; });
window.spielIntern={ S, starte, bilde, netz, get:()=>({T,welt,cars,views,mode,fahrt,zeit,ren,scene}), zumMenu, aufschliessen };
}
