// autos2.js – drei weitere eigene Entwürfe: Luchs (Heckmotor), Natter (Keilform), Keiler (Klassiker mit Chrom).
// Keine Nachbauten. Aufbau und Maße wie in autos.js.
Object.assign(FORMEN,{
  luchs:{ hof:[.62,.665,1.96], felge:8, schatten:[.93,.90], L:[-2.12,2.08], achse:[1.24,-1.24], r:.362, breit:.265, spur:.752, nV:4.7, nH:4.6,
    schwelle:kurve([-2.12,.33],[-1.75,.205],[1.65,.165],[2.08,.185]), gurt:kurve([-2.12,.800],[-1.75,.905],[-1.15,.965],[-.35,.905],[.65,.885],[1.25,.850],[1.70,.755],[2.08,.630]), w:kurve([-2.12,.860],[-1.25,.968],[-.35,.885],[.50,.875],[1.24,.918],[2.08,.850]),
    kante:{ t:kurve([-2.12,.72],[-1.1,.76],[.3,.66],[1.3,.70],[2.08,.70]), a:kurve([-2.12,.004],[-1.2,.016],[-.2,.012],[.8,.014],[2.08,.002]), tal:kurve([-1.0,.0],[-.55,.030],[.45,.028],[.9,.0]), w:.09 }, schulter:[[-1.24,.052,.46],[1.24,.030,.40]], haubeK:{ f:.36, a:kurve([.95,.010],[1.5,.016],[1.95,.004]), w:.10 },
    seite:kurve([0,-.050],[.12,-.012],[.36,.0],[.62,.004],[.76,-.004],[.88,-.022],[1,-.070]), bauch:.030, vorn:kurve([0,-.060],[.12,.012],[.34,.020],[.56,-.010],[.78,-.080],[1,-.200]), hinten:kurve([0,.13],[.18,.012],[.42,-.014],[.62,.008],[.80,.040],[1,.120]), haube:.055,
    kab:{ z0:.98,z1:-1.93, d0:.20,d1:-.66, wu:.765,wo:.555, dach:kurve([-1.7,1.13],[-1.1,1.235],[-.55,1.300],[-.05,1.315],[.30,1.290]), nV:3.0,nH:3.2, loch:[3,.93,.90], krumm:1.2, krummH:1.42 } },
  natter:{ hof:[.60,.545,2.06], felge:9, schatten:[.98,.90], L:[-2.16,2.16], achse:[1.30,-1.26], r:.352, breit:.315, spur:.780, nV:7.0, nH:8.0,
    schwelle:kurve([-2.16,.33],[-1.85,.205],[1.75,.135],[2.16,.165]), gurt:kurve([-2.16,.900],[-1.5,.925],[-.9,.900],[-.2,.835],[.75,.805],[1.30,.800],[1.75,.690],[2.16,.525]), w:kurve([-2.16,.950],[-1.30,1.005],[-.55,.925],[.40,.905],[1.30,.962],[2.16,.885]),
    kante:{ t:kurve([-2.16,.66],[-1.2,.66],[.2,.58],[1.3,.62],[2.16,.62]), a:kurve([-2.16,.010],[-1.0,.030],[-.2,.030],[.9,.026],[2.16,.008]), tal:kurve([-1.0,.0],[-.6,.042],[.6,.040],[1.0,.0]), w:.045 }, schulter:[[-1.28,.030,.52]], haubeK:{ f:.44, a:kurve([.9,.010],[1.5,.016],[2.05,.006]), w:.05 },
    seite:kurve([0,-.060],[.14,-.020],[.40,.004],[.62,.010],[.72,-.002],[.86,-.040],[1,-.085]), bauch:.014, vorn:kurve([0,-.110],[.18,-.030],[.42,.018],[.58,.024],[.78,-.040],[1,-.130]), hinten:kurve([0,.20],[.24,.060],[.42,.018],[.56,.030],[.80,.030],[.93,.000],[1,-.020]), haube:.022,
    kab:{ z0:1.16,z1:-1.72, d0:-.02,d1:-.62, wu:.775,wo:.520, dach:kurve([-1.4,1.02],[-.8,1.115],[-.45,1.135],[-.05,1.125]), nV:4.4,nH:4.8, loch:[4,.92,.88], krumm:1.1, krummH:1.12 } },
  keiler:{ hof:[.62,.660,2.28], felge:7, schatten:[.88,.95], hutze:true, L:[-2.30,2.30], achse:[1.42,-1.28], r:.352, breit:.255, spur:.756, nV:7.0, nH:6.0,
    schwelle:kurve([-2.30,.36],[-1.8,.225],[1.8,.205],[2.30,.255]), gurt:kurve([-2.30,.870],[-1.75,.930],[-1.20,.955],[-.65,.900],[.55,.890],[1.5,.880],[2.30,.835]), w:kurve([-2.30,.845],[-1.35,.915],[-.45,.875],[.65,.880],[1.42,.895],[2.30,.855]),
    kante:{ t:kurve([-2.30,.74],[-1.4,.72],[-.5,.62],[.6,.66],[2.30,.74]), a:kurve([-2.30,.006],[-1.5,.020],[-.5,.018],[.6,.016],[2.30,.006]), tal:kurve([-1.15,.0],[-.65,.040],[.2,.022],[1.0,.0]), w:.045 }, schulter:[[-1.38,.034,.46]], haubeK:{ f:.62, a:kurve([.70,.012],[1.6,.018],[2.22,.010]), w:.06 },
    seite:kurve([0,-.070],[.14,-.024],[.40,.002],[.66,.006],[.80,-.004],[.92,-.024],[1,-.060]), bauch:.020, vorn:kurve([0,-.110],[.18,-.020],[.34,.0],[.46,-.030],[.60,-.036],[.82,-.012],[.94,.014],[1,-.022]), hinten:kurve([0,.13],[.2,.020],[.36,.0],[.50,.036],[.70,.036],[.88,.012],[1,-.020]), haube:.050,
    kab:{ z0:.62,z1:-2.02, d0:-.06,d1:-.78, wu:.755,wo:.575, dach:kurve([-1.6,1.13],[-1.1,1.235],[-.6,1.295],[-.2,1.305],[.0,1.290]), nV:4.0,nH:4.2, loch:[4,.93,.88], krumm:1.15, krummH:1.22 } },
});
Object.assign(KITMASS,{
  luchs:{ zV:2.08,zH:-2.12,yv:.190,ys:.225,yh:.325,w:.95,vonS:.80,bisS:-.80, heck:[-1.84,.52], gt:[-1.80,.66,.22], str:[[1.02,1.90],[-.62,.18],[-2.05,-1.72]], zVr:1.72,sx:.80 },
  natter:{ zV:2.16,zH:-2.16,yv:.165,ys:.195,yh:.330,w:.98,vonS:.86,bisS:-.82, heck:[-2.04,.80], gt:[-1.96,.78,.24], str:[[1.20,2.04],[-.60,-.06]], zVr:1.80,sx:.86 },
  keiler:{ zV:2.30,zH:-2.30,yv:.260,ys:.240,yh:.355,w:.92,vonS:.98,bisS:-.84, heck:[-2.18,.72], gt:[-2.02,.64,.24], str:[[.74,2.18],[-.78,-.10],[-2.26,-2.06]], zVr:1.92,sx:.86 } });
