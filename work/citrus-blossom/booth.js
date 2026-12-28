// 3D booth, modelled from Nikolette's own setup photo. Units are metres, +z faces the visitor.
(async()=>{
const $=i=>document.getElementById(i),stage=$('stage'),cv=$('cv'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const flat=()=>stage.classList.add('flat');
if(!window.THREE)return flat();
let R;try{R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){return flat()}
const T=THREE,Y='#f8b912',K='#17130c';
try{await Promise.race([Promise.all([document.fonts.load('80px Sacramento'),document.fonts.load('40px Belleza')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene(),C=new T.PerspectiveCamera(36,1,.05,60);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a);

/* light and reflections */
{const e=new T.Scene(),b=(c,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);e.add(m)};
e.background=new T.Color('#8a6a22');b(0xffffff,0,6,0,6,.2,6);b(0xffffff,-6,2,3,.2,5,2);b(0xffffff,6,3,1,.2,3,3);b(0x2a1c08,0,-4,0,12,.2,12);b(0x1a1208,0,1,6,3,5,.2);b(0xfff3cf,3,1,-6,3,4,.2);
const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.03).texture}
S.add(new T.HemisphereLight(0xffffff,0xf3c65a,.42));
const sun=new T.DirectionalLight(0xfff4df,.95);sun.position.set(-3.2,6,5.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-3,near:1,far:16});sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;sun.shadow.radius=4;S.add(sun);
const warm=new T.PointLight(0xffd28a,.75,5,1.6);warm.position.set(0,1.95,.5);S.add(warm);

/* materials and painted textures */
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,envMapIntensity:.16,...o});
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const slice=(g,x,y,r,ring=K)=>{g.save();g.translate(x,y);const c=(q,f)=>{g.fillStyle=f;g.beginPath();g.arc(0,0,q,0,7);g.fill()};c(r,ring);c(r*.93,Y);c(r*.8,'#fff');g.fillStyle=Y;g.strokeStyle=Y;g.lineJoin='round';g.lineWidth=r*.05;for(let i=0;i<9;i++){g.rotate(Math.PI*2/9);g.beginPath();g.moveTo(0,-r*.12);g.lineTo(r*.175,-r*.64);g.quadraticCurveTo(0,-r*.79,-r*.175,-r*.64);g.closePath();g.fill();g.stroke()}g.restore()};
const wood=(a,b,n=70)=>tex(512,128,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.strokeStyle=b;g.globalAlpha=rr(.06,.3);g.lineWidth=rr(.6,2.6);const y=rr(0,h),k=rr(-5,5);g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+k,w*.6,y-k,w,y+k/2);g.stroke()}});
const mW=M('#fff',{map:wood('#b87848','#5f3216'),roughness:.6}),mD=M('#fff',{map:wood('#5a3018','#1f0d04'),roughness:.55}),mB=M('#0f0e0c',{roughness:.5}),mBlack=M('#080706',{roughness:.9}),mTop=M('#dcd9d2',{roughness:1,side:2}),mWhite=M('#f3f1ec',{roughness:.95,side:2}),mMetal=M('#34322f',{metalness:.7,roughness:.4}),mRed=M('#8d0912',{roughness:.75,side:2}),
mGold=M('#e9b04a',{metalness:1,roughness:.2,envMapIntensity:1.35}),mSil=M('#b9cbe6',{metalness:1,roughness:.17,envMapIntensity:1.35});
const add=(g,m,x=0,y=0,z=0,p=S,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=!!sh;p.add(o);return o};
const box=(w,h,d,m,x,y,z,p,sh)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p,sh);
const rod=(a,b,r,m,p=S)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=add(new T.CylinderGeometry(r,r,A.distanceTo(B),8),m,0,0,0,p);o.position.copy(A).lerp(B,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize());return o};
const grp=(x,y,z,ry=0,p=S)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};
const O=new T.Object3D();

/* ground shadow, and the lemon behind the tent */
const gr=add(new T.PlaneGeometry(30,30),new T.ShadowMaterial({color:0x6b3d00,opacity:.34}),0,0,0,S,0);gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;
{const ao=add(new T.PlaneGeometry(5.4,5.4),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,(g,w)=>{const q=g.createRadialGradient(128,128,30,128,128,128);q.addColorStop(0,'rgba(95,52,0,.5)');q.addColorStop(.55,'rgba(95,52,0,.3)');q.addColorStop(1,'rgba(95,52,0,0)');g.fillStyle=q;g.fillRect(0,0,w,w)})}),0,.004,0,S,0);ao.rotation.x=-Math.PI/2}
const lemon=add(new T.CircleGeometry(2.55,72),new T.MeshBasicMaterial({transparent:true,map:tex(1024,1024,(g,w)=>{const r=w/2;g.translate(r,r);const c=(q,f)=>{g.fillStyle=f;g.beginPath();g.arc(0,0,q,0,7);g.fill()};c(r-2,'#ffd65a');c(r*.9,'#fff1c2');g.fillStyle='#ffcf45';g.strokeStyle='#ffcf45';g.lineJoin='round';g.lineWidth=26;for(let i=0;i<9;i++){g.rotate(Math.PI*2/9);g.beginPath();g.moveTo(0,-r*.1);g.lineTo(r*.185,-r*.72);g.quadraticCurveTo(0,-r*.88,-r*.185,-r*.72);g.closePath();g.fill();g.stroke()}})}),0,2.1,-3,S,0);

