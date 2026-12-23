// strecke.js – endlose Zufallsstraße, wird beim Fahren immer weiter fortgesetzt.
// y zeigt nach oben. s = Meter entlang der Straße, d = Meter seitlich (rechts positiv).
// Die Fahrtrichtung bleibt immer unter 90 Grad zur Hauptrichtung +z: So kann sich die Straße nie selbst kreuzen.
const LEVELS = [
  { id:'insel',  name:'Insel',      hint:'Weite Kurven am Meer', wild:.30, slope:.045, minR:40, grip:1 },
  { id:'wald',   name:'Herbstwald', hint:'Flüssig und hügelig, mit Wildwechsel',  wild:.45, slope:.07,  minR:34, grip:1 },
  { id:'canyon', name:'Canyon',     hint:'Schnell, dann eng',    wild:.5,  slope:.06,  minR:29, grip:.96 },
  { id:'stadt',  name:'Nachtstadt', hint:'Dunkel und eckig',     wild:.6,  slope:.03,  minR:25, grip:1 },
  { id:'alpen',  name:'Alpenpass',  hint:'Steil und glatt',      wild:.75, slope:.11,  minR:24, grip:.8 },
  { id:'vulkan', name:'Vulkan',     hint:'Kaum Geraden',         wild:.85, slope:.09,  minR:23, grip:.93 },
];
const STUFEN = [
  { half:4.6, eng:1.5, gras:.35, info:'Weite Kurven, dazu eine Bremshilfe. Der Rand bremst kaum.' },
  { half:3.9, eng:1.1, gras:.6,  info:'Schmale Landstraße mit engeren Kurven. Der Randstreifen kostet spürbar Tempo.' },
  { half:3.3, eng:.86, gras:.9,  info:'Sehr schmale Straße mit engen Kehren. Fehler am Rand werden teuer.' },
];
const RAND = 3.5, STEP = 4, START = 600, ZONE = 2600;   // Randstreifen, Punktabstand, Startstelle, Meter je Landschaft

function hashStr(t){ let h=2166136261; for(const c of t){ h^=c.charCodeAt(0); h=Math.imul(h,16777619); } return h>>>0; }
function makeRng(a){ return ()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,v)=>{ v=clamp((v-a)/(b-a),0,1); return v*v*(3-2*v); };
const mod=(a,n)=>((a%n)+n)%n;