Object.assign(SITZ,{ luchs:{sitz:[-.05,.04],auge:[.32,1.085,-.18],haube:[0,1.13,.98],an:[.32,.905,.56]}, natter:{sitz:[-.13,.14],auge:[.33,.955,-.26],haube:[0,1.00,1.10],an:[.33,.785,.52]}, keiler:{sitz:[-.09,.10],auge:[.33,1.095,-.36],haube:[0,1.12,.72],an:[.33,.915,.40]} });
AUTOS.push({id:'luchs',name:'Luchs',art:'Hecksportler',ps:380,vmax:250,grip:104,bremse:108,masse:.92,ton:1.12,f:'#8a8d92',rf:0},{id:'natter',name:'Natter',art:'Supersportler',ps:570,vmax:270,grip:103,bremse:103,masse:1.02,wild:1.1,ton:1.06,f:'#d99a00',rf:1},{id:'keiler',name:'Keiler',art:'Klassiker',ps:320,vmax:220,grip:88,bremse:86,masse:.96,wild:1.2,ton:.82,f:'#0c5a33',rf:1});

// Fensterlinien aus der Kabine: h = Höhe (0 Unterkante, 1 Dach)
const kabM=D=>{ const K=D.kab; return { v:h=>lerp(K.z0,K.d0,h<.5?h:lerp(.5,1,Math.pow((h-.5)*2,.92))), h:h=>lerp(K.z1,K.d1,Math.pow(h,K.krummH)), y:(h,z)=>lerp(D.gurt(z)-.02,K.dach(z)-.026,1-Math.pow(1-h,1.06)), x:h=>lerp(K.wu,K.wo,Math.pow(h,1.12)) }; };
const bandS=(D,h0,h1,z1,z0,m,n=9)=>{ const k=kabM(D),u=[],o=[]; for(let i=0;i<=n;i++){ const h=lerp(h0,h1,i/n),a=Math.min(z1,k.v(h)-m[0]),b=Math.max(z0,k.h(h)+m[1]); if(a>b){ u.push([a,k.y(h,a)]); o.unshift([b,k.y(h,b)]); } } const mi=(a,b,h)=>[.25,.5,.75].map(t=>{ const z=lerp(a[0],b[0],t); return [z,k.y(h,z)]; }); return [...u,...mi(u[u.length-1],o[0],h1),...o,...mi(o[o.length-1],u[0],h0)]; };
const frontV=(D,h0,h1,b,r=.05)=>{ const k=kabM(D),y0=k.y(h0,k.v(h0)),y1=k.y(h1,k.v(h1)); return rundEck([[-k.x(h0)*b,y0],[k.x(h0)*b,y0],[k.x(h1)*b,y1],[-k.x(h1)*b,y1]],r); };
const heckO=(D,h0,h1,b,r=.06)=>{ const k=kabM(D),z0=k.h(h0),z1=k.h(h1); return rundEck([[-k.x(h0)*b,z0],[k.x(h0)*b,z0],[k.x(h1)*b,z1],[-k.x(h1)*b,z1]],r); };
for(const [id,h0,m] of [['luchs',.17,.20],['natter',.20,.17],['keiler',.17,.17]]){ const D=FORMEN[id]; FENSTER[id]={ v:punkte2(frontV(D,.10,.93,.94,.04)), s:bandS(D,h0,.84,9,-9,[m,.34]) }; }

// Rundscheinwerfer, Rundleuchte hinten, Lamellen über dem Motor
const rk=(x,y,r,n=44)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*Math.PI*2)*r,y+Math.sin(i/n*Math.PI*2)*r]);
function rundLicht(pr,add,schR,x,y,ra){ const g=rk(x,y,ra*1.12); schR.push(['V',g]); for(const s of [-1,1]){ const h=pr.strahl('V',x,y); if(!h) return; const z=h.p[2]-.030, k=mulde(pr,'V',rk(s*x,y,ra*1.12),.09,.94); add('gehaeuse',k.wand); add('gehaeuse',k.boden); add('chrom',k.kante); add('chrom',new THREE.TorusGeometry(ra*1.05,ra*.10,12,44).translate(s*x,y,z+.022)); add('reflektor',new THREE.SphereGeometry(ra,32,12,0,7,0,1.5).rotateX(-Math.PI/2).scale(1,1,.6).translate(s*x,y,z+.012)); add('licht',new THREE.SphereGeometry(ra*.21,16,10).translate(s*x,y,z)); add('tagl',new THREE.TorusGeometry(ra*.84,ra*.05,8,44).translate(s*x,y,z+.014)); add('klar',new THREE.SphereGeometry(ra,32,10,0,7,0,1.0).rotateX(Math.PI/2).scale(1,1,.34).translate(s*x,y,z+.012)); } }
function rundRot(pr,add,schR,x,y,ra,rand='schwarz'){ schR.push(['H',rk(x,y,ra)]); for(const s of [-1,1]){ const g=rk(s*x,y,ra),m=mulde(pr,'H',g,.045,.92); add('gehaeuse',m.wand); add('gehaeuse',m.boden); add(rand,m.kante); if(rand==='chrom') add('chrom',pr.linie('H',g,.010,.004,true)); add('rotklar',pr.lege('H',g,.001,.03)); add('rueck',linieTief(pr,'H',[...rk(s*x,y,ra*.72),rk(s*x,y,ra*.72)[0]],ra*.17,.014)); add('rueck',tiefer(pr,'H',rk(s*x,y,ra*.30),.020,1)); } }
function lamellen(p,add,b,z0,z1,n,stoff='schwarz',hoch=.028){ for(let i=0;i<n;i++){ const z=lerp(z0,z1,(i+.5)/n),t=Math.abs(z1-z0)/n*.86,P=[],ix=[],m=16,B=typeof b==='function'?b(z):b; for(let j=0;j<=m;j++){ const x=lerp(-B,B,j/m),q=Math.abs(x)<.001?.001:x,a=p.strahl('O',q,z+t/2),c=p.strahl('O',q,z-t/2); if(!a||!c) continue; const f=1-Math.pow(Math.abs(x)/B,8)*.7; P.push(x,a.p[1]+.004,z+t/2, x,c.p[1]+hoch*f,z-t/2, x,c.p[1]+(hoch-.010)*f,z-t/2-.002, x,c.p[1]-.004,z-t/2+.02); } for(let j=0;j<P.length/12-1;j++) for(let k=0;k<3;k++){ const a=j*4+k; ix.push(a,a+4,a+1,a+1,a+4,a+5); } if(ix.length) add(stoff,netzGeo(P,ix)); } }
const fuge2=(pr,add,r,l,b=.005)=>add('fuge',pr.linie(r,l,b));