/* canopy */
{const E=1.58,H=2.16,n=14;for(let s=0;s<4;s++){const g=new T.PlaneGeometry(1,1,n,n),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)*2,v=p.getY(i)+.5,w=E*(1-v),sag=-.035*(1-u*u)*Math.sin(v*Math.PI);p.setXYZ(i,u*w,H+.74*Math.pow(v,1.22)+sag,w)}g.computeVertexNormals();add(g,mTop,0,0,0).rotation.y=s*Math.PI/2}
for(let s=0;s<4;s++){const m=s?mWhite:M('#fff',{roughness:.95,side:2,map:tex(2048,170,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle=K;g.font='118px Sacramento, cursive';g.textAlign='center';g.textBaseline='middle';g.fillText('Citrus Blossom Creations',w/2+50,h/2+4);const tw=g.measureText('Citrus Blossom Creations').width;slice(g,w/2-tw/2-40,h/2,56)})});
const v=add(new T.PlaneGeometry(E*2,.262),m,0,H-.13,E);const o=new T.Group();S.add(o);o.add(v);o.rotation.y=s*Math.PI/2}
for(const x of[-1.5,1.5])for(const z of[-1.5,1.5]){box(.045,2.2,.045,M('#e8e6e1',{metalness:.3,roughness:.4}),x,1.1,z);box(.12,.015,.12,mMetal,x,.01,z)}
const g=M('#c9c7c2',{metalness:.5,roughness:.4});for(const z of[-1.48,1.46])for(let i=0;i<4;i++){const x=-1.5+i*.75;rod([x,1.9,z],[x+.75,2.12,z],.009,g);rod([x,2.12,z],[x+.75,1.9,z],.009,g)}}

/* cloth that gathers as it opens */
const cloth=(side,z,back)=>{const nx=56,ny=26,g=new T.PlaneGeometry(1,1,nx,ny);if(side>0){const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}}const m=add(g,new T.MeshStandardMaterial({color:'#fffdf8',roughness:1,side:2,envMapIntensity:.35,transparent:!!back,opacity:back?.96:1}),0,0,z);
m.set=o=>{const p=g.attributes.position;for(let j=0,i=0;j<=ny;j++)for(let k=0;k<=nx;k++,i++){const u=k/nx,v=j/ny,y=2.1-v*2.07,tie=Math.exp(-Math.pow((y-1.0)/.3,2)),w=1.5*(1-o)+o*(.3-.2*tie+.1*v),a=.022+.034*o*(1-.55*tie),f=Math.sin(u*Math.PI*18+v*.8)*a+Math.sin(u*7+v*3)*.02*(1-o);p.setXYZ(i,side*(1.5-u*w)-side*o*.03*tie,y,f+(1-o)*.015*Math.sin(v*6+u*3))}p.needsUpdate=true;g.computeVertexNormals()};return m};
const cur=[cloth(-1,1.47),cloth(1,1.47)],tie=[];let open=-1;
for(const[s,z]of[[-1,-1.38],[1,-1.38]])cloth(s,z,1).set(1);
for(const[s,z,f]of[[-1,1.47,1],[1,1.47,1],[-1,-1.38,0],[1,-1.38,0]]){const t=add(new T.TorusGeometry(.062,.012,8,20),mBlack,s*1.425,1,z);t.rotation.x=Math.PI/2;if(f)tie.push(t)}
const setOpen=o=>{if(o===open)return;open=o;cur.forEach(c=>c.set(o));tie.forEach(t=>t.visible=o>.93);R.shadowMap.needsUpdate=true};

/* back wall and sign */
box(2.94,2.1,.02,M('#2a2017',{roughness:1}),0,1.06,-1.5);
add(new T.PlaneGeometry(1.86,.97),M('#fff',{roughness:.6,map:tex(1860,970,(g,w,h)=>{g.fillStyle=Y;g.fillRect(0,0,w,h);g.fillStyle=K;g.fillRect(0,835,w,135);
g.beginPath();g.moveTo(120,835);g.lineTo(120,420);g.arc(405,420,285,Math.PI,0);g.lineTo(690,835);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=12;g.strokeStyle=K;g.stroke();
slice(g,405,350,130);g.textAlign='center';g.fillStyle=K;g.font='84px Sacramento, cursive';g.fillText('Citrus Blossom',405,600);g.fillText('Creations',405,690);g.font='36px Belleza, sans-serif';g.fillText('Where luxury blooms',405,775);
g.font='270px Sacramento, cursive';g.fillText('Permanent',1255,270);g.fillText('Jewelry',1255,500);g.font='66px Belleza, sans-serif';g.fillText('Bracelets, anklets, rings',1255,670);g.fillText('necklaces and more',1255,750);
g.fillStyle='#fff';g.font='62px Belleza, sans-serif';g.fillText('To book, contact Nikolette: 321-231-2730',w/2,924)})}),0,1.55,-1.485);{const b=S.children[S.children.length-1].material;b.emissive.set('#fff');b.emissiveMap=b.map;b.emissiveIntensity=.35}

