/* Tablero del inicio de sesión: una rejilla de paletas que giran, como las de los aeropuertos, y muestra lo que hace cada rol.
   Los datos son un dibujo fijo: no lee S. El correo solo se usa para el saludo en pantalla; la contraseña no se lee. */
const TITULO={est:'Mira tus notas y cuánto te falta para aprobar',prof:'Pon y publica las notas de tu grupo'};
const TC={A:'#34d399',B:'#60a5fa',C:'#fbbf24',D:'#fb923c',F:'#fb7185',v:'#c084fc',s:'#38bdf8',w:'#f0fdf4'};
const letraDe=n=>n>90?'A':n>80?'B':n>70?'C':n>60?'D':'F';
/* Lista con una fila sí y otra no, centrada. El encabezado solo sale si hay alto. fila(x,f,i) dibuja cada una */
const lista=(P,N,M,cab,xs,fila)=>{const c=M>=11?1:0,n=Math.min(xs.length,Math.floor((M+1)/2)-c),a=Math.floor((M-(n+c)*2+1)/2);if(c)P(a,1,cab,TC.A);xs.slice(0,n).forEach((x,i)=>fila(x,a+(i+c)*2,i))};
const GRUPO=[['ANA GÓMEZ',92],['JOSÉ PÉREZ',84],['MARÍA CASTILLO',91],['DIEGO VARGAS',78],['LUCÍA MORENO',88],['IVÁN TORRES',66],['PAOLA NÚÑEZ',95]],nomT=(n,N)=>N>20?n:n.replace(/ (.).*/,' $1.');
/* Escenas por rol. n: pasos; ms: tiempo entre pasos; min: alto mínimo; f(P,N,M,p) escribe con P(fila,columna,texto,color,paleta) */
const ESCENA={est:[
 {n:0,min:9,f(P,N,M){const o=document.createElement('canvas'),g=o.getContext('2d',{willReadFrequently:true});o.width=N*8;o.height=M*8;let t=M*8*1.34;const fu=()=>g.font=`700 ${t}px Lexend,sans-serif`;fu();const an=g.measureText('A').width;if(an>N*7.4){t*=N*7.4/an;fu()}g.textAlign='center';g.fillText('A',N*4,M*4+t*.35);const d=g.getImageData(0,0,o.width,o.height).data;
  for(let f=0;f<M;f++)for(let k=0;k<N;k++){let s=0;for(let a=1;a<8;a+=2)for(let b=1;b<8;b+=2)s+=d[((f*8+a)*o.width+k*8+b)*4+3]>120;if(s>7)P(f,k,'A',TC.A,1)}}},
 {n:5,ms:420,f(P,N,M,p){lista(P,N,M,'MIS NOTAS',[['DATOS',92],['COSTOS',84],['REDES',78],['INGLÉS',95],['FÍSICA',88]],([n,v],f,i)=>{P(f,1,n);if(i<p){P(f,N-6,String(v));P(f,N-2,letraDe(v),TC[letraDe(v)],1)}})}},
 {n:0,f(P,N,M){lista(P,N,M,'ESTA SEMANA',[['LUN','TALLER 2','B'],['MIÉ','PARCIAL','F'],['JUE','LABORATORIO','v'],['VIE','PROYECTO','C']],([d,t,c],f)=>{P(f,1,d,TC[c],1);P(f,5,t)})}}],
prof:[
 {n:7,ms:420,f(P,N,M,p){lista(P,N,M,'NOTAS DEL GRUPO',GRUPO,([n,v],f,i)=>{P(f,1,nomT(n,N));P(f,N-5,i<p?String(v):'--');if(i<p)P(f,N-2,letraDe(v),TC[letraDe(v)],1)})}},
 {n:6,ms:380,f(P,N,M,p){const c=N>20?6:5;lista(P,N,M,'ASISTENCIA',GRUPO,([n],f,i)=>{P(f,1,n.split(' ')[0]);for(let k=0;k<Math.min(p,c);k++){const x=(i*5+k*3)%13;P(f,N-1-c*(N>20?2:1)+k*(N>20?2:1),'\u00a0',x===7?TC.F:x===2?TC.C:TC.A,1)}})}}]};