TEILE.luchs=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O',k=kabM(D);
  fenster(pk,add,S,bandS(D,.15,.86,9,-.44,[.20,.3]),schK,true); fenster(pk,add,S,bandS(D,.17,.84,-.50,-9,[.2,.34]),schK,true); fenster(pk,add,V,frontV(D,.06,.90,.95),schK); fenster(pk,add,O,heckO(D,.38,.92,.86),schK);
  b2('fuge',pr.linie(S,[[.70,.90],[.73,.66],[.69,.36],[.62,.285],[-.40,.285],[-.52,.42],[-.52,.92]])); fuge2(pr,add,O,[[-.72,1.02],[-.66,1.52],[-.50,1.80],[0,1.87],[.50,1.80],[.66,1.52],[.72,1.02]]); b2('griffM',pr.lege(S,rundEck([[-.24,.735],[-.45,.735],[-.45,.795],[-.24,.795]],.028),.0012)); b2('lack',griff(pr,-.345,.765)); b2('matt',pr.linie(S,[[.80,.325],[-.80,.325]],.065,.004));
  // Lufteinlass in der Hüfte
  { const g=rundEck([[-.60,.565],[-.70,.555],[-.80,.735],[-.69,.755]],.03); schR.push([S,g]); const m=mulde(pr,S,g,.06,.84); b2('matt',m.wand); b2('innen',m.boden); b2('schwarz',m.kante); }
  // Front: liegende, zur Mitte spitze Leuchten mit zwei Linsen, drei flache Einlässe
  for(const s of [1,-1]){ lampe(pr,add,rundEck([[s*.42,.600],[s*.66,.560],[s*.775,.610],[s*.745,.695],[s*.58,.700]],[.015,.05,.05,.05,.05]),[[s*.560,.634,.032],[s*.675,.630,.036]],schR,s); add('tagl',linieTief(pr,V,[[s*.445,.606],[s*.655,.572],[s*.755,.612]],.009,.006)); }
  gitter(pr,add,V,rundEck([[-.34,.275],[.34,.275],[.40,.385],[-.40,.385]],.035),schR,.08); for(const s of [1,-1]){ const g=rundEck([[s*.47,.280],[s*.74,.325],[s*.755,.445],[s*.52,.400]],.03); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.09,.88); add('matt',m.wand); add('innen',m.boden); add('schwarz',m.kante); add('waben',tiefer(pr,V,g,.03,.95,.062)); add('blinker',linieTief(pr,V,[[s*.52,.388],[s*.74,.432]],.010,.004)); }
  add('schild',pr.lege(V,rundEck([[-.23,.420],[.23,.420],[.23,.478],[-.23,.478]],.006),.010));
  // Heck: Lamellendeckel, je zwei runde Leuchten, zwei Endrohre
  fuge2(pr,add,O,[[-.60,-1.70],[-.44,-1.96],[.44,-1.96],[.60,-1.70]]); lamellen(pk,add,z=>lerp(.40,.54,(z+1.72)/.42),-1.30,-1.72,6,'schwarz',.022);
  rundRot(pr,add,schR,.700,.700,.062); rundRot(pr,add,schR,.545,.700,.062); add('schild',pr.lege(H,rundEck([[-.24,.500],[.24,.500],[.24,.605],[-.24,.605]],.008),.008)); gitter(pr,add,H,rundEck([[-.42,.655],[.42,.655],[.40,.735],[-.40,.735]],.025),schR,.05); gitter(pr,add,H,rundEck([[-.60,.345],[.60,.345],[.64,.435],[-.64,.435]],.03),schR,.05); auspuffe(add,[[.46,.350],[-.46,.350]],.052,D.L[0]+.15);
  spiegelTeile(add,pk,.955,.52,.10,.062); };