/* counter and welding station */
const ct=grp(-.02,0,-.42,.05);
box(1.42,.8,.56,mBlack,0,.5,0,ct);box(1.6,.05,.68,mW,0,.94,0,ct);box(1.54,.1,.63,mW,0,.13,0,ct);for(const x of[-.71,0,.71])box(.1,.72,.02,mW,x,.55,.29,ct);for(const s of[-1,1])for(const z of[-.25,.25])box(.02,.72,.1,mW,s*.72,.55,z,ct);
for(const x of[-.66,.66])for(const z of[-.22,.22]){const c=add(new T.CylinderGeometry(.04,.04,.03,16),mB,x,.04,z,ct);c.rotation.z=Math.PI/2}
{const p=add(new T.SphereGeometry(1,32,12,0,7,0,Math.PI/2),M('#191715',{roughness:.45}),-.3,.965,.08,ct);p.scale.set(.25,.035,.17);
box(.24,.17,.2,M('#f2f0ea',{roughness:.4}),-.62,1.05,-.17,ct);box(.2,.1,.004,mB,-.62,1.06,-.068,ct);for(let i=0;i<3;i++){const k=add(new T.CylinderGeometry(.014,.014,.02,16),i==1?M(Y):mMetal,-.68+i*.06,1.005,-.06,ct);k.rotation.x=Math.PI/2}
add(new T.TubeGeometry(new T.CatmullRomCurve3([[-.52,1.02,-.07],[-.46,.975,.02],[-.58,.975,.16],[-.48,.98,.2],[-.42,1.0,.17]].map(a=>new T.Vector3(...a))),40,.006,6),mB,0,0,0,ct);rod([-.44,.985,.185],[-.36,1.02,.12],.011,M(Y,{roughness:.4}),ct);
const l=new T.CatmullRomCurve3([[-.62,.97,.18],[-.6,1.25,.05],[-.36,1.42,-.06],[-.1,1.28,-.1],[-.04,.97,-.12]].map(a=>new T.Vector3(...a)));add(new T.TubeGeometry(l,50,.011,8),M('#fffaf0',{emissive:'#fff0c8',emissiveIntensity:.65}),0,0,0,ct)}
const frame=(x,z,w,h,ry,f,p=ct,y=.97)=>{const g=grp(x,y,z,ry,p);const i=new T.Group();i.rotation.x=-.24;g.add(i);box(w,h,.018,M('#f4efe4',{roughness:.5}),0,h/2,0,i);add(new T.PlaneGeometry(w*.86,h*.88),M('#fff',{map:tex(300,400,f),roughness:.6}),0,h/2,.0105,i,0)};
frame(.16,-.1,.2,.27,.12,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);slice(g,60,56,34);g.fillStyle=K;g.textAlign='center';g.font='62px Sacramento';g.fillText('Chains',180,75);g.font='30px Belleza';['Bracelets','Anklets','Rings','Necklaces','Hand chains','Body chains'].forEach((t,i)=>g.fillText(t,w/2,140+i*43))});
frame(.42,-.1,.17,.24,-.14,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#dfeaf2');q.addColorStop(1,'#8aa7bd');g.fillStyle=q;g.fillRect(0,0,w,h)});
{const y=1.06,b=add(new T.CylinderGeometry(.03,.03,.24,20),mD,.33,y,.12,ct);b.rotation.z=Math.PI/2;box(.02,.1,.02,mD,.33,1.01,.12,ct);box(.13,.015,.08,mD,.33,.972,.12,ct);for(let i=0;i<6;i++){const t=add(new T.TorusGeometry(.037,.0035,8,28),i%3==2?mSil:mGold,.24+i*.036,y-.006,.12,ct);t.rotation.y=Math.PI/2}}
{const s=grp(-.42,0,.3,.2);box(.32,.04,.24,mBlack,0,.3,0,s);for(const x of[-1,1]){const l=box(.03,.3,.22,mBlack,x*.14,.15,0,s);l.rotation.z=x*-.06}for(let i=0;i<20;i++)add(new T.CylinderGeometry(.01,.01,.004,8),mWhite,-.12+(i%5)*.06,.322,-.08+(i/5|0)*.053,s,0)}

/* chain links */
class Link extends T.Curve{constructor(a,b,e){super();this.a=a;this.b=b;this.e=e}getPoint(t,o=new T.Vector3()){const k=t*Math.PI*2,c=Math.cos(k),s=Math.sin(k);return o.set(Math.sign(c)*Math.pow(Math.abs(c),this.e)*this.a,Math.sign(s)*Math.pow(Math.abs(s),this.e)*this.b,0)}}
const lg=(a,b,r,e,n=26,q=7)=>new T.TubeGeometry(new Link(a,b,e),n,r,q,true);

/* chain rack */
const rk=grp(1.02,0,.12,-.38);
for(const x of[-.31,.31]){box(.028,1.86,.028,mB,x,.97,0,rk);rod([x,.3,0],[x,.07,.27],.011,mB,rk);rod([x,.3,0],[x,.07,-.27],.011,mB,rk);rod([x,.07,-.27],[x,.07,.27],.011,mB,rk)}
for(const y of[.62,1.14])box(.6,.085,.022,mD,0,y,0,rk);box(.6,.026,.026,mB,0,.12,0,rk);
{const s=new T.Shape();s.moveTo(-.32,0);s.absellipse(0,0,.32,.17,Math.PI,0,true);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.025,bevelEnabled:false,curveSegments:32});add(g,M('#4a2412',{roughness:.5}),0,1.86,-.012,rk);box(.6,.68,.015,M('#3a2013',{roughness:.95}),0,1.52,-.012,rk)}
for(let i=0;i<13;i++)rod([-.3+i*.05,.14,0],[-.3+i*.05,1.1,0],.0022,mMetal,rk);for(let i=0;i<18;i++)rod([-.3,.16+i*.053,0],[.3,.16+i*.053,0],.0022,mMetal,rk);
{const n=15,K2=[];for(let r=0;r<2;r++)for(let i=0;i<n;i++)K2.push({x:-.27+i*.0386,y:1.835-r*.335,l:rr(.26,.31),s:[.0085,.0115,.0065][(i+r)%3],m:(i*5+r*3)%7<2});
for(const sil of[0,1]){const L=K2.filter(c=>+c.m==sil),pts=[];for(const c of L){const st=c.s*1.55,k=c.l/st|0;for(let j=0;j<k;j++)pts.push([c.x,c.y-j*st,c.s,j])}
const im=new T.InstancedMesh(lg(1,.55,.2,.8,14,5),sil?mSil:mGold,pts.length);pts.forEach(([x,y,s,j],i)=>{O.position.set(x,y,.012);O.rotation.set(0,j%2?1.15:-.35,Math.PI/2,'YXZ');O.scale.setScalar(s);O.updateMatrix();im.setMatrixAt(i,O.matrix)});rk.add(im)}
for(let r=0;r<2;r++)rod([-.29,1.845-r*.335,.014],[.29,1.845-r*.335,.014],.004,mGold,rk)}
{const b=grp(-.13,.9,.035,0,rk);b.rotation.z=.12;b.rotation.x=-.1;box(.3,.4,.016,mW,0,0,0,b);add(new T.PlaneGeometry(.255,.355),M('#fff',{roughness:1,map:tex(360,500,(g,w,h)=>{g.fillStyle='#1d1c1a';g.fillRect(0,0,w,h);g.fillStyle='#f3efe6';g.textAlign='center';g.font='84px Sacramento';g.fillText('Pick a chain',w/2,90);g.font='40px Belleza';['Hold it up to','your skin in','the daylight.'].forEach((t,i)=>g.fillText(t,w/2,180+i*52));slice(g,w/2,400,62,'#f3efe6')})}),0,0,.009,b,0)}