const tablero=(cv,caja,rol)=>{const cx=cv.getContext('2d'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,CAE=78,NADA=['','',0],ABC='ABCDEFGHIJKLMNOPRSTUV0123456789';
 let W=0,H=0,c=20,d=1,N=22,M=9,nx=0,ny=0,ex=0,ey=0,ox=0,oy=0,ce=[],sp=new Map(),raf=0,reloj=0,esc=0,paso=0,vueltas=0,correo='',tapa=false,fin=false,px=-1e4,py=-1e4,ult=-1;
 const igual=(a,b)=>a[0]===b[0]&&a[1]===b[1]&&a[2]===b[2],escenas=()=>ESCENA[rol].filter(x=>M>=(x.min??0)),dentro=i=>{const f=Math.floor(i/nx)-ey,k=i%nx-ex;return f>=0&&f<M&&k>=0&&k<N};
 const medir=()=>{const r=cv.getBoundingClientRect(),b=caja.getBoundingClientRect();if(!r.width||!b.height)return;W=r.width;H=r.height;d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(H*d);N=innerWidth<1024?16:22;c=Math.floor(Math.min(b.width/N,40)*d)/d;M=Math.max(3,Math.floor(b.height/c+.05));
  const x0=b.left-r.left+(b.width-N*c)/2,y0=b.top-r.top+(b.height-M*c)/2;ex=Math.ceil(x0/c);ey=Math.ceil(y0/c);ox=x0-ex*c;oy=y0-ey*c;nx=Math.ceil((W-ox)/c);ny=Math.ceil((H-oy)/c);sp.clear();esc=Math.min(esc,escenas().length-1);ce=Array.from({length:nx*ny},()=>({a:NADA,b:NADA,de:NADA,vu:0,t:0}));arma(true)};
 /* Lo que debe mostrar el tablero ahora: la escena, el saludo y los puntos de la contraseña */
 const mapa=()=>{const m=Array(nx*ny).fill(NADA),P=(f,k,s,co=TC.w,fi=0)=>[...s].forEach((q,n)=>{if(q!==' '&&f>=0&&f<M&&k+n>=0&&k+n<N)m[(f+ey)*nx+k+n+ex]=[q,co,fi]});
  if(fin){for(let i=ey*nx;i<m.length;i++)m[i]=['\u00a0',TC.A,1];const alto=M>=11,f0=Math.floor(M/2),k0=(N-1)/2;if(alto)for(let f=-5;f<4;f++)for(let k=0;k<N;k++){const x=k-k0,y=f+1,D=(a,b,u,v)=>{const w=Math.max(0,Math.min(1,((x-a)*(u-a)+(y-b)*(v-b))/((u-a)**2+(v-b)**2)));return Math.hypot(x-a-w*(u-a),y-b-w*(v-b))};if(Math.min(D(-4.5,0,-1.5,3),D(-1.5,3,4.5,-3))<.95)P(f0+f,k,'\u00a0','#fff',1)}P(f0+(alto?5:0),Math.floor((N-8)/2),'ADELANTE','#fff',1);return m}
  const h=correo?M-2:M;escenas()[esc].f((f,...x)=>{if(f<h)P(f,...x)},N,h,paso);if(tapa)m.forEach((q,i)=>{if(q[0]&&q[0]!=='\u00a0')m[i]=['•',q[1],q[2]]});if(correo)P(M-1,1,'HOLA '+correo.slice(0,N-7),TC.C,1);return m};
 const arma=ya=>{const t=performance.now(),cxn=ex+N/2,cyn=ey+M/2;mapa().forEach((x,i)=>{const q=ce[i];if(igual(q.de,x))return;q.de=x;if(ya||quieto){q.a=q.b=x;q.vu=0;return}if(q.vu)return;const f=Math.floor(i/nx)-ey,k=i%nx-ex;q.vu=fin||tapa?1:x[0]?3:2;q.b=q.vu===1?x:azar();q.t=t+(fin?Math.hypot(i%nx-cxn,Math.floor(i/nx)-cyn)*26:Math.max(0,k*13+f*9)+Math.random()*50)});pide()};
 const azar=()=>[ABC[Math.random()*ABC.length|0],'#a7d8c6',0];
 const gira=(i,n,es=0)=>{const q=ce[i];if(quieto||fin||!q||q.vu||!dentro(i))return;q.vu=n;q.b=n>1?azar():q.de;q.t=performance.now()+es};
 /* Cada paleta se dibuja una vez y se reutiliza */
 const paleta=([ch,co,fi])=>{const k=ch+co+fi;let s=sp.get(k);if(s)return s;s=document.createElement('canvas');const n=s.width=s.height=Math.max(2,Math.round(c*d)),g=s.getContext('2d'),m=Math.max(1,n*.045),r=n*.13;g.beginPath();g.roundRect(m,m,n-2*m,n-2*m,r);g.save();g.clip();g.fillStyle=fi?co:'#0d4436';g.fillRect(0,0,n,n/2);g.fillStyle=fi?co:'#0a392d';g.fillRect(0,n/2,n,n/2);if(fi){g.fillStyle='rgba(4,36,28,.13)';g.fillRect(0,n/2,n,n/2)}
  if(ch&&ch!=='\u00a0'){g.fillStyle=fi?'#052e25':co;g.font=`${fi?700:600} ${n*.68}px Lexend,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.fillText(ch,n/2,n*(/[ÁÉÍÓÚÑ]/.test(ch)?.77:.745))}g.restore();g.fillStyle=fi?'rgba(5,46,37,.38)':'rgba(5,46,37,.75)';g.fillRect(m,Math.round(n/2),n-2*m,1);g.fillStyle='#052e25';g.fillRect(m,n*.43,n*.05,n*.14);g.fillRect(n-m-n*.05,n*.43,n*.05,n*.14);sp.set(k,s);return s};
 const pinta=t=>{cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);let vivo=false;const n=Math.max(2,Math.round(c*d)),m=n/2;
  for(let i=0;i<ce.length;i++){const q=ce[i],f=Math.floor(i/nx),x=ox+i%nx*c,y=oy+f*c;
   while(q.vu&&t-q.t>=CAE){q.a=q.b;q.vu--;q.t+=CAE;if(!q.vu&&!igual(q.a,q.de))q.vu=1;q.b=q.vu>1?azar():q.de}
   if(q.vu)vivo=true;cx.globalAlpha=f<ey?.5:1;const a=q.vu&&t>q.t?(t-q.t)/CAE:0,A=paleta(q.a);
   if(!a)cx.drawImage(A,x,y,c,c);else{const B=paleta(q.b),g=Math.cos(a*Math.PI),h=c/2*Math.abs(g);cx.drawImage(B,0,0,n,m,x,y,c,c/2);cx.drawImage(A,0,m,n,m,x,y+c/2,c,c/2);if(g>0)cx.drawImage(A,0,0,n,m,x,y+c/2-h,c,h);else cx.drawImage(B,0,m,n,m,x,y+c/2,c,h);cx.fillStyle=`rgba(3,26,20,${.34*(1-Math.abs(g))})`;cx.fillRect(x+1,g>0?y+c/2-h:y+c/2,c-2,h)}
   const luz=1-Math.hypot(x+c/2-px,y+c/2-py)/(c*4);if(luz>0&&!q.a[2]&&!fin){cx.globalAlpha=1;cx.fillStyle=`rgba(110,231,183,${luz*.2})`;cx.fillRect(x+1.5,y+1.5,c-3,c-3)}}
  cx.globalAlpha=1;return vivo};
 const pide=()=>{raf||=requestAnimationFrame(t=>{raf=0;if(cv.isConnected&&pinta(performance.now()))pide()})};
 /* Avanza la escena paso a paso y pasa a la siguiente. Espera mientras se escribe, y descansa tras tres vueltas */
 const sigue=()=>{clearTimeout(reloj);if(quieto||fin)return;const E=escenas(),x=E[esc];reloj=setTimeout(()=>{if(!cv.isConnected)return;if(correo||tapa||document.hidden)return sigue();if(paso<x.n)paso++;else{if(esc===E.length-1&&++vueltas>=3&&x===E[E.length-1]){esc=0;paso=E[0].n;arma();return}esc=(esc+1)%E.length;paso=0}arma();sigue()},paso<x.n?(paso?x.ms:900):x.n?3200:4200)};
 const inicia=()=>{esc=0;vueltas=0;paso=quieto?escenas()[0].n:0};
 const mueve=e=>{const r=cv.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;const k=Math.floor((px-ox)/c),f=Math.floor((py-oy)/c),i=f*nx+k;if(i!==ult){ult=i;gira(i,2);for(const j of[i-1,i+1,i-nx,i+nx])gira(j,1,60)}pide()};
 cv.parentElement.addEventListener('pointermove',mueve);cv.parentElement.addEventListener('pointerdown',mueve);cv.parentElement.addEventListener('pointerleave',()=>{px=py=-1e4;ult=-1;pide()});
 inicia();new ResizeObserver(()=>{if(cv.isConnected&&!fin)medir()}).observe(cv);
 /* Primero el tablero vacío y luego la escena, para que se vea armarse */
 medir();const abre=()=>{if(!cv.isConnected)return;sp.clear();ce.forEach(q=>{q.a=q.b=q.de=NADA;q.vu=0});arma();sigue()};document.fonts.load('700 20px Lexend').then(abre,abre);
 return{rol(k){if(fin)return;rol=k;inicia();arma();sigue()},
  correo(v){if(fin)return;const x=v.split('@')[0].toUpperCase().replace(/[^\p{L}]+/gu,' ').trim();if(x===correo)return;correo=x;if(x)paso=escenas()[esc].n;arma()},
  tapa(v){if(fin||v===tapa)return;tapa=v;if(v)paso=escenas()[esc].n;arma()},
  entra(fn){if(fin)return;if(quieto)return fn();clearTimeout(reloj);fin=true;px=-1e4;arma();setTimeout(fn,1150)}}};
let TB=null;
document.addEventListener('change',e=>{if(e.target.name==='rol'&&TITULO[e.target.value]&&TB){$('#lg-h').textContent=TITULO[e.target.value];TB.rol(e.target.value)}});
document.addEventListener('input',e=>{if(e.target.id==='lg-c')TB?.correo(e.target.value)});
for(const t of['focusin','focusout','click'])document.addEventListener(t,()=>setTimeout(()=>{const p=$('#lg-p');if(p)TB?.tapa(p.type==='password'&&!!document.activeElement?.closest('.clave'))}));