TEILE.natter=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O';
  fenster(pk,add,S,bandS(D,.15,.86,9,-.42,[.17,.3]),schK,true); { const g=bandS(D,.17,.80,-.48,-9,[.17,.30]); schK.push([S,g]); const m=mulde(pk,S,g,.05,.9); b2('matt',m.wand); b2('innen',m.boden); b2('schwarz',m.kante); b2('waben',tiefer(pk,S,g,.015,.97,.062)); } fenster(pk,add,V,frontV(D,.05,.90,.95,.04),schK);
  b2('fuge',pr.linie(S,[[.76,.80],[.80,.52],[.74,.27],[-.40,.27],[-.44,.55],[-.40,.85]])); b2('griffM',pr.lege(S,rundEck([[-.16,.690],[-.34,.690],[-.34,.738],[-.16,.738]],.02),.0012)); b2('matt',pr.linie(S,[[.84,.285],[-.82,.300]],.085,.004));
  // Großer Einlass vor dem Hinterrad, kleiner Schlitz hinter dem Vorderrad
  { const g=rundEck([[-.46,.385],[-.74,.385],[-.785,.575],[-.62,.575]],.025); schR.push([S,g]); const m=mulde(pr,S,g,.12,.86); b2('matt',m.wand); b2('innen',m.boden); b2('schwarz',m.kante); b2('waben',tiefer(pr,S,g,.06,.94,.062)); }
  // Front: Klappleuchten geschlossen angedeutet, darunter ein schmales Lichtband
  for(const s of [1,-1]){ lampe(pr,add,rundEck([[s*.40,.430],[s*.76,.430],[s*.79,.488],[s*.40,.478]],.010),[[s*.485,.455,.021],[s*.570,.457,.021],[s*.655,.459,.021]],schR,s); add('tagl',linieTief(pr,V,[[s*.41,.437],[s*.765,.437]],.007,.005)); const q=[[s*.40,1.60],[s*.71,1.60],[s*.70,1.88],[s*.42,1.88]]; add('fuge',pr.linie(O,q,.006,.002,true)); }
  gitter(pr,add,V,rundEck([[-.32,.235],[.32,.235],[.36,.335],[-.36,.335]],.012),schR,.10); for(const s of [1,-1]){ const g=rundEck([[s*.42,.235],[s*.72,.245],[s*.76,.350],[s*.45,.335]],.012); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.12,.9); add('matt',m.wand); add('innen',m.boden); add('schwarz',m.kante); add('waben',tiefer(pr,V,g,.05,.95,.062)); }
  fuge2(pr,add,O,[[-.74,1.24],[-.36,1.24],[-.32,1.98],[.32,1.98],[.36,1.24],[.74,1.24]]); for(const s of [-1,1]) add('schwarz',pr.lege(O,rundEck([[s*.12,1.40],[s*.26,1.36],[s*.24,1.62],[s*.15,1.60]],.02),.004)); add('schild',pr.lege(V,rundEck([[-.23,.360],[.23,.360],[.23,.412],[-.23,.412]],.006),.010));
  // Heck: Lamellen statt Heckscheibe, breites schwarzes Band mit sechseckigen Leuchten, vier Rohre
  lamellen(pk,add,z=>lerp(.44,.40,(z+1.62)/.9),-.76,-1.62,8,'schwarz',.034); { const g=rundEck([[-.86,.630],[.86,.630],[.89,.775],[-.89,.775]],.02); schR.push([H,g]); const m=mulde(pr,H,g,.05,.97); add('matt',m.wand); add('schwarz',m.boden); add('schwarz',m.kante); add('waben',tiefer(pr,H,rundEck([[-.36,.640],[.36,.640],[.36,.765],[-.36,.765]],.01),.012,1,.062)); }
  for(const s of [-1,1]) for(const x of [.49,.66,.80]){ const w=x>.75?.045:.062,g=[[s*(x-w),.702],[s*(x-w*.5),.655],[s*(x+w*.5),.655],[s*(x+w),.702],[s*(x+w*.5),.750],[s*(x-w*.5),.750]]; add('rueck',linieTief(pr,H,[...g,g[0]],.011,.014)); add('rotklar',tiefer(pr,H,g,.008,1)); }
  add('schild',pr.lege(H,rundEck([[-.24,.480],[.24,.480],[.24,.585],[-.24,.585]],.008),.008)); auspuffe(add,[[.13,.375],[.25,.375],[-.13,.375],[-.25,.375]],.048,D.L[0]+.16); for(const s of [-1,1]) gitter(pr,add,H,rundEck([[s*.46,.400],[s*.82,.420],[s*.84,.540],[s*.46,.530]],.02),schR,.05);
  spiegelTeile(add,pk,.865,.56,.115,.055); };

TEILE.keiler=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O';
  fenster(pk,add,S,bandS(D,.15,.86,9,-.62,[.17,.3]),schK,true); fenster(pk,add,S,bandS(D,.20,.80,-.68,-9,[.17,.42]),schK,true); fenster(pk,add,V,frontV(D,.06,.90,.95,.04),schK); fenster(pk,add,O,heckO(D,.30,.90,.86,.05),schK); { const l=bandS(D,.15,.89,9,-1.25,[.14,.3]).filter((p,i,a)=>p[1]>1.0&&i<a.length*.62); b2('chrom',pk.linie(S,l,.010,.004)); }
  b2('fuge',pr.linie(S,[[.52,.885],[.54,.62],[.50,.34],[-.66,.34],[-.70,.62],[-.68,.92]])); fuge2(pr,add,O,[[-.74,.78],[-.73,1.90],[-.70,2.17],[.70,2.17],[.73,1.90],[.74,.78]]); fuge2(pr,add,O,[[-.66,-2.02],[-.66,-2.18],[.66,-2.18],[.66,-2.02]]); b2('griffM',pr.lege(S,rundEck([[-.42,.715],[-.62,.715],[-.62,.770],[-.42,.770]],.026),.0012)); b2('chrom',griff(pr,-.52,.743)); b2('chrom',pr.linie(S,[[.94,.300],[-.84,.300]],.020,.006)); b2('chrom',pr.linie(S,[[2.02,.690],[.98,.655]],.009,.005));
  // Flanke: drei senkrechte Kiemen hinter dem Vorderrad
  for(const z of [.86,.79,.72]){ const g=rundEck([[z,.470],[z-.030,.470],[z-.030,.590],[z,.590]],.010); schR.push([S,g]); const m=mulde(pr,S,g,.03,.8); b2('matt',m.wand); b2('innen',m.boden); b2('chrom',m.kante); }
  // Gesicht: große Rundscheinwerfer außen, geteilter Grill mit Querstäben, verchromte Stoßstange
  rundLicht(pr,add,schR,.640,.665,.092); for(const s of [-1,1]){ const g=rundEck([[s*.045,.565],[s*.500,.565],[s*.500,.765],[s*.045,.765]],.025); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.07,.96); add('matt',m.wand); add('innen',m.boden); add('chrom',m.kante); add('chrom',pr.linie(V,punkte2(g),.011,.004,true)); for(let i=1;i<6;i++) add('chrom',linieTief(pr,V,[[s*.055,.565+i*.0333],[s*.490,.565+i*.0333]],.007,.022)); }
  { const st=[]; for(let i=0;i<=26;i++){ const x=lerp(-.84,.84,i/26),h=pr.strahl(V,Math.abs(x)<.001?.001:x,.475); if(h) st.push([x,.478,h.p[2]+.030]); } add('chrom',stange(st,.074,.026)); } for(const s of [-1,1]){ add('chrom',quader(.034,.130,.040,s*.34,.478,D.L[1]+.045,.012)); add('blinker',pr.lege(V,rk(s*.63,.385,.036),.006)); add('chrom',pr.linie(V,rk(s*.63,.385,.040),.008,.007,true)); } add('schild',pr.lege(V,rundEck([[-.23,.345],[.23,.345],[.23,.402],[-.23,.402]],.006),.012));
  // Heck: je zwei runde Leuchten im Chromring, Kennzeichen dazwischen
  rundRot(pr,add,schR,.690,.690,.070,'chrom'); rundRot(pr,add,schR,.515,.690,.070,'chrom');
  { const st=[]; for(let i=0;i<=26;i++){ const x=lerp(-.84,.84,i/26),h=pr.strahl(H,Math.abs(x)<.001?.001:x,.525); if(h) st.push([x,.528,h.p[2]-.030]); } add('chrom',stange(st,.074,.026)); } add('schild',pr.lege(H,rundEck([[-.24,.632],[.24,.632],[.24,.738],[-.24,.738]],.008),.010)); auspuffe(add,[[.50,.330],[-.50,.330]],.044,D.L[0]+.17);
  spiegelTeile(add,pk,.955,.26,.085,.058); };