/* jewelry table */
const tb=grp(-1.08,0,.35,.7);
box(.95,.025,.36,mB,0,.76,0,tb);for(const x of[-.46,.46])for(const z of[-.16,.16])box(.022,.76,.022,mB,x,.38,z,tb);for(const x of[-.46,.46])box(.02,.02,.34,mB,x,.08,0,tb);rod([-.46,.08,-.1],[.46,.08,-.1],.009,mB,tb);
{const card=k=>tex(220,280,(g,w,h)=>{g.fillStyle='#fffefb';g.fillRect(0,0,w,h);g.strokeStyle='#e5dcc6';g.lineWidth=5;g.strokeRect(4,4,w-8,h-8);g.fillStyle=K;g.textAlign='center';g.font='36px Sacramento';g.fillText('Citrus Blossom',w/2,54);g.strokeStyle=k%3==1?'#9b9ea4':'#c08a1e';g.lineWidth=5;g.setLineDash(k%2?[9,5]:[]);g.beginPath();g.ellipse(w/2,120,64,42,0,.1,Math.PI-.1);g.stroke();g.setLineDash([]);if(k%2==0){g.fillStyle='#c08a1e';g.beginPath();g.arc(w/2,166,10,0,7);g.fill()}slice(g,170,232,34)});
for(let r=0;r<2;r++)for(let i=0;i<5;i++){const c=box(.135,.175,.012,M('#fff',{roughness:.7}),-.36+i*.18+(r?.03:0),.85,r?-.09:.06,tb);c.rotation.x=-.5;const f=add(new T.PlaneGeometry(.13,.168),M('#fff',{map:card(i+r*2),roughness:.7}),0,0,.0065,c,0)}}