// land: 0–5 = feste Landschaft, 6 = Weltreise mit wechselnden Landschaften
function makeRoad(code, land, stufe, wetter){
  const D=STUFEN[stufe], half=D.half, r=makeRng(hashStr(code+'|'+land+'|'+stufe)), X=[0],Y=[],Z=[0],TX=[],TZ=[],K=[];
  // Reihenfolge der Landschaften: jeweils alle sechs gemischt, nie zweimal dieselbe hintereinander
  const zr=makeRng(hashStr(code+'zonen')), folge=[]; const zone=n=>{ if(land<6) return land; while(folge.length<=n){ const p=[0,1,2,3,4,5]; for(let i=5;i;i--){ const j=zr()*(i+1)|0; [p[i],p[j]]=[p[j],p[i]]; } if(folge.length&&p[0]===folge[folge.length-1]) p.push(p.shift()); folge.push(...p); } return folge[n]; };
  const nassZ=n=>wetter==='regen'?1:wetter==='zufall'?(hashStr(code+'wetter'+n)%5<2?1:0):0;
  const env=(s,o={})=>{ const t=Math.max(0,s-START), n=Math.floor(t/ZONE), w=smooth(ZONE-420,ZONE,t-n*ZONE); o.n=n; o.a=zone(n); o.b=zone(n+1); o.w=o.a===o.b?0:w; o.nass=lerp(nassZ(n),nassZ(n+1),w); return o; };
  const E={}, par=(s,k)=>{ env(s,E); return lerp(LEVELS[E.a][k],LEVELS[E.b][k],E.w); };
  // Höhenverlauf aus weichem Rauschen
  const hs=hashStr(code+'hoehe'), hv=(i,q)=>{ let h=Math.imul(i^hs,374761393)+Math.imul(q+1,668265263)|0; h=Math.imul(h^h>>>13,1274126177); return ((h^h>>>16)>>>0)/2147483648-1; };
  const rn=(s,l,q)=>{ const f=s/l,i=Math.floor(f),t=f-i,u=t*t*t*(t*(t*6-15)+10); return lerp(hv(i,q),hv(i+1,q),u); };
  const hoehe=s=>par(s,'slope')*(rn(s,620,0)*95+rn(s,270,1)*34+rn(s,120,2)*9);
  // Linienführung: Gerade, Übergangsbogen, Kreisbogen, Übergangsbogen …
  let th=0, thSoll=0, plan=[], N=0; const kAt=()=>{ if(!plan.length) neuesElement(); return plan.shift(); };
  function neuesElement(){ const s=N*STEP, wild=par(s,'wild'), mr=par(s,'minR')*D.eng, lim=Math.min(1.3,.5+wild*1.05)*(stufe===0?.88:1);
    if(s<START+110){ for(let i=0;i<Math.ceil((START+110)/STEP);i++) plan.push(0); return; }
    const g=8+r()*r()*(60+(1-wild)*300); for(let i=0;i<g/STEP;i++) plan.push(0);
    let ziel; do{ ziel=(r()*2-1)*lim; if(r()<wild*.55) ziel=-Math.sign(thSoll||r()-.5)*lim*(.6+.4*r()); }while(Math.abs(ziel-thSoll)<.32);
    const dt=ziel-thSoll, R=mr*(1+r()*r()*3.2), ab=Math.abs(dt); let Lr=Math.min(28,10+R*.35), k=1/R, Lc=ab*R-Lr; if(Lc<0){ Lr=Math.sqrt(ab*R*Lr); Lc=0; k=ab/Lr; }
    const n=Math.max(4,Math.round((Lc+2*Lr)/STEP)), v=[]; let sum=0; for(let i=0;i<n;i++){ const x=(i+.5)/n*(Lc+2*Lr); const q=k*Math.min(1,x/Lr,(Lc+2*Lr-x)/Lr); v.push(q); sum+=q*STEP; }
    for(const q of v) plan.push(-q/sum*dt); thSoll=ziel; }          // Rechtskurve = Winkel nimmt ab
  function punkt(){ const k=kAt(), m=th-k*STEP/2; K.push(k); TX.push(Math.sin(th)); TZ.push(Math.cos(th)); Y.push(hoehe(N*STEP)); X.push(X[N]+Math.sin(m)*STEP); Z.push(Z[N]+Math.cos(m)*STEP); th-=k*STEP; N++; }
  const T={ code,land,stufe,half,X,Y,Z,TX,TZ,K,ds:STEP,env,par,zone,
    get N(){ return N; }, bis(i){ while(N<=i+2) punkt(); }, bisZ(z){ while(Z[N]<z) punkt(); T.bis(N); } };
  T.at=(s,d,o={})=>{ const f=Math.max(0,s)/STEP,i=Math.floor(f),j=i+1,t=f-i; T.bis(j); const tx=lerp(TX[i],TX[j],t),tz=lerp(TZ[i],TZ[j],t),l=Math.hypot(tx,tz); o.tx=tx/l;o.tz=tz/l;
    o.x=lerp(X[i],X[j],t)-o.tz*d; o.z=lerp(Z[i],Z[j],t)+o.tx*d; o.slope=(Y[j]-Y[i])/STEP; o.k=lerp(K[i],K[j],t); o.y=lerp(Y[i],Y[j],t)-T.drop(d); o.h=Math.atan2(o.tx,o.tz); return o; };
  T.drop=d=>Math.max(0,Math.abs(d)-half)*.03;
  T.beiZ=z=>{ T.bisZ(z+8); let a=0,b=N-1; while(b-a>1){ const m=(a+b)>>1; Z[m]<=z?a=m:b=m; } return a; };   // Stützpunkt zu einer z-Lage
  T.project=(x,z,hint)=>{ let bi=0,bd=1e18; const c=hint==null?T.beiZ(z):hint, w=hint==null?120:14; T.bis(c+w+1); for(let i=Math.max(0,c-w);i<=c+w;i++){ const e=(X[i]-x)**2+(Z[i]-z)**2; if(e<bd){bd=e;bi=i;} }
    const a=(x-X[bi])*TX[bi]+(z-Z[bi])*TZ[bi], s=Math.max(0,bi*STEP+a), o=T.at(s,0,{}); return { i:bi, s, d:-(x-o.x)*o.tz+(z-o.z)*o.tx }; };
  // sinnvolles Höchsttempo hier, mit Blick auf die kommenden Kurven
  T.limit=(i,G,top,brk)=>{ T.bis(i+45); let v=top*top; for(let n=0;n<45;n++){ const q=G/Math.max(Math.abs(K[i+n]),1e-4)+2*brk*n*STEP; if(q<v) v=q; } return Math.sqrt(v); };
  T.bis(START/STEP+200); return T;
}
const CODE_ABC='ABCDEFGHKLMNPRSTUVWXYZ23456789';
const randomCode=()=>Array.from({length:5},()=>CODE_ABC[Math.floor(Math.random()*CODE_ABC.length)]).join('');