// ---------- Dachs: nach einer Zeichnung von Lukas ----------
FORMEN.dachs={ hof:[.66,.72,1.94], felge:4, schatten:[.94,.88], L:[-2.05,2.10], achse:[1.23,-1.23], r:.392, breit:.260, spur:.752, nV:4.3, nH:5.6,
  schwelle:kurve([-2.05,.34],[-1.7,.24],[-.7,.215],[.8,.200],[1.6,.175],[2.10,.165]), gurt:kurve([-2.05,1.045],[-1.3,1.045],[-.4,1.005],[.5,1.020],[.95,1.010],[1.35,.960],[1.75,.860],[2.10,.700]), w:kurve([-2.05,.865],[-1.23,.932],[-.3,.880],[.5,.880],[1.23,.922],[2.10,.862]),
  kante:{ t:kurve([-2.05,.62],[-.95,.60],[-.5,.44],[.0,.27],[.55,.13],[.85,.14],[1.6,.52],[2.10,.55]), a:kurve([-2.05,.004],[-1.1,.018],[-.4,.034],[.5,.030],[.9,.010],[2.10,.002]), tal:kurve([-1.3,.0],[-.8,.030],[-.1,.030],[.5,.0]), w:.055 }, schulter:[[-1.25,.040,.46],[1.25,.026,.40]], haubeK:{ f:.40, a:kurve([.95,.008],[1.5,.012],[1.95,.004]), w:.10 },
  seite:kurve([0,-.045],[.12,-.006],[.36,.004],[.62,.004],[.78,-.004],[.90,-.022],[1,-.060]), bauch:.026, vorn:kurve([0,-.030],[.07,-.040],[.18,-.110],[.34,-.075],[.56,.012],[.70,.004],[.85,-.060],[1,-.180]), hinten:kurve([0,.24],[.20,.150],[.42,.075],[.62,.030],[.85,.010],[1,.030]), haube:.040,
  kab:{ z0:1.00,z1:-2.00, d0:.02,d1:-1.66, wu:.800,wo:.570, dach:kurve([-1.95,1.285],[-1.65,1.370],[-1.25,1.445],[-.75,1.480],[-.25,1.460],[.05,1.410]), nV:3.0,nH:3.8, loch:[3,.93,.92], krumm:1.25, krummH:1.9 } };
KITMASS.dachs={ zV:2.10,zH:-2.05,yv:.185,ys:.235,yh:.330,w:.92,vonS:.76,bisS:-.76, heck:[-1.74,.50], gt:[-1.62,.54,.15], str:[[1.08,1.90],[-1.60,-.02]], zVr:1.71,sx:.78 };
SITZ.dachs={sitz:[-.04,0],auge:[.32,1.235,-.20],haube:[0,1.24,1.00],an:[.32,1.030,.56]};
AUTOS.push({id:'dachs',name:'Dachs',art:'Kompakt-Coupé',ps:290,vmax:232,grip:105,bremse:104,masse:.87,ton:1.0,f:'#0a6a74',rf:1});
// Ein einziges Seitenfenster: unten geschwungen, hinten spitz zum Dach hochgezogen
const dachsF=(u=0)=>{ const D=FORMEN.dachs,k=kabM(D),l=[]; for(let i=0;i<=8;i++){ const h=lerp(.13,.86,i/8),z=k.v(h)-.20-u; l.push([z,k.y(h,z)+(i?0:u*.4)]); } const z1=l[8][0]; for(let i=1;i<=9;i++){ const z=lerp(z1,-1.55,i/9); l.push([z,k.y(lerp(.86,.80,i/9),z)]); } l.push([-1.61,1.280],[-1.50,1.215],[-1.36,1.145],[-1.22,1.088]); const e=l[0]; for(let i=1;i<8;i++){ const t=i/8,z=lerp(-1.22,e[0],t); l.push([z,lerp(1.088,e[1],t)-Math.sin(t*Math.PI)*.022]); } return l; };
FENSTER.dachs={ v:punkte2(frontV(FORMEN.dachs,.10,.93,.94,.04)), s:dachsF(.02) };
TEILE.dachs=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O';
  fenster(pk,add,S,dachsF(),schK,true); fenster(pk,add,V,frontV(D,.06,.90,.95),schK); fenster(pk,add,H,rundEck([[-.62,1.085],[.62,1.085],[.47,1.310],[-.47,1.310]],[.06,.06,.07,.07]),schK);
  // Tür wie gezeichnet: vorn eingeknickt, unten an der schrägen Kante, hinten zum Fenster geschwungen
  const ky=z=>lerp(.235,.715,clamp((.66-z)/1.60,0,1)); b2('fuge',pr.linie(S,[[.74,1.00],[.86,.92],[.80,.82],[.32,ky(.32)+.012],[-.20,ky(-.20)+.012],[-.76,ky(-.76)+.012],[-.90,.80],[-1.04,.92],[-1.16,1.02]])); b2('griffM',pr.lege(S,rundEck([[-.48,.862],[-.72,.872],[-.72,.922],[-.48,.912]],.024),.0012)); b2('chrom',griff(pr,-.60,.892));
  { const p=[]; for(let i=0;i<=10;i++){ const z=lerp(.68,-.82,i/10); p.push([z,ky(z)-.012]); } b2('matt',pr.linie(S,p,.012,.003)); }
  // Auspuff an der Seite: je zwei ovale Endrohre im Schweller, leicht nach hinten gedreht
  for(const z of [-.27,-.53]){ const ov=(q,n=40)=>Array.from({length:n},(_,i)=>[z+Math.cos(i/n*Math.PI*2)*.108*q,.332+Math.sin(i/n*Math.PI*2)*.046*q]), g=ov(1.13); schR.push([S,g]); const m=mulde(pr,S,g,.07,.94), x=pr.strahl(S,z,.332).p[0]; b2('matt',m.wand); b2('innen',m.boden); b2('schwarz',m.kante);
    const r=new THREE.LatheGeometry([[.84,-.09],[.84,.026],[.90,.036],[.97,.034],[1,.022],[1,-.09]].map(p=>new THREE.Vector2(...p)),48).scale(.044,1,.104).rotateZ(-Math.PI/2).rotateY(.16).translate(x,.332,z); b2('auspuff',r); b2('innen',new THREE.CircleGeometry(1,40).scale(.090,.038,1).rotateY(Math.PI/2+.16).translate(x-.035,.332,z)); }
  // Front: weit nach hinten gezogene Leuchten, eingezogener Einlass über der Lippe
  for(const s of [1,-1]){ lampe(pr,add,rundEck([[s*.44,.632],[s*.66,.640],[s*.815,.725],[s*.835,.808],[s*.72,.800],[s*.52,.725]],[.02,.06,.05,.02,.06,.06]),[[s*.565,.680,.032],[s*.675,.715,.038]],schR,s); add('tagl',linieTief(pr,V,[[s*.455,.640],[s*.655,.651],[s*.800,.728],[s*.824,.790]],.009,.006)); }
  gitter(pr,add,V,rundEck([[-.50,.300],[.50,.300],[.42,.470],[-.42,.470]],[.05,.05,.07,.07]),schR,.09); for(const s of [1,-1]){ const g=rundEck([[s*.575,.310],[s*.710,.335],[s*.715,.465],[s*.560,.450]],.04); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.08,.86); add('matt',m.wand); add('innen',m.boden); add('schwarz',m.kante); add('waben',tiefer(pr,V,g,.03,.95,.062)); }
  add('schild',pr.lege(V,rundEck([[-.23,.500],[.23,.500],[.23,.558],[-.23,.558]],.006),.012)); fuge2(pr,add,O,[[-.74,1.05],[-.68,1.52],[-.52,1.80],[0,1.90],[.52,1.80],[.68,1.52],[.74,1.05]]);
  // Heck: hohe, schmale Leuchten an den Ecken
  for(const s of [1,-1]){ const g=rundEck([[s*.700,.600],[s*.790,.610],[s*.815,.985],[s*.690,.985]],[.03,.03,.04,.04]); if(s>0) schR.push([H,g]); const m=mulde(pr,H,g,.04,.93); add('gehaeuse',m.wand); add('gehaeuse',m.boden); add('schwarz',m.kante); add('rotklar',pr.lege(H,g,.0015,.04)); add('rueck',linieTief(pr,H,[[s*.725,.635],[s*.765,.640],[s*.785,.955],[s*.718,.955],[s*.725,.635]],.012,.014)); }
  fuge2(pr,add,H,[[-.655,1.03],[-.645,.62],[-.56,.565],[.56,.565],[.645,.62],[.655,1.03]]); add('schild',pr.lege(H,rundEck([[-.24,.700],[.24,.700],[.24,.805],[-.24,.805]],.008),.008)); gitter(pr,add,H,rundEck([[-.52,.375],[.52,.375],[.56,.480],[-.56,.480]],.04),schR,.05);
  spiegelTeile(add,pk,1.065,.50,.10,.066); };