/* greenery */
const leafG=new T.OctahedronGeometry(1,0);leafG.scale(.34,1,.12);
const leaves=(n,f,p,cols=['#2c5a2b','#3f7436','#234a26','#55863f'])=>{const im=new T.InstancedMesh(leafG,M('#fff',{roughness:.9}),n),c=new T.Color();for(let i=0;i<n;i++){const[x,y,z,s]=f(i/n);O.position.set(x,y,z);O.rotation.set(rr(0,6.3),rr(0,6.3),rr(0,6.3));O.scale.setScalar(s);O.updateMatrix();im.setMatrixAt(i,O.matrix);im.setColorAt(i,c.set(cols[rnd()*cols.length|0]))}im.castShadow=im.receiveShadow=true;p.add(im);return im};
const hd=grp(1.72,0,1.95,-.3);box(.5,.62,.4,M('#1f3f20'),0,.31,0,hd);leaves(1500,()=>{const f=rnd()*5|0,a=rr(-1,1),b=rr(-1,1);return[f==0?.25:f==1?-.25:a*.25,f==4?.63:f<2?.32+b*.31:.32+a*0+b*.31,f==2?.2:f==3?-.2:b*(f==4?.2:0)+(f<2?a*.2:0),rr(.022,.036)].map((v,i)=>v)},hd);
const hol=new T.Group();S.add(hol);
const bow=(x,y,z,s,m,p,tail=.9,ry=0)=>{const g=grp(x,y,z,ry,p);g.scale.setScalar(s);for(const d of[-1,1]){const l=add(new T.TorusGeometry(.14,.055,8,20),m,d*.17,.03,0,g);l.scale.set(1.15,.75,.9);l.rotation.z=d*.35;const t=new T.PlaneGeometry(.11,tail,1,14),q=t.attributes.position;for(let i=0;i<q.count;i++){const v=.5-q.getY(i)/tail;q.setX(i,q.getX(i)*(1+v*.5)+d*(.05+v*.12));q.setZ(i,Math.sin(v*9+d)*.03)}t.computeVertexNormals();add(t,m,0,-tail/2,.02,g)}add(new T.SphereGeometry(.06,16,12),m,0,.02,.05,g);return g};
bow(0,.46,.22,.75,mBlack,hd,.5);
for(const s of[-1,1]){bow(s*1.08,1.98,-1.36,.8,mRed,hol,1.15);leaves(420,t=>[s*1.1+rr(-.05,.05)+Math.sin(t*14)*.03,1.98-t*1.75,-1.42+rr(-.03,.05),rr(.04,.065)],hol)}
{const w=grp(1.5,1.62,1.6,0,hol);leaves(520,t=>{const a=t*6.283,q=rr(-.05,.05);return[Math.cos(a)*(.2+q),Math.sin(a)*(.2+q),rr(-.04,.04),rr(.035,.055)]},w);for(let i=0;i<7;i++){const a=i*.898;for(let k=0;k<5;k++){const e=k*1.257,m=add(new T.SphereGeometry(.032,10,8),mRed,Math.cos(a)*.2+Math.cos(e)*.03,Math.sin(a)*.2+Math.sin(e)*.03,.055,w);m.scale.z=.35}}}
const orn=(x,y,z,s)=>{const o=add(new T.IcosahedronGeometry(.075,1),M('#9d0a18',{metalness:.35,roughness:.18,flatShading:true,envMapIntensity:1.1}),x,y,z,hol);o.scale.set(s,s*1.1,s);rod([x,y+.07*s,z],[x,2.1,z],.002,mMetal,hol)};
orn(-1.12,1.8,.35,1);orn(-.82,1.88,-.5,.8);orn(1.2,1.83,.75,1.05);orn(.72,1.9,-.7,.75);orn(-.45,1.9,.9,.7);
const gnome=(x,y,z,s)=>{const g=grp(x,y,z,.2,hol);g.scale.setScalar(s);leaves(420,t=>{const a=t*90,r=.2*(1-t*.62)*rr(.6,1);return[Math.cos(a)*r,t*.46,Math.sin(a)*r,rr(.05,.085)]},g);const h=add(new T.ConeGeometry(.15,.46,24,6,true),mRed,0,.63,0,g),q=h.geometry.attributes.position;for(let i=0;i<q.count;i++){const v=(q.getY(i)+.23)/.46;q.setX(i,q.getX(i)+v*v*.1)}h.geometry.computeVertexNormals();add(new T.SphereGeometry(.045,16,12),M('#f3d9c2'),0,.4,.15,g);for(const d of[-1,1])add(new T.SphereGeometry(.04,12,10),mRed,d*.19,.26,.1,g)};
gnome(-1.28,0,-.62,1.15);gnome(-1.0,0,-1.1,1.0);
{const wire=[],n=7,bm=M('#fff3cf',{emissive:'#ffdb8a',emissiveIntensity:1}),sq=[[-1.4,1.4],[-1.4,-1.36],[1.4,-1.36],[1.4,1.4]];for(let s=0;s<3;s++){const[a,b]=[sq[s],sq[s+1]];for(let i=0;i<=n*4;i++){const t=i/(n*4);wire.push(new T.Vector3(a[0]+(b[0]-a[0])*t,2.02-.07*Math.abs(Math.sin(t*Math.PI*n)),a[1]+(b[1]-a[1])*t))}for(let i=0;i<n;i++){const t=(i+.5)/n,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;add(new T.CylinderGeometry(.012,.012,.03,8),mB,x,1.935,z,S,0);const o=add(new T.SphereGeometry(.022,12,10),bm,x,1.9,z,S,0);o.scale.y=1.45}}add(new T.TubeGeometry(new T.CatmullRomCurve3(wire),260,.004,5),mB,0,0,0,S,0)}