// ---------- Marder: nach der zweiten Zeichnung von Lukas, ab Werk mit Heckflügel ----------
FORMEN.marder={ hof:[.68,.665,2.08], felge:1, schatten:[.94,.92], L:[-1.98,2.26], achse:[1.27,-1.28], r:.366, breit:.262, spur:.768, nV:4.4, nH:5.4,
  schwelle:kurve([-1.98,.29],[-1.7,.205],[.9,.175],[1.7,.170],[2.26,.200]), gurt:kurve([-1.98,.715],[-1.62,.860],[-1.2,.955],[-.3,.965],[.75,.955],[1.27,.920],[1.72,.860],[2.02,.760],[2.26,.640]), w:kurve([-1.98,.860],[-1.28,.945],[-.35,.885],[.55,.885],[1.27,.930],[2.26,.850]),
  kante:{ t:kurve([-1.98,.66],[-1.1,.66],[.3,.60],[1.3,.66],[2.26,.62]), a:kurve([-1.98,.004],[-1.2,.014],[-.2,.012],[.8,.014],[2.26,.002]), tal:kurve([-1.0,.0],[-.55,.032],[.45,.030],[.9,.0]), w:.08 }, schulter:[[-1.28,.044,.44],[1.27,.030,.40]], haubeK:{ f:.42, a:kurve([.95,.010],[1.5,.016],[2.05,.004]), w:.08 },
  seite:kurve([0,-.050],[.12,-.010],[.36,.0],[.62,.004],[.78,-.006],[.90,-.026],[1,-.066]), bauch:.028, vorn:kurve([0,-.170],[.12,-.075],[.30,.0],[.50,.018],[.70,-.020],[.85,-.085],[1,-.210]), hinten:kurve([0,.170],[.15,.085],[.40,.012],[.65,.0],[.85,.020],[1,.080]), haube:.045,
  kab:{ z0:1.00,z1:-1.60, d0:.20,d1:-.44, wu:.775,wo:.555, dach:kurve([-1.6,1.07],[-1.2,1.165],[-.75,1.265],[-.38,1.335],[.0,1.360],[.30,1.325]), nV:3.2,nH:3.4, loch:[3,.93,.88], krumm:1.2, krummH:1.36 } };
KITMASS.marder={ zV:2.26,zH:-1.98,yv:.205,ys:.215,yh:.300,w:.94,vonS:.82,bisS:-.82, heck:[-1.80,.62], gt:[-1.60,.74,.205], platte:[[.06,-.065],[-.36,-.080],[-.46,.140],[.03,.030]], str:[[1.04,1.92],[-.40,.14],[-1.90,-1.74]], zVr:1.75,sx:.80 };
SITZ.marder={sitz:[-.07,.06],auge:[.32,1.130,-.20],haube:[0,1.16,1.00],an:[.32,.945,.57]};
FENSTER.marder={ v:punkte2(frontV(FORMEN.marder,.10,.93,.94,.04)), s:bandS(FORMEN.marder,.17,.84,9,-9,[.20,.34]) };
AUTOS.push({id:'marder',name:'Marder',art:'Coupé mit Flügel',ps:350,vmax:246,grip:101,bremse:105,masse:.93,wild:1.05,ton:.94,f:'#46247e',rf:1,w:2});
TEILE.marder=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O';
  fenster(pk,add,S,bandS(D,.15,.86,9,-.55,[.20,.3]),schK,true); fenster(pk,add,S,bandS(D,.17,.84,-.61,-9,[.2,.34]),schK,true); fenster(pk,add,V,frontV(D,.06,.90,.95),schK); fenster(pk,add,O,heckO(D,.36,.92,.80),schK);
  b2('fuge',pr.linie(S,[[.76,.955],[.90,.70],[.80,.655],[.695,.560],[.690,.300],[-.44,.315],[-.50,.60],[-.57,.955]])); b2('griffM',pr.lege(S,rundEck([[-.20,.765],[-.42,.765],[-.42,.820],[-.20,.820]],.026),.0012)); b2('lack',griff(pr,-.31,.793));
  b2('matt',pr.linie(S,[[.80,.235],[.40,.240],[0,.252],[-.40,.275],[-.70,.312]],.030,.004)); fuge2(pr,add,O,[[-.74,1.05],[-.69,1.58],[-.54,1.86],[0,1.94],[.54,1.86],[.69,1.58],[.74,1.05]]); fuge2(pr,add,O,[[-.62,-1.55],[-.60,-1.82],[.60,-1.82],[.62,-1.55]]);
  // Schlitze hinter dem Vorderrad und hinter dem Hinterrad
  for(const l of [[[.795,.265],[.735,.265],[.735,.560],[.780,.590]],[[-1.765,.300],[-1.825,.330],[-1.825,.540],[-1.765,.570]]]){ const g=rundEck(l,.020); schR.push([S,g]); const m=mulde(pr,S,g,.05,.86); b2('matt',m.wand); b2('innen',m.boden); b2('schwarz',m.kante); }
  // Front: liegende, runde Leuchten und große runde Gittereinlässe an den Ecken
  for(const s of [1,-1]){ lampe(pr,add,rundEck([[s*.50,.600],[s*.80,.605],[s*.860,.665],[s*.820,.735],[s*.56,.715]],[.05,.05,.05,.05,.06]),[[s*.605,.655,.036],[s*.725,.664,.040]],schR,s); add('tagl',linieTief(pr,V,[[s*.530,.612],[s*.795,.616],[s*.846,.666]],.009,.006));
    const g=Array.from({length:44},(_,i)=>{ const a=i/44*Math.PI*2; return [s*(.635+Math.cos(a)*.150),.385+Math.sin(a)*.138]; }); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.10,.90); add('matt',m.wand); add('innen',m.boden); add('schwarz',m.kante); add('chrom',pr.linie(V,g,.008,.004,true)); add('waben',tiefer(pr,V,g,.018,.97,.062)); }
  gitter(pr,add,V,rundEck([[-.36,.285],[.36,.285],[.40,.400],[-.40,.400]],.035),schR,.09); add('schild',pr.lege(V,rundEck([[-.23,.440],[.23,.440],[.23,.498],[-.23,.498]],.006),.012));
  // Heck: je ein schmaler Leuchtschlitz bis um die Ecke, Auspuff unten außen
  for(const s of [-1,1]){ const g=rundEck([[s*.47,.618],[s*.80,.606],[s*.80,.676],[s*.50,.662]],.018); if(s>0) schR.push([H,g]); const m=mulde(pr,H,g,.035,.95); add('gehaeuse',m.wand); add('schwarz',m.boden); add('schwarz',m.kante); add('rotklar',pr.lege(H,g,.001,.04)); add('rueck',linieTief(pr,H,[[s*.51,.640],[s*.78,.641]],.024,.012)); } b2('rueck',pr.linie(S,[[-1.70,.641],[-1.90,.641]],.022,.004));
  add('schild',pr.lege(H,rundEck([[-.24,.445],[.24,.445],[.24,.550],[-.24,.550]],.008),.008)); gitter(pr,add,H,rundEck([[-.40,.300],[.40,.300],[.42,.385],[-.42,.385]],.03),schR,.05); auspuffe(add,[[.56,.300],[-.56,.300]],.056,D.L[0]+.17);
  // Lüftungslamellen unter der Heckscheibe, decken den Übergang zum Heckdeckel
  { const alle=new Projektor([pr.g,pk.g]); add('fuge',alle.lege(O,rundEck([[-.55,-1.52],[.55,-1.52],[.50,-1.19],[-.50,-1.19]],.05),.006,.025)); lamellen(alle,add,z=>lerp(.50,.46,(z+1.52)/.33),-1.20,-1.51,5,'schwarz',.020); }
  spiegelTeile(add,pk,1.005,.52,.10,.062); };

// ---------- Hornisse: nach der dritten Zeichnung von Lukas, kantig mit spitzer Nase ----------
FORMEN.hornisse={ hof:[.66,.36,2.26], felge:3, schatten:[.97,1.0], L:[-2.22,2.40], achse:[1.30,-1.25], r:.360, breit:.285, spur:.790, nV:5.6, nH:7.5,
  schwelle:kurve([-2.22,.30],[-1.8,.200],[1.6,.150],[2.40,.135]), gurt:kurve([-2.22,.985],[-1.95,.975],[-1.45,.935],[-.6,.930],[.5,.940],[1.0,.900],[1.35,.840],[1.70,.745],[2.05,.610],[2.40,.450]), w:kurve([-2.22,.900],[-1.25,.965],[-.35,.890],[.55,.890],[1.30,.945],[2.40,.850]),
  kante:{ t:kurve([-2.22,.60],[-1.2,.74],[-.1,.86],[.45,.80],[.78,.72],[1.4,.72],[2.40,.70]), a:kurve([-2.22,.010],[-1.0,.022],[.0,.026],[.75,.028],[1.4,.016],[2.40,.004]), tal:kurve([-1.0,.0],[-.5,.040],[.5,.042],[.95,.0]), w:.040 }, schulter:[[-1.28,.036,.48],[1.30,.020,.40]], haubeK:{ f:.46, a:kurve([.7,.010],[1.4,.018],[2.20,.004]), w:.05 },
  seite:kurve([0,-.055],[.12,-.014],[.38,.002],[.60,.006],[.75,-.002],[.88,-.030],[1,-.075]), bauch:.018, vorn:kurve([0,-.215],[.25,-.150],[.55,-.055],[.82,.0],[1,-.030]), hinten:kurve([0,.30],[.14,.030],[.24,.0],[.36,.055],[.50,.175],[.62,.245],[.85,.255],[1,.215]), haube:.020,
  kab:{ z0:.68,z1:-1.96, d0:-.06,d1:-1.36, wu:.775,wo:.545, dach:kurve([-1.9,1.075],[-1.6,1.150],[-1.2,1.225],[-.75,1.265],[-.35,1.262],[-.05,1.225]), nV:3.8,nH:4.6, loch:[4,.92,.90], krumm:1.1, krummH:1.25 } };