/* the bracelet you build */
const BR=grp(-.33,1.2,-.1);BR.rotation.x=-.5;BR.scale.setScalar(.0001);const bi=new T.Group();BR.add(bi);
const pick={chain:'Paperclip',tone:'Gold',extra:'Stone'};let gap=.62,welded=false,parts={},charm;
const rad=.135,geo={Paperclip:[lg(.0135,.0052,.0017,.62,34,8),.0232],Curb:[lg(.0085,.0058,.0022,.9,24,8),.0108],Beaded:[lg(.0058,.0042,.0013,.9,20,7),.0093]},bead=new T.SphereGeometry(.0062,16,12),jump=lg(.0075,.0065,.0016,1,24,8);
const stoneM=new T.MeshPhysicalMaterial({color:'#f4fbff',roughness:.02,metalness:.1,envMapIntensity:2.4,clearcoat:1,flatShading:true});
const build=()=>{while(bi.children.length)bi.remove(bi.children[0]);const m=pick.tone=='Gold'?mGold:mSil,[g,p]=geo[pick.chain];let n=Math.round((6.283*rad-.012)/p);n-=n%2;const im=new T.InstancedMesh(g,m,n);im.frustumCulled=false;bi.add(im);let bd=null;if(pick.chain=='Beaded'){bd=new T.InstancedMesh(bead,m,n/5|0);bd.frustumCulled=false;bi.add(bd)}
const j=add(jump,mGold.clone(),0,rad,0,bi,0);j.material=m;charm=new T.Group();charm.position.y=-rad;bi.add(charm);
if(pick.extra=='Stone'){const o=add(new T.OctahedronGeometry(.0155,0),stoneM,0,0,.002,charm,0);o.scale.set(1,1,.6);const f=add(new T.TorusGeometry(.0185,.0022,6,4),m,0,0,0,charm,0);}
if(pick.extra=='Lemon charm'){const c=grp(0,-.028,0,0,charm);const d=add(new T.CylinderGeometry(.0215,.0215,.004,40),m,0,0,0,c,0);d.rotation.x=Math.PI/2;for(const s of[1,-1]){const f=add(new T.CircleGeometry(.0195,40),M('#fff',{map:LT,roughness:.35}),0,0,s*.0022,c,0);if(s<0)f.rotation.y=Math.PI}const q=add(jump,m,0,.023,0,c,0);q.rotation.y=1.2}
parts={im,bd,j,n};lay()};
const LT=tex(256,256,(g)=>slice(g,128,128,127));
const lay=()=>{const{im,bd,j,n}=parts;const go=.052+gap*.5;for(let i=0;i<n;i++){const a=go+(6.283-2*go)*(i/(n-1)),dr=0;O.position.set(Math.sin(a)*rad,Math.cos(a)*rad,dr);O.scale.setScalar(1);O.rotation.set(pick.chain=='Curb'?.75:i%2?1.25:-.3,0,0);const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-a);O.quaternion.premultiply(q);O.updateMatrix();im.setMatrixAt(i,O.matrix);if(bd&&i%5==2&&(i/5|0)<bd.count){O.updateMatrix();bd.setMatrixAt(i/5|0,O.matrix)}}im.instanceMatrix.needsUpdate=true;if(bd)bd.instanceMatrix.needsUpdate=true;j.visible=gap<.4;j.position.y=rad+gap*.05};
build();
/* sparks */
const SN=70,sg=new T.BufferGeometry(),sp=new Float32Array(SN*3).fill(-9),sv=[];sg.setAttribute('position',new T.BufferAttribute(sp,3));
const sparks=new T.Points(sg,new T.PointsMaterial({size:.012,color:'#fff2b8',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sparks.frustumCulled=false;sparks.visible=false;BR.add(sparks);const fl=new T.PointLight(0xdfeaff,0,1.6,2);fl.position.set(0,rad,.06);BR.add(fl);
const glow=add(new T.PlaneGeometry(.2,.2),new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0,map:tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.2,'#fff3c4');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128)})}),0,rad,.02,BR,0);
let weldT=-1;