KITMASS.hornisse={ zV:2.40,zH:-2.22,yv:.140,ys:.190,yh:.300,w:.95,vonS:.84,bisS:-.80, heck:[-1.86,.74], gt:[-1.74,.78,.19], str:[[.74,2.12],[-.92,-.12]], zVr:1.78,sx:.80 };
SITZ.hornisse={sitz:[-.09,.10],auge:[.32,1.060,-.40],haube:[0,1.08,.76],an:[.32,.880,.37]};
FENSTER.hornisse={ v:punkte2(frontV(FORMEN.hornisse,.10,.93,.94,.03)), s:bandS(FORMEN.hornisse,.17,.84,9,-.66,[.17,.34]) };
AUTOS.push({id:'hornisse',name:'Hornisse',art:'Kantiger Sportwagen',ps:510,vmax:262,grip:102,bremse:102,masse:1.0,wild:1.1,ton:.88,f:'#2a7fd0',rf:0});
TEILE.hornisse=(D,pr,pk,add,b2,schR,schK)=>{ const S='S',V='V',H='H',O='O',k=kabM(D);
  // Seitenscheibe endet an der schrägen Türlinie, dahinter die spitze Ecke und die lange Heckscheibe
  { const l=bandS(D,.14,.87,9,-.60,[.17,.3]).map(([z,y])=>[z<-.45?z-Math.max(0,y-.95)*.42:z,y]); fenster(pk,add,S,l,schK,true); }
  fenster(pk,add,S,rundEck([[-.93,1.150],[-1.28,1.000],[-1.60,1.020],[-1.36,1.095],[-1.14,1.145]],[.02,.02,.02,.05,.04]),schK,true); fenster(pk,add,V,frontV(D,.06,.90,.95,.03),schK); fenster(pk,add,O,rundEck([[-.53,-1.76],[.53,-1.76],[.42,-.98],[-.42,-.98]],.04),schK);
  b2('fuge',pr.linie(S,[[.70,.94],[.775,.71],[.740,.235],[-.37,.245],[-.44,.61],[-.555,.93]])); { const g=[[-.02,.640],[-.02,.668],[-.38,.765],[-.40,.757],[-.38,.737]]; b2('griffM',pr.lege(S,g,.0014)); b2('lack',pr.linie(S,[[-.05,.665],[-.36,.750]],.012,.010)); }
  b2('matt',pr.linie(S,[[.84,.205],[-.80,.225]],.045,.004));
  fuge2(pr,add,O,[[-.72,.74],[-.62,1.62],[-.44,2.10],[.44,2.10],[.62,1.62],[.72,.74]]); fuge2(pr,add,O,[[-.72,-1.80],[-.70,-1.93],[.70,-1.93],[.72,-1.80]]);
  // Front: scharf geschnittene Leuchten direkt unter der Haubenkante, breiter Einlass darunter
  for(const s of [1,-1]){ lampe(pr,add,rundEck([[s*.44,.325],[s*.70,.245],[s*.815,.290],[s*.845,.420],[s*.50,.385]],[.008,.012,.012,.008,.008]),[[s*.600,.333,.026],[s*.690,.338,.028],[s*.772,.350,.026]],schR,s); add('tagl',linieTief(pr,V,[[s*.460,.328],[s*.700,.256],[s*.803,.297],[s*.828,.402]],.009,.006)); }
  gitter(pr,add,V,rundEck([[-.46,.165],[.46,.165],[.38,.262],[-.38,.262]],.010),schR,.09); for(const s of [1,-1]){ const g=rundEck([[s*.53,.165],[s*.78,.180],[s*.775,.225],[s*.56,.235]],.008); if(s>0) schR.push([V,g]); const m=mulde(pr,V,g,.08,.9); add('matt',m.wand); add('innen',m.boden); add('schwarz',m.kante); add('waben',tiefer(pr,V,g,.03,.95,.062)); }
  { const z=pr.strahl(V,.001,.325).p[2]; add('schild',new THREE.PlaneGeometry(.40,.080).rotateX(-.12).translate(0,.312,z+.012)); add('schwarz',quader(.41,.088,.05,0,.312,z-.018,.006)); }
  // Heck: große, gezackte Leuchten um die Ecke, vorstehender Stoßfänger, Diffusor
  for(const s of [1,-1]){ const g=rundEck([[s*.42,.855],[s*.775,.875],[s*.775,.690],[s*.665,.610],[s*.585,.740]],.010); if(s>0) schR.push([H,g]); const m=mulde(pr,H,g,.045,.94); add('gehaeuse',m.wand); add('gehaeuse',m.boden); add('schwarz',m.kante); add('rotklar',pr.lege(H,g,.0015,.04)); add('rueck',linieTief(pr,H,[[s*.475,.840],[s*.755,.856],[s*.755,.700],[s*.676,.642]],.015,.014)); add('rueck',linieTief(pr,H,[[s*.620,.788],[s*.728,.795]],.022,.022)); }
  { const g=rundEck([[-1.655,.825],[-1.865,.880],[-1.865,.690],[-1.780,.575]],.010); schR.push([S,g]); const m=mulde(pr,S,g,.035,.92); b2('gehaeuse',m.wand); b2('gehaeuse',m.boden); b2('schwarz',m.kante); b2('rotklar',pr.lege(S,g,.0015,.04)); b2('rueck',linieTief(pr,S,[[-1.848,.860],[-1.690,.816],[-1.782,.612]],.014,.012)); }
  b2('fuge',pr.linie(S,[[-1.70,.385],[-2.12,.530]],.007)); gitter(pr,add,H,rundEck([[-.42,.690],[.42,.690],[.50,.800],[-.50,.800]],.010),schR,.045); add('schild',pr.lege(H,rundEck([[-.24,.555],[.24,.555],[.24,.655],[-.24,.655]],.006),.010));
  gitter(pr,add,H,rundEck([[-.62,.325],[.62,.325],[.70,.440],[-.70,.440]],.012),schR,.07); for(const s of [-1,1]) for(const x of [.40,.52]){ const f=rundEck([[-.050,-.038],[.050,-.038],[.050,.038],[-.050,.038]],.010),z=D.L[0]+.03; const o=rundEck([[-.041,-.029],[.041,-.029],[.041,.029],[-.041,.029]],.008); f.holes.push(o); add('auspuff',new THREE.ExtrudeGeometry(f,{depth:.12,bevelEnabled:false}).translate(s*x,.382,z)); add('innen',new THREE.ShapeGeometry(o).rotateY(Math.PI).translate(s*x,.382,z+.05)); }
  spiegelTeile(add,pk,.985,.22,.105,.056); };