/* stops */
const st=[
{t:[.06,1.43,1.5],d:[.13,.06,1],w:3.55,h:3.0},
{n:'The booth',p:'Nikolette sets up this white canopy at markets and pop-ups. Tap a spot to look closer, or press Next.',t:[0,1.25,.9],d:[.05,.05,1],w:3.15,h:2.1},
{n:'Chain rack',p:'Every chain hangs out in the open. Hold a few against your wrist or ankle, then mix them into a stack.',t:[1.0,1.42,.12],d:[-.3,.05,1],w:.86,h:1.15},
{n:'Welding station',t:[-.33,1.19,-.1],d:[.08,.68,1],w:.44,h:.42},
{n:'Jewelry table',p:'Pieces on cards with a lemon tag sit to the left of the counter. Easy to pick up as a gift while you wait.',t:[-1.08,.86,.35],d:[.66,.5,1],w:.98,h:.62},
{n:'Book Nikolette',p:'One-on-one appointments, birthday parties, girls\' nights and fundraisers. Call or text 321\u2011231\u20112730.',t:[0,1.42,-1.4],d:[.03,-.04,1],w:2.0,h:1.2}];
const N=st.length-1;let at=0,A=null,yaw=0,pit=0,ty=0,tp=0;const cs={t:new T.Vector3(),p:new T.Vector3(),ox:0,oy:0};
const dots=$('dots');dots.innerHTML=st.slice(1).map((s,i)=>`<button aria-label="${s.n}" data-i="${i+1}"><i></i></button>`).join('');
const hots=[[2,'Chains',[1.0,1.62,.2]],[3,'Weld a bracelet',[-.3,1.08,-.1]],[4,'Jewelry',[-1.1,.62,.5]]].map(([i,n,p])=>{const b=document.createElement('button');b.className='hot';b.textContent=n;b.onclick=()=>go(i);stage.append(b);return{b,p:new T.Vector3(...p)}});
const size=()=>{const W=stage.clientWidth,H=stage.clientHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,W<820?2:1.75));R.setSize(W,H,false);C.aspect=W/H;return[W,H]};
const goal=i=>{const W=stage.clientWidth,H=stage.clientHeight,s=st[i],r=stage.getBoundingClientRect(),m=W<=820,b={l:16,r:16,t:72,b:20};const q=e=>$(e).getBoundingClientRect();
if(i==0){if(m){b.t=q('ht').bottom-r.top+4;b.b=r.bottom-q('ha').top+6}else{b.l=q('ht').right-r.left+10}}else if(m){b.b=r.bottom-q('card').top+10;b.t=i==1?76:62}else b.l=q('card').right-r.left+24;
const k=2*Math.tan(C.fov*Math.PI/360),d=Math.max(s.h/(k*Math.max(130,H-b.t-b.b)/H),s.w/(k*C.aspect*(W-b.l-b.r)/W));const t=new T.Vector3(...s.t);return{t,p:t.clone().addScaledVector(new T.Vector3(...s.d).normalize(),d),ox:(b.r-b.l)/2,oy:(b.b-b.t)/2}};
const snap=()=>{const g=goal(at);cs.t.copy(g.t);cs.p.copy(g.p);cs.ox=g.ox;cs.oy=g.oy;A=null};
const opts=(k,l,a)=>`<fieldset><legend>${l}</legend>${a.map(v=>`<label><input type="radio" name="${k}" value="${v}" ${pick[k]==v?'checked':''}><span>${v}</span></label>`).join('')}</fieldset>`;
const card=()=>{const s=st[at];$('ct').textContent=s.n;$('cp').textContent=s.p||'';$('cp').hidden=!s.p;const x=$('ex');x.innerHTML='';
if(at==3){x.innerHTML=opts('chain','Chain',['Paperclip','Curb','Beaded'])+opts('tone','Tone',['Gold','Silver'])+opts('extra','Add',['None','Stone','Lemon charm'])+`<div id="acts"><button class="btn w" id="wb">${welded?'Open it again':'Weld it closed'}</button><a class="btn o" id="sb" href="#book">Ask for this one</a></div>`;
x.onchange=e=>{pick[e.target.name]=e.target.value;build();kick()};$('wb').onclick=weld;$('sb').onclick=()=>{$('f-note').value=`I built a ${pick.tone.toLowerCase()} tone ${pick.chain.toLowerCase()} bracelet${pick.extra=='None'?'':' with a '+pick.extra.toLowerCase()} on your site and would like something like it.`}}
if(at==N)x.innerHTML='<div id="acts"><a class="btn o" href="#jewelry">See the jewelry</a></div>';
$('next').textContent=at==N?'Book':'Next';$('back').textContent=at==1?'Exit':'Back';dots.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.i==at))};
const go=i=>{at=i;stage.dataset.at=i;stage.classList.toggle('go',i>0);if(i)card();const g=goal(i);ty=tp=0;if(calm){snap();yaw=pit=0;setOpen(i?1:.1);BR.scale.setScalar(i==3?1:.0001)}else A={s:performance.now(),ms:open<.9&&i?2300:1500,f:{t:cs.t.clone(),p:cs.p.clone(),ox:cs.ox,oy:cs.oy},g,o:[open,i?1:.1]};hots.forEach(h=>h.b.classList.remove('on'));kick()};
const weld=()=>{if(welded){welded=false;gap=.62;lay();$('wb').textContent='Weld it closed';return kick()}if(weldT>=0)return;welded=true;$('wb').textContent='Open it again';if(calm){gap=0;lay();return kick()}weldT=0;kick()};
$('enter').onclick=()=>go(1);$('next').onclick=()=>{at==N?$('book').scrollIntoView():go(at+1)};$('back').onclick=()=>go(at-1);dots.onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
$('season').onclick=e=>{hol.visible=!hol.visible;e.target.textContent=hol.visible?'Show everyday setup':'Show holiday setup';R.shadowMap.needsUpdate=true;kick()};
let dr=null;cv.onpointerdown=e=>{dr=[e.clientX,e.clientY,ty,tp];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!dr)return;ty=Math.max(-.6,Math.min(.6,dr[2]-(e.clientX-dr[0])*.004));tp=Math.max(-.06,Math.min(.35,dr[3]+(e.clientY-dr[1])*.003));kick()};cv.onpointerup=cv.onpointercancel=()=>dr=null;
stage.addEventListener('keydown',e=>{if(at&&!/INPUT/.test(e.target.tagName)){if(e.key=='ArrowRight'&&at<N)go(at+1);if(e.key=='ArrowLeft'&&at>1)go(at-1)}});

const ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,v3=new T.Vector3(),sph=new T.Spherical();
let last=0;
const frame1=now=>{const dt=Math.min(.05,(now-last)/1000||.016);last=now;
if(A){const x=Math.min(1,(now-A.s)/A.ms),e=ez(x);cs.t.lerpVectors(A.f.t,A.g.t,e);cs.p.lerpVectors(A.f.p,A.g.p,e);cs.ox=A.f.ox+(A.g.ox-A.f.ox)*e;cs.oy=A.f.oy+(A.g.oy-A.f.oy)*e;setOpen(A.o[0]+(A.o[1]-A.o[0])*ez(Math.min(1,x*1.5)));const b=BR.scale.x,w=at==3?1:.0001;BR.scale.setScalar(Math.max(.0001,b+(w-b)*Math.min(1,e*e)));if(x==1){A=null;BR.scale.setScalar(w)}}
yaw+=(ty-yaw)*Math.min(1,dt*8);pit+=(tp-pit)*Math.min(1,dt*8);const sway=calm?0:Math.sin(now/2600)*(at?.012:.05);
v3.copy(cs.p).sub(cs.t);sph.setFromVector3(v3);sph.theta+=yaw+sway;sph.phi=Math.max(.5,Math.min(1.68,sph.phi-pit));v3.setFromSpherical(sph);C.position.copy(cs.t).add(v3);C.lookAt(cs.t);
const W=stage.clientWidth,H=stage.clientHeight;C.setViewOffset(W,H,cs.ox,cs.oy,W,H);
lemon.rotation.z=calm?0:now/16000;bi.rotation.y=calm?.3:Math.sin(now/1700)*.5+.1;
if(weldT>=0){weldT+=dt;if(weldT<.7){gap=.62*(1-ez(weldT/.7));lay()}else{const k=weldT-.7;if(!sparks.visible){gap=0;lay();sparks.visible=true;for(let i=0;i<SN;i++){sp.set([0,rad,0],i*3);const a=rr(0,6.28),s=rr(.1,.55);sv[i]=[Math.cos(a)*s,Math.sin(a)*s+.15,rr(-.2,.4)]}}
for(let i=0;i<SN;i++){sv[i][1]-=1.3*dt;for(let c=0;c<3;c++)sp[i*3+c]+=sv[i][c]*dt}sg.attributes.position.needsUpdate=true;sparks.material.opacity=Math.max(0,1-k/.9);const f=Math.max(0,1-k/.45);fl.intensity=f*5;glow.material.opacity=f;glow.scale.setScalar(1+k*2);$('flash').style.opacity=k<.09?.55:0;if(k>.95){weldT=-1;sparks.visible=false;fl.intensity=0;glow.material.opacity=0;$('flash').style.opacity=0}}}
R.render(S,C);
const sh=at==1&&!A;for(const h of hots){h.b.classList.toggle('on',sh);if(sh){const p=v3.copy(h.p).project(C),w=h.b.offsetWidth;h.b.style.transform=`translate(${Math.max(8,Math.min(W-w-8,(p.x+1)/2*W-w/2))}px,${(1-p.y)/2*H-22}px)`}}};
let on=false,vis=true;
const loop=n=>{if(!on)return;frame1(n);if(calm&&!A&&weldT<0&&Math.abs(ty-yaw)+Math.abs(tp-pit)<.002){on=false;return}requestAnimationFrame(loop)};
const kick=()=>{if(!on&&vis&&!document.hidden&&!window.HOLD){on=true;last=performance.now();requestAnimationFrame(loop)}};
const io3=new IntersectionObserver(([e])=>{vis=e.isIntersecting;vis?kick():on=false});io3.observe(stage);document.addEventListener('visibilitychange',()=>document.hidden?on=false:kick());
const ro3=new ResizeObserver(()=>{size();snap();setOpen(at?1:.1);kick()});ro3.observe(stage);
size();snap();setOpen(.1);frame1(0);cv.classList.add('on');kick();
window.BOOTH={go,frame1,weld,pick,build};
})();
