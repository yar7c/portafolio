/* NextGrade: datos de ejemplo, reglas del negocio y piezas comunes. Cada rol vive en su propio archivo. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ICO={inicio:'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',tareas:'M4 4h16v16H4zM8 12l3 3 5-6',simular:'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',historial:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',horario:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',materia:'M5 4h14v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12',personas:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6',ajustes:'M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4M16 4v4M8 10v4M14 16v4',campana:'M6 9a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4',mas:'M12 5v14M5 12h14',x:'M6 6l12 12M18 6 6 18',menu:'M4 7h16M4 12h16M4 17h16',buscar:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4',der:'M9 6l6 6-6 6',izq:'M15 6l-6 6 6 6',candado:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',editar:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',archivo:'M7 3h7l5 5v13H7zM14 3v5h5',ok:'M5 12l5 5 9-10',alerta:'M12 4 2 20h20zM12 10v4M12 17v.5',actividad:'M3 12h4l3-8 4 16 3-8h4',sol:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',luna:'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500',ver:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',nover:'M4 4l16 16M10 5.200A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.700M6.500 6.700A17 17 0 0 0 2 12s4 7 10 7a10 10 0 0 0 5-1.400M10 10a3 3 0 0 0 4 4',flecha:'M5 12h14M13 6l6 6-6 6',arbol:'M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4M6 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4M18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4M12 8v3M6 16c0-4 3-5 6-5s6 1 6 5',curva:'M4 3v17h17M7 16c3 0 4-10 7-10 2 0 2 5 6 5',cilindro:'M12 3c4 0 7 1.200 7 3s-3 3-7 3-7-1.200-7-3 3-3 7-3M5 6v12c0 1.800 3 3 7 3s7-1.200 7-3V6M5 12c0 1.800 3 3 7 3s7-1.200 7-3',balanza:'M12 4v16M7 20h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z',terminal:'M4 5h16v14H4zM8 10l3 2.500L8 15M13 15h4',red:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4zM17 17h3v3h-3zM7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3',globo:'M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5',reloj:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2',pausa:'M9 6v12M15 6v12',sigue:'M8 5l11 7-11 7z',paleta:'M12 3a9 9 0 0 0 0 18c2 0 2-1.500 1.500-2.500C13 17 14 16 15.500 16H18a3 3 0 0 0 3-3c0-6-4-10-9-10M7.500 12v.1M10 7.500v.1M15 7.500v.1',plan:'M5 4h5v5H5zM14 15h5v5h-5zM5 15h5v5H5zM7.500 9v6M10 17.500h4M16.500 15v-3a3 3 0 0 0-3-3H10',fecha:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',copiar:'M9 9h11v11H9zM15 9V4H4v11h5',salir:'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',notas:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',asistencia:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21c0-4 3-6 7-6s7 2 7 6M16 10l2 2 4-4',avisos:'M4 10v4h3l9 5V5l-9 5zM7 14l1 6h3l-1-4.5M19 9.5a4 4 0 0 1 0 5'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[n]}"/></svg>`;
const LOGO='<span class="ln" aria-hidden="true"><svg viewBox="172 264 680 680"><path fill="currentColor" d="M770 845H660Q650 845 644 837L374 488L371 484V269Q376 271 381 278L650 626V285Q650 269 666 269H770Q786 269 786 285V829Q786 845 770 845Z"/><path fill="#fb8fa0" d="M374 379H238V297Q238 269 266 269H362Q374 269 374 281Z"/><path fill="#a3b1c4" d="M238 369H374V434H238Z"/><path fill="#f6d5a0" d="M238 674V714L276.5 844H335.5L374 714V674Z"/><path fill="#fbbf24" d="M238 424H374V714Q340 668 306 714Q272 668 238 714Z"/><path fill="currentColor" d="M337 839L314 917Q306 942 298 917L275 839Z"/></svg></span>';
/* Color e icono de cada materia. El color lo puede cambiar cada persona para sí misma (S.tono['persona|materia']) */
/* Tonos vivos de la paleta del proyecto: [matiz, nombre, luminosidad, croma] */
const TONOS=[[13,'Rosa',.712,.194],[56,'Naranja',.75,.183],[84,'Ámbar',.828,.189],[163,'Esmeralda',.765,.177],[233,'Cielo',.746,.16],[255,'Azul',.707,.165],[277,'Índigo',.673,.182],[306,'Morado',.714,.203]];
const MICO={m1:'arbol',m2:'curva',m3:'cilindro',m4:'balanza',m5:'terminal',m6:'red',m7:'globo'},MTONO={m1:306,m2:13,m3:255,m4:84,m5:163,m6:233,m7:56};
const tono=g=>S.tono?.[yo()+'|'+g.m]??MTONO[g.m]??TONOS[S.materias.findIndex(m=>m.id===g.m)%8][0],tn=h=>{const t=TONOS.reduce((a,b)=>Math.abs(b[0]-h)<Math.abs(a[0]-h)?b:a);return `--h:${t[0]};--l:${t[2]};--q:${t[3]}`},co=g=>tn(tono(g));
/* ico(grupo): cuadro con el icono de la materia en su color. chico: 32px */
const ico=(g,chico)=>`<span class="ico co ${chico?'s':''}" style="${co(g)}" aria-hidden="true">${ic(MICO[g.m]??'materia')}</span>`;
/* Fechas y números */
const HOY='2027-05-12',INICIO='2027-03-15',SEMANAS=17,ULTIMA_CLASE='2027-07-02';
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fmt=(s,o={day:'numeric',month:'short'})=>dt(s).toLocaleDateString('es',o),largo=s=>fmt(s,{weekday:'long',day:'numeric',month:'long'});
const faltan=s=>Math.round((dt(s)-dt(HOY))/864e5),rel=s=>{const d=faltan(s);return d===0?'Hoy':d===1?'Mañana':d===-1?'Ayer':d>1&&d<8?`En ${d} días`:fmt(s)};
const semana=s=>Math.floor((dt(s)-dt(INICIO))/6048e5);
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'],hora=h=>`${Math.floor(h)}:${h%1?'30':'00'}`,ranura=s=>`${DIAS[s[0]]} ${hora(s[1])} a ${hora(s[2])}`;
/* Números con punto decimal, como en Panamá. r1 y r2 redondean a uno o dos decimales sin arrastrar el error del punto flotante */
const r1=v=>Math.round(v*10+1e-7)/10,r2=v=>Math.round(v*100+1e-7)/100,r6=v=>Math.round(v*1e6)/1e6;
const f1=v=>r1(v).toLocaleString('es-PA',{maximumFractionDigits:1}),f2=v=>v==null?'Sin notas':v.toFixed(2),pl=(n,a,b)=>`${n} ${n===1?a:b}`;
/* Escala */
const ESCALA=[['A',91,3,'Sobresaliente'],['B',81,2,'Bueno'],['C',71,1,'Regular'],['D',61,0,'Deficiente'],['F',0,0,'Fracaso']];
/* La letra sale de la nota redondeada a entero: 90.5 es A */
const entero=v=>Math.round(r1(v));
const letra=v=>ESCALA.find(x=>entero(v)>=x[1])[0],puntos=v=>ESCALA.find(x=>x[0]===(typeof v==='string'?v:letra(v)))[2];
const chipL=l=>l?`<span class="L" style="--k:var(--${l});--kf:var(--${l}2)">${l}</span>`:'',LT=v=>v==null||typeof v==='string'?'':chipL(letra(v));
/* Marcas en lugar de número. NP (No presentó) cuenta como 0. EX (Exento) no cuenta: su peso sale del cálculo de ese estudiante. */
const MARCA={NP:'No presentó',EX:'Exento'},altura=v=>typeof v==='string'?0:v??0,leer=v=>MARCA[v]??(typeof v==='number'?f1(v):v);
/* Datos. Cada asignación vive en una categoría del plan; su peso (w) lo reparte repesar(). slots: [día 0-5, desde, hasta]
   max: puntos totales. rub: criterios [{n,p}] o null. fin: es el semestral. real: cuándo se aplicará si se adelanta. */
const T=(id,g,cat,n,t,d,mas)=>({id,g,cat,n,t,d,w:0,max:100,rub:null,fin:false,real:null,...mas});
const RUB_LAB=[{n:'Análisis',p:10},{n:'Código',p:20},{n:'Presentación',p:10}];
let S={v:2,seq:100,
 periodo:{id:'2027-1',n:'1er Semestre 2027',abierto:true,avisos:true,simulador:true},
 periodos:[['Verano 2027','4 ene','5 mar','Cerrado'],['1er Semestre 2027','15 mar','9 jul','Abierto'],['2do Semestre 2027','9 ago','3 dic','En preparación']],
 users:[['a1','Administración','administracion','adm','','Secretaría académica'],['p1','Carlos Ríos','carlos.rios','prof','8-451-220','Sistemas'],['p2','Marta Sánchez','marta.sanchez','prof','4-302-118','Matemática'],['p3','Luis Herrera','luis.herrera','prof','2-188-904','Administración'],
  ['s1','Ana Gómez','ana.gomez','est','8-990-101','Desarrollo de Software'],['s2','José Pérez','jose.perez','est','8-985-332','Desarrollo de Software'],['s3','María Castillo','maria.castillo','est','6-721-450','Desarrollo de Software'],['s4','Diego Vargas','diego.vargas','est','8-977-015','Redes Informáticas'],['s5','Lucía Moreno','lucia.moreno','est','3-744-628','Redes Informáticas'],['s6','Iván Torres','ivan.torres','est','9-756-209','Desarrollo de Software'],['s7','José Pérez','jose.perez14','est','4-801-377','Ingeniería Civil'],['s8','Paola Núñez','paola.nunez','est','8-993-540','Desarrollo de Software'],['s9','Kevin Batista','kevin.batista','est','7-712-086','Redes Informáticas']].map(([id,n,m,r,ced,car])=>({id,n,m:m+'@correo.edu',r,ced,car,on:true})),
 materias:[['m1','INF-201','Estructura de Datos','EDA',4,true],['m2','MAT-110','Cálculo I','CAL',5,true],['m3','INF-230','Bases de Datos I','BDD',4,false],['m4','ADM-150','Contabilidad','CON',3,false],['m5','INF-105','Herramientas de Desarrollo','HER',2,false],['m6','INF-240','Redes de Computadoras','RED',4,true],['m7','ING-101','Inglés Técnico','ING',2,false]].map(([id,code,n,ab,cr,fund])=>({id,code,n,ab,cr,fund})),
 grupos:[['g1','m1','1SF121','p1','Aula 204',30,[[0,8,9.5],[2,10,11.5]],['s1','s2','s3','s4']],['g2','m2','1SF122','p2','Aula 112',35,[[1,8,10],[3,8,10]],['s1','s2','s3']],['g3','m3','1SF131','p1','Laboratorio 3',4,[[2,13,14.5],[4,10,11.5]],['s1','s4','s5']],['g4','m4','1SF141','p3','Aula 301',30,[[0,10,11.5],[4,8,9.5]],['s1','s3','s5']],['g5','m5','1SF105','p1','Laboratorio 1',20,[[1,14,16]],['s2','s4','s6']],['g6','m6','1SF151','','Aula 204',30,[[3,13,15]],[]],['g7','m7','1SF107','p2','Aula 115',25,[[4,14,16]],['s2','s5']],['g8','m1','1SF123','p1','Aula 204',30,[[1,8,9.5],[3,10,11.5]],['s6','s7','s8'],'2027-05-10']]
  .map(([id,m,cod,prof,aula,cupo,slots,list,desde])=>({id,m,cod,prof,aula,cupo,tope:cupo+10,slots,list,cerrado:null,fin:'2027-07-09',modular:false,
   plan:{estado:'borrador',pub:null,cats:[],hist:[]},acum:null,ret:[],esp:{},baja:{},...(desde&&{desde,previo:[]})})),
 tasks:[
  T('t1','g1','g1a','Parcial 1','Pilas, colas y listas','2027-04-07',{max:50}),T('t2','g1','g1a','Parcial 2','Árboles y grafos','2027-05-19'),
  T('t3','g1','g1b','Laboratorio 1','Lista enlazada','2027-03-24'),T('t4','g1','g1b','Laboratorio 2','Árbol binario de búsqueda','2027-04-28',{max:40,rub:RUB_LAB.map(c=>({...c}))}),
  T('t5','g1','g1c','Proyecto final','Buscador de rutas','2027-06-30'),T('t22','g1','g1d','Semestral','Todo el curso','2027-07-05',{fin:true}),
  T('t6','g2','g2a','Parcial 1','Límites y continuidad','2027-04-08'),T('t7','g2','g2a','Parcial 2','Derivadas','2027-05-20'),
  T('t8','g2','g2b','Quiz 1','Funciones','2027-03-25'),T('t9','g2','g2b','Quiz 2','Regla de la cadena','2027-05-13'),
  T('t10','g2','g2c','Semestral','Todo el curso','2027-07-08',{fin:true}),
  T('t11','g3','g3a','Taller 1','Modelo entidad-relación','2027-03-31'),T('t12','g3','g3a','Taller 2','Normalización','2027-05-05'),
  T('t13','g3','g3b','Proyecto','Esquema de una biblioteca','2027-05-14'),T('t14','g3','g3c','Semestral','Todo el curso','2027-07-07',{fin:true}),
  T('t15','g4','g4a','Práctica 1','Libro diario','2027-04-12'),T('t16','g4','g4a','Práctica 2','Balance general','2027-05-17'),
  T('t17','g4','g4b','Semestral','Todo el curso','2027-07-05',{fin:true,real:'2027-07-01'}),
  T('t18','g5','g5a','Práctica de Git','Ramas y conflictos','2027-04-13'),T('t19','g5','g5b','Proyecto final','Repositorio publicado','2027-05-11',{fin:true}),
  T('t20','g7','g7a','Presentación','Exponer un artículo','2027-04-16'),T('t21','g7','g7b','Examen final','Lectura técnica','2027-05-04',{fin:true})],
 /* G: nota de 0 a 100 (o NP, EX) publicada y en borrador; f: cuándo se publicó. P: puntos, criterios y comentario de cada una */
 G:{},P:{},
 rubs:[{id:'u1',prof:'p1',n:'Laboratorio de programación',cr:RUB_LAB.map(c=>({...c}))},{id:'u2',prof:'p1',n:'Exposición de proyecto',cr:[{n:'Contenido',p:20},{n:'Demostración',p:20},{n:'Claridad',p:10}]}],
 /* Cambios de clases: canc['grupo|fecha']={motivo}; repo: reposiciones; aulaDia['grupo|fecha']=aula */
 canc:{'g3|2027-05-19':{motivo:'Asisto a una capacitación docente.'}},repo:[{id:'k1',g:'g3',f:'2027-05-24',ini:13,fin:14.5,aula:'Laboratorio 3',de:'2027-05-19'}],aulaDia:{},
 corr:[{id:'x1',t:'t1',s:'s2',de:70,a:72,motivo:'La pregunta 4 estaba mal sumada.',pruebas:['parcial1-jose-perez.jpg'],prof:'p1',f:'2027-04-15',estado:'aplicada'},{id:'x2',t:'t20',s:'s5',de:88,a:93,motivo:'Faltó sumar la ronda de preguntas de la exposición.',pruebas:['rubrica-lucia-moreno.pdf'],prof:'p2',f:'2027-05-06',estado:'aplicada'}],
 /* Calendario académico, viene de la universidad. h: último día si dura varios. tipo: ver TF */
 fechas:[['c1','feriado','Viernes Santo','2027-03-26'],['c2','feriado','Día del Trabajo','2027-05-01'],['c3','feriado','Jornada docente','2027-05-21'],['c4','limite','Último día para retirar materias','2027-06-11'],['c5','periodo','Exámenes finales','2027-07-05','2027-07-09'],['c6','limite','Cierre de notas','2027-07-16']].map(([id,tipo,n,d,h])=>({id,tipo,n,d,h:h??d})),
 /* Revisiones que pide el estudiante. nota: la que tenía al pedirla. estado: ver REV. c: corrección que salió de ella */
 revis:[{id:'r2',t:'t1',s:'s4',nota:55,motivo:'En la pregunta 3 el procedimiento está completo y solo fallé el último signo.',f:'2027-05-11',estado:'pendiente',resp:'',fr:null,c:null},{id:'r1',t:'t1',s:'s1',nota:84,motivo:'Creo que la pregunta 5 vale más puntos de los que me sumaron.',f:'2027-04-14',estado:'mantenida',resp:'La revisé de nuevo. Faltó explicar el caso de la lista vacía, por eso son 6 de 10 puntos.',fr:'2027-04-15',c:null}],
 asis:{},
 /* Avisos del profesor a su grupo, el más reciente primero. para: null es todo el grupo */
 comun:[{id:'n3',g:'g1',para:null,t:'Material para el Parcial 2',x:'Ya está en la carpeta del curso el material de árboles y grafos.\nRepasa los recorridos antes del miércoles 19.',f:'2027-05-10',prof:'p1',leido:[]},
  {id:'n2',g:'g3',para:null,t:'Entrega del proyecto',x:'El proyecto se entrega el viernes 14, antes de que termine la clase.\nSube un solo archivo por grupo.',f:'2027-05-07',prof:'p1',leido:['s4']},
  {id:'n1',g:'g1',para:null,t:'Horario de consultas',x:'Atiendo dudas los lunes, de 10:00 a 11:00, en el Aula 204.',f:'2027-05-03',prof:'p1',leido:['s1','s3']}],
 avisos:[['s1','Nota publicada: Taller 2 de Bases de Datos I','est-materia-g3'],['p1','Diego Vargas pide revisar su nota de Parcial 1','prof-materia-g1-correcciones'],['p1','Laboratorio 2 tiene notas sin publicar','prof-calificar-t4'],['p1','Herramientas de Desarrollo ya se puede cerrar','prof-materia-g5-cierre']].map(([to,x,go])=>({to,x,go,visto:false})),
 log:[['p2','creó Quiz 2 en Cálculo I','Ayer, 9:12'],['p1','guardó borradores en Estructura de Datos','10 may, 8:47'],['a1','abrió el grupo 1SF123 de Estructura de Datos','10 may, 7:50'],['p1','publicó Taller 2 en Bases de Datos I','7 may, 14:05'],['p2','corrigió una nota en Inglés Técnico: faltó sumar la ronda de preguntas','6 may, 17:20'],['p2','cerró Inglés Técnico, grupo 1SF107','5 may, 16:30'],['a1','abrió el grupo 1SF151 de Redes de Computadoras','4 may, 11:20']],
 /* De cada estudiante. estado y sim van por 'estudiante|tarea' */
 estado:{'s1|t2':'doing','s1|t9':'doing','s1|t13':'doing','s1|t4':'done'},sim:{},
 /* Apuntes privados: g es la materia (grupo) y k la tarea, o null. El más reciente primero */
 hojas:[['h3','g2',null,'Regla de la cadena','2027-05-11','Derivar la de afuera, evaluada en la de adentro, y multiplicar por la derivada de adentro.\nPracticar con raíces y potencias antes del quiz.'],['h1','g1','t2','Parcial 2','2027-05-10','Repasar recorridos inorden y borrado con dos hijos.'],['h2','g1',null,'Árboles AVL','2027-05-07','Factor de balance: altura izquierda menos altura derecha.\nSi queda en 2 o -2 hay que rotar: simple si los signos coinciden, doble si no.']].map(([id,g,k,t,f,x])=>({id,de:'s1',g,k,t,x,f})),
 /* Recordatorios: prefs[estudiante]={dias,tareas}; recordado['estudiante|tarea|fecha|días'] = ya avisado */
 prefs:{},recordado:{},
 tono:{},
 /* Pasos de una tarea: pasos['estudiante|tarea']=[{id,x,ok}]. Estudio: minutos por día; g es la materia o '' y k la tarea. reloj: sesión en marcha o null */
 pasos:{'s1|t13':[{id:'a',x:'Listar las entidades',ok:true},{id:'b',x:'Dibujar el modelo entidad-relación',ok:true},{id:'c',x:'Pasarlo a tablas',ok:false},{id:'d',x:'Escribir las consultas',ok:false}]},
 estudio:[['g3','t13','2027-05-11',50],['g2','t9','2027-05-11',25],['g1','t2','2027-05-10',50],['g2','t9','2027-05-10',25]].map(([g,k,f,min])=>({de:'s1',g,k,f,min})),reloj:null,
 propias:[['o1','g2','Repasar derivadas','Ejercicios 10 al 25','2027-05-12','doing'],['o2','g1','Formar grupo del proyecto','Escribirle a José y a María','2027-05-15','todo'],['o3','g4','Leer el capítulo 4','Balance general','2027-05-11','todo'],['o4','','Renovar carné de biblioteca','','2027-05-18','todo'],['o5','g3','Definir tablas del proyecto','Libro, autor, ejemplar y préstamo','2027-05-10','done']].map(([id,g,n,t,d,st])=>({id,g,n,t,d,st}))};
/* g.desde: desde cuándo rige el horario actual; g.previo: el horario de antes. Así un cambio no inventa clases pasadas. */
/* Asistencia: S.asis['g1|2027-05-10'] = { s1:{e:'P'}, s4:{e:'J',m:'motivo'} }. Se cuenta en horas: solo suman las ausencias sin justificar; las tardanzas solo se registran. */
const ASIS={P:'Presente',T:'Tardanza',A:'Ausente',J:'Justificada'},ASIS_K={P:'A',T:'C',A:'F',J:'B'};
/* Tipo de fecha: nombre y estado. El color es de estado (F rojo, C ámbar, B azul), no el de una materia */
const TF={feriado:['Sin clases','F'],limite:['Fecha límite','C'],periodo:['Período','B']},tf=k=>`--ct:var(--${k}2);--cs:var(--${k}2);--cb:var(--${k});--cg:var(--${k});--ck:var(--${k});--osc:var(--${k})`;
const fechasEn=f=>S.fechas.filter(c=>c.d<=f&&f<=c.h),sinClases=f=>fechasEn(f).find(c=>c.tipo==='feriado');
const masDias=(f,n)=>{const d=dt(f);d.setDate(d.getDate()+n);return iso(d)};
/* Día hábil: de lunes a viernes y sin feriado. masHabiles cuenta hacia delante o, con n negativo, hacia atrás */
const habil=f=>(dt(f).getDay()+6)%7<5&&!sinClases(f);
const masHabiles=(f,n)=>{const d=dt(f),paso=Math.sign(n);for(let k=0;k<Math.abs(n);){d.setDate(d.getDate()+paso);if(habil(iso(d)))k++}return iso(d)};
/* Fechas del sistema. g.fin es la fecha oficial del semestral; en un curso modular también marca la última clase */
const ultima=g=>g.modular?g.fin:ULTIMA_CLASE,cierreDe=g=>masDias(g.fin,g.modular?3:7),limiteRetiro=g=>masHabiles(ultima(g),-15),plazoRev=f=>masHabiles(f,5);
/* Horas de clase de un grupo en una fecha, con el horario que regía ese día, sin las canceladas y con las reposiciones */
const horarioEn=(g,f)=>(f<(g.desde??INICIO)?g.previo??[]:g.slots).filter(x=>x[0]===(dt(f).getDay()+6)%7);
const turnos=(g,f)=>{const base=S.canc[g.id+'|'+f]||f>ultima(g)||f<INICIO?[]:horarioEn(g,f);
 const rep=S.repo.filter(r=>r.g===g.id&&r.f===f).map(r=>Object.assign([(dt(f).getDay()+6)%7,r.ini,r.fin],{repo:r}));
 return[...base,...rep].sort((a,b)=>a[1]-b[1])};
const aulaDe=(g,f,x)=>x?.repo?.aula??S.aulaDia[g.id+'|'+f]??g.aula;
const cuandoF=c=>c.d===c.h?largo(c.d):`${fmt(c.d,{day:'numeric',month:'long'})} al ${fmt(c.h,{day:'numeric',month:'long'})}`;
/* Días con clase entre dos fechas, sin feriados */
const diasCon=(g,desde,hasta)=>{const l=[];for(const d=dt(desde);iso(d)<=hasta;d.setDate(d.getDate()+1)){const f=iso(d);if(!sinClases(f)&&turnos(g,f).length)l.push(f)}return l};
const ultimaClase=g=>diasCon(g,INICIO,ultima(g)).at(-1)??ultima(g);
/* Fechas de clase desde el inicio hasta hoy, o hasta el cierre. Si cambia el horario, las listas ya guardadas se conservan. */
const clases=g=>{const l=new Set(Object.keys(S.asis).filter(k=>k.startsWith(g.id+'|')).map(k=>k.slice(g.id.length+1)));for(const f of diasCon(g,INICIO,g.cerrado??HOY))l.add(f);return[...l].sort()};
const duracion=l=>l.reduce((a,x)=>a+x[2]-x[1],0);
const horasClase=(g,f)=>duracion(turnos(g,f))||(g.slots[0]?g.slots[0][2]-g.slots[0][1]:0);
/* Horas de todo el curso, con las clases que faltan */
const horasTotal=g=>diasCon(g,INICIO,ultima(g)).reduce((a,f)=>a+duracion(turnos(g,f)),0);
/* p, t, a, j = veces en cada estado; h = horas de ausencia sin justificar; tot = horas del curso; aus = porcentaje */
const asistencia=(g,s)=>{const c={P:0,T:0,A:0,J:0};let h=0;for(const f of clases(g)){const e=S.asis[g.id+'|'+f]?.[s]?.e;if(!e)continue;c[e]++;if(e==='A')h+=horasClase(g,f)}
 const tot=horasTotal(g);return{p:c.P,t:c.T,a:c.A,j:c.J,total:c.P+c.T+c.A+c.J,h,tot,aus:tot?h/tot*100:0}};
/* Más del 15 % baja una letra; con un tercio se queda sin calificación. Desde el 10 % se avisa */
const LIMITE_AUS=15,nivelAus=v=>v>=100/3-1e-6?'tercio':v>LIMITE_AUS+1e-6?'pasa':v>=10-1e-6?'cerca':'';
const txtAus=a=>`${f1(a.h)} h de ausencia, ${f1(a.aus)} % (límite ${LIMITE_AUS} %)`;
const diaDe=f=>largo(f).replace(',',''),diaCorto=f=>fmt(f,{weekday:'short',day:'numeric',month:'short'});
const cuentaAsis=a=>[pl(a.p,'presente','presentes'),pl(a.t,'tardanza','tardanzas'),pl(a.a,'ausencia','ausencias'),pl(a.j,'justificada','justificadas')].join(', ');
/* Historial de la estudiante s1: [año, período, [código, materia, créditos, nota]] del más reciente al más antiguo */
const HIST=[['2026','2do Semestre',[['INF-180','Programación II',4,86],['FIS-110','Física I',5,74],['EST-210','Estadística',3,91],['ENG-120','Inglés II',2,88],['MAT-105','Matemática Discreta',4,79]]],['2026','1er Semestre',[['INF-120','Programación I',4,92],['MAT-102','Álgebra Lineal',4,73],['COM-101','Comunicación',3,85],['FIL-101','Lógica',3,90]]],['2025','2do Semestre',[['MAT-090','Precálculo',5,78],['INF-101','Introducción a la Informática',3,93],['HIS-101','Historia',2,68],['ETI-101','Ética',2,95]]],['2025','1er Semestre',[['MAT-080','Matemática Básica',5,71],['QUI-101','Química General',4,82],['ESP-101','Redacción',3,87]]]];
let U={est:{},prof:{},adm:{}}; /* estado de pantalla de cada rol */
/* Consultas */
const usr=i=>S.users.find(u=>u.id===i),grp=i=>S.grupos.find(g=>g.id===i),mat=g=>S.materias.find(m=>m.id===g.m),tarea=i=>S.tasks.find(t=>t.id===i);
const tareas=g=>S.tasks.filter(t=>t.g===g.id).sort((a,b)=>a.d<b.d?-1:1),peso=g=>r2(tareas(g).reduce((a,t)=>a+t.w,0)),minimo=g=>mat(g).fund?71:61;
const publicado=g=>g.plan.estado==='publicado',catDe=t=>grp(t.g)?.plan.cats.find(c=>c.id===t.cat),esAsis=t=>catDe(t)?.tipo==='asis';
/* Lo que ve el estudiante: las asignaciones de un plan en borrador todavía no existen para él */
const visibles=g=>publicado(g)?tareas(g):[];
const mio=t=>CUENTA.est+'|'+t; /* clave de lo que es de cada estudiante */
const pub=(t,s)=>S.G[t+'|'+s]?.pub??null,borrador=(t,s)=>S.G[t+'|'+s]?.dr??null,borradores=g=>tareas(g).reduce((a,t)=>a+g.list.filter(s=>borrador(t.id,s)!=null).length,0);
/* Detalle de una nota (puntos, criterios y comentario). El estudiante solo lee la versión publicada */
const detalle=(t,s,v='pub')=>S.P[t+'|'+s]?.[v]??null;
/* El peso de cada categoría se parte en partes iguales entre sus asignaciones; la última absorbe el redondeo */
const pesosDe=(cats,l)=>{const w={};for(const c of cats){const x=l.filter(t=>t.cat===c.id),b=Math.floor(c.w*100/x.length+1e-7)/100;x.forEach((t,i)=>w[t.id]=i<x.length-1?b:r2(c.w-b*(x.length-1)))}return w};
const repesar=g=>{const l=tareas(g),w=pesosDe(g.plan.cats,l);for(const t of l)t.w=w[t.id]??0};
/* Lo que impide publicar o guardar un plan, dicho con palabras */
const fallasPlan=(cats,l)=>{const e=[],suma=x=>r2(x.reduce((a,c)=>a+c.w,0)),tot=suma(cats),fin=cats.filter(c=>c.tipo==='final'),par=cats.filter(c=>c.tipo==='parcial'),np=l.filter(t=>par.some(c=>c.id===t.cat)).length;
 if(tot!==100)e.push(tot<100?`Las categorías suman ${f1(tot)} %: faltan ${f1(100-tot)} %.`:`Las categorías suman ${f1(tot)} %: sobran ${f1(tot-100)} %.`);
 if(cats.some(c=>!(c.w>0)))e.push('Cada categoría necesita un peso mayor que 0.');
 if(!fin.length)e.push('Falta la categoría del semestral.');
 else if(fin.length>1)e.push('Solo puede haber una categoría de semestral.');
 else if(fin[0].w<34)e.push(`El semestral vale ${f1(fin[0].w)} %: debe valer al menos 34 %.`);
 if(suma(par)>33)e.push(`Los parciales suman ${f1(suma(par))} %: pueden valer 33 % como máximo.`);
 if(np>4)e.push(`Hay ${np} parciales: el máximo es 4.`);
 return e};
/* Advertencias que no impiden publicar */
const notasPlan=(cats,l)=>[...(l.length<4?[`Hay ${pl(l.length,'actividad','actividades')}: conviene evaluar con 4 o más.`]:[]),...cats.filter(c=>!l.some(t=>t.cat===c.id)).map(c=>`La categoría ${c.n} no tiene asignaciones.`)];
/* Fechas oficiales y plan de cada grupo. Las categorías van como [letra, nombre, tipo, peso] */
{const plan=(id,fin,cats,mas)=>{const g=grp(id);Object.assign(g,{fin,...mas});if(cats)g.plan={estado:'publicado',pub:'2027-03-19',cats:cats.map(([c,n,tipo,w])=>({id:id+c,n,tipo,w})),hist:[]}};
 plan('g1','2027-07-05',[['a','Parciales','parcial',30],['b','Laboratorios','otro',20],['c','Proyecto','otro',15],['d','Semestral','final',35]]);
 plan('g2','2027-07-08',[['a','Parciales','parcial',30],['b','Quizzes','otro',30],['c','Semestral','final',40]],{acum:'2027-05-07'});
 plan('g3','2027-07-07',[['a','Talleres','otro',30],['b','Proyecto','otro',30],['c','Semestral','final',40]],{acum:'2027-05-07',tope:6});
 plan('g4','2027-07-05',[['a','Prácticas','otro',60],['b','Semestral','final',40]]);
 plan('g5','2027-05-11',[['a','Práctica','otro',40],['b','Proyecto final','final',60]],{modular:true,acum:'2027-04-30'});
 plan('g6','2027-07-09');
 plan('g7','2027-05-04',[['a','Presentación','otro',60],['b','Examen final','final',40]],{modular:true,acum:'2027-04-23'});
 plan('g8','2027-07-06');
 for(const g of S.grupos)repesar(g)}
/* Notas de ejemplo. Los puntos salen del total de cada asignación */
{const pon=(t,s,v,k,mas)=>{const id=t+'|'+s;(S.G[id]??={pub:null,dr:null})[k]=v;(S.P[id]??={})[k]={pts:typeof v==='number'?r1(v*tarea(t).max/100):null,cr:null,c:'',...mas}};
 const publicadas=(t,f,notas)=>{for(const s in notas){pon(t,s,notas[s],'pub');S.G[t+'|'+s].f=f}};
 publicadas('t1','2027-04-12',{s1:84,s2:72,s3:91,s4:55});S.G['t1|s4'].f='2027-05-07';
 publicadas('t3','2027-03-29',{s1:90,s2:78,s3:88,s4:'NP'});
 publicadas('t6','2027-04-12',{s1:68,s2:81,s3:59});publicadas('t8','2027-03-29',{s1:75,s2:86,s3:64});
 publicadas('t11','2027-04-05',{s1:88,s4:'EX',s5:95});publicadas('t12','2027-05-07',{s1:92,s4:75,s5:89});
 publicadas('t15','2027-04-15',{s1:95,s3:82,s5:88});
 publicadas('t18','2027-04-15',{s2:90,s4:77,s6:84});publicadas('t19','2027-05-11',{s2:85,s4:73,s6:92});
 publicadas('t20','2027-04-19',{s2:80,s5:93});publicadas('t21','2027-05-04',{s2:76,s5:90});
 S.P['t1|s1'].pub.c='Buen manejo de pilas y colas. En la pregunta 5 faltó el caso de la lista vacía.';
 S.P['t12|s1'].pub.c='Muy buena normalización. Revisa la tercera forma normal en la tabla de préstamos.';
 pon('t4','s1',92.5,'dr',{pts:37,cr:[9,19,9],c:'Buen manejo del borrado. Revisa el caso del nodo con un solo hijo.'});
 pon('t4','s2',80,'dr',{pts:32,cr:[8,17,7],c:'Faltan comentarios en el código.'});
 grp('g7').cerrado='2027-05-05'}
/* Listas de las clases ya pasadas. La del lunes 10 de mayo en Estructura de Datos queda pendiente. */
{for(const g of S.grupos.filter(g=>g.list.length))for(const f of clases(g).filter(f=>f<HOY&&!(g.id==='g1'&&f==='2027-05-10')))S.asis[g.id+'|'+f]=Object.fromEntries(g.list.map(s=>[s,{e:'P'}]));
for(const[f,s,e,m]of[['03-24','s4','A'],['03-31','s4','J','Incapacidad médica'],['04-12','s4','A'],['04-28','s4','A'],['05-05','s4','A'],['03-29','s2','T'],['04-19','s2','T'],['04-19','s1','A'],['05-03','s1','J','Cita médica']])S.asis['g1|2027-'+f][s]=m?{e,m}:{e}}
for(const[f,s,e]of[['03-30','s4','A'],['04-20','s4','A'],['04-13','s6','T']])S.asis['g5|2027-'+f][s]={e};
/* Con dos decimales en los pesos, los totales se redondean para que 100 siga siendo 100 */
const calc=(g,s,val=t=>pub(t.id,s),vale=t=>t.w)=>{let e=0,d=0,ex=0;for(const t of tareas(g)){const v=val(t),w=vale(t);if(v==='EX')ex+=w;else if(v!=null){e+=w*altura(v)/100;d+=w}}return{e:r6(e),d:r2(d),ex:r2(ex),prom:d?r6(e/d*100):null,resta:r2(100-d-ex)}};
const indice=l=>{let p=0,q=0;for(const[cr,v]of l)if(v!=null){p+=cr*puntos(v);q+=cr}return q?p/q:null};
const riesgo=(g,s)=>{const p=calc(g,s).prom;return p!=null&&entero(p)<minimo(g)};
/* Avisos del grupo que puede ver un estudiante: los de todos y los dirigidos a él o ella */
const comunes=(g,s)=>S.comun.filter(c=>c.g===g.id&&(!c.para||c.para===s));
const iniciales=n=>n.split(' ').map(w=>w[0]).slice(0,2).join('');
/* Horarios */
const choca=(a,b)=>a.some(x=>b.some(y=>x[0]===y[0]&&x[1]<y[2]&&y[1]<x[2]));
const choques=g=>S.grupos.filter(o=>o.id!==g.id&&!o.cerrado&&choca(o.slots,g.slots)).flatMap(o=>[...(g.prof&&o.prof===g.prof?[`${usr(g.prof).n} ya da ${mat(o).n}, grupo ${o.cod}, a esa hora`]:[]),...(o.aula===g.aula?[`${g.aula} la ocupa ${mat(o).n}, grupo ${o.cod}, a esa hora`]:[])]);
const choqueAlumno=(g,s)=>S.grupos.find(o=>o.id!==g.id&&!o.cerrado&&o.list.includes(s)&&choca(o.slots,g.slots));
/* Reglas: todo cambio importante pasa por aquí y queda registrado */
const hist=()=>yo()==='s1'?HIST:[];
const yo=()=>CUENTA[R],anota=x=>S.log.unshift([yo(),x,'Ahora']),avisar=(to,x,go,mas)=>S.periodo.avisos&&to&&S.avisos.unshift({to,x,go,visto:false,...mas});
/* Publica solo las notas en borrador de una asignación */
const publicar=(g,t)=>{let n=0;for(const s of g.list){const id=t.id+'|'+s,q=S.G[id];if(q?.dr==null)continue;q.pub=q.dr;q.dr=null;q.f=HOY;const p=S.P[id]??={};p.pub=p.dr??{pts:null,cr:null,c:''};delete p.dr;n++;
  avisar(s,q.pub==='EX'?`Exención en ${t.n} de ${mat(g).n}: no cuenta en tu promedio`:q.pub==='NP'?`No presentaste ${t.n} de ${mat(g).n}: cuenta como 0`:`Nota publicada: ${t.n} de ${mat(g).n}`,'est-materia-'+g.id)}
 anota(`publicó ${pl(n,'nota','notas')} de ${t.n} en ${mat(g).n}`);return n};
/* Corregir: se aplica al momento, con su motivo. Con la materia cerrada solo hasta el cierre de notas */
const puedeCorregir=g=>!g.cerrado||HOY<=cierreDe(g);
const corregir=({t,s,a,det,motivo,pruebas=[],grupo=false})=>{const k=tarea(t),g=grp(k.g),id=t+'|'+s,c={id:'x'+ ++S.seq,t,s,de:pub(t,s),a,motivo,pruebas,prof:yo(),f:HOY,estado:'aplicada',grupo};
 S.corr.unshift(c);S.G[id].pub=a;const p=S.P[id]??={};p.pub={pts:null,cr:null,c:'',...p.pub,...det};
 /* Una corrección a todo el grupo no responde la revisión que alguien haya pedido */
 const r=!grupo&&S.revis.find(r=>r.t===t&&r.s===s&&r.estado==='pendiente');if(r)Object.assign(r,{c:c.id,fr:HOY,resp:motivo,estado:'corregida'});
 avisar(s,`Corrigieron tu nota: ${k.n} de ${mat(g).n}, antes ${leer(c.de)}, ahora ${leer(a)}`,'est-materia-'+g.id);anota(`corrigió ${k.n} de ${usr(s).n} en ${mat(g).n}: ${motivo}`);return c};
/* Revisión de una nota: la pide el estudiante una vez por nota, hasta cinco días hábiles después, y la responde el profesor */
const REV={pendiente:['En revisión','C'],mantenida:['Nota confirmada','mut'],corregida:['Nota corregida','A']};
const revisDe=(t,s)=>S.revis.find(r=>r.t===t&&r.s===s),revisPend=g=>S.revis.filter(r=>r.estado==='pendiente'&&tarea(r.t)?.g===g.id&&g.list.includes(r.s));
/* Devuelve el motivo si no se puede pedir, o vacío */
const impideRev=(t,s)=>{const v=pub(t,s),r=revisDe(t,s),f=S.G[t+'|'+s]?.f;return v==null?'Todavía no hay nota':v==='EX'?'Estás exento: no hay nota que revisar':r?.estado==='pendiente'?'Ya la pediste y está en revisión':r&&r.nota===v?'Ya se revisó esta nota':r?.estado==='corregida'?'Ya se revisó y se corrigió':f&&HOY>plazoRev(f)?`El plazo para pedir revisión venció el ${fmt(plazoRev(f),{day:'numeric',month:'long'})}`:!puedeCorregir(grp(tarea(t).g))?'La materia ya cerró':''};
const pedirRevision=({t,s,motivo})=>{const k=tarea(t),g=grp(k.g);S.revis.unshift({id:'r'+ ++S.seq,t,s,nota:pub(t,s),motivo,f:HOY,estado:'pendiente',resp:'',fr:null,c:null});avisar(g.prof,`${usr(s).n} pide revisar su nota de ${k.n}`,`prof-materia-${g.id}-correcciones`);anota(`pidió revisar ${k.n} en ${mat(g).n}`)};
const mantenerNota=(id,resp)=>{const r=S.revis.find(r=>r.id===id),k=tarea(r.t),g=grp(k.g);Object.assign(r,{estado:'mantenida',resp,fr:HOY});avisar(r.s,`Respondieron tu revisión de ${k.n} de ${mat(g).n}: la nota se mantiene`,'est-materia-'+g.id);anota(`respondió una revisión de ${k.n} en ${mat(g).n}`)};
/* Calendario: a quién le toca un cambio. Los avisos llegan a profesores y estudiantes con materias abiertas */
const avisarFecha=x=>{for(const s of new Set(S.grupos.filter(g=>!g.cerrado).flatMap(g=>[g.prof,...g.list]).filter(Boolean)))avisar(s,x,usr(s).r+'-horario')};
/* Retiro, letras I y N y nota final */
const ESP={I:'Incompleto',N:'No asistió'};
const retirado=(g,s)=>g.ret.find(r=>r.s===s);
const bajar=l=>ESCALA[Math.min(ESCALA.length-1,ESCALA.findIndex(x=>x[0]===l)+1)][0];
const aprueba=(g,l)=>ESCALA.find(x=>x[0]===l)[1]>=minimo(g);
/* La nota final de una persona: la misma en sus pantallas, en el índice y en el acta.
   m: R (retirado), I, N o SC (sin calificación). rebaja: lo que decidió el profesor si pasó del 15 % de ausencias */
const final=(g,s)=>{const sin=(m,txt)=>({m,txt,p:null,red:null,l:null,ok:false});
 if(retirado(g,s))return sin('R','Retirado');
 if(g.esp[s])return sin(g.esp[s],ESP[g.esp[s]]);
 const a=asistencia(g,s),n=nivelAus(a.aus);
 if(n==='tercio')return sin('SC','Sin calificación, repite');
 const prom=calc(g,s).prom;if(prom==null)return sin(null,'Sin notas');
 const p=r1(prom),red=Math.round(p),base=letra(p),pasa15=n==='pasa',rebaja=pasa15?g.baja[s]??null:null,l=rebaja===true?bajar(base):base;
 return{m:null,txt:'',p,red,base,l,pasa15,rebaja,ok:aprueba(g,l)}};
/* Lo que se muestra de una materia: abierta, el promedio de lo publicado; cerrada, la nota final */
const resumenDe=(g,s)=>{if(g.cerrado)return final(g,s);const p=calc(g,s).prom;return{m:null,txt:'',p,l:p==null?null:letra(p),ok:!riesgo(g,s),rebaja:null}};
/* Cierre. Cada requisito dice qué falta (mal) o que ya está (bien). decide: se resuelve en la misma pantalla de cierre */
const sinListaDe=g=>g.list.length?clases(g).filter(f=>f<HOY&&!S.asis[g.id+'|'+f]):[];
const sinCalificacion=(g,s)=>!!g.esp[s]||nivelAus(asistencia(g,s).aus)==='tercio';
const faltantes=(g,t)=>g.list.filter(s=>pub(t.id,s)==null&&!sinCalificacion(g,s));
const porDecidir=g=>g.list.filter(s=>!g.esp[s]&&g.baja[s]==null&&nivelAus(asistencia(g,s).aus)==='pasa');
const requisitos=g=>{const vacias=g.plan.cats.filter(c=>!tareas(g).some(t=>t.cat===c.id)).map(c=>c.n),v=tareas(g).reduce((a,t)=>a+faltantes(g,t).length,0),
  ex=g.list.find(s=>!sinCalificacion(g,s)&&calc(g,s).prom==null),rev=revisPend(g).length,sl=sinListaDe(g).length,sd=porDecidir(g).length;
 return[
  {k:'lista',t:'Estudiantes en la lista',mal:g.list.length?'':'La lista está vacía',bien:pl(g.list.length,'matriculado','matriculados')},
  {k:'plan',t:'Plan publicado con 100 %',mal:!publicado(g)?'El plan del curso no está publicado':peso(g)!==100?(vacias.length?`Sin asignaciones: ${vacias.join(', ')}`:`Las asignaciones suman ${f1(peso(g))} %`):'',bien:'Todo el peso está repartido'},
  {k:'notas',t:'Todas las notas publicadas',mal:v?`${pl(v,'nota','notas')} sin publicar`:publicado(g)&&ex?`${usr(ex).n} no tiene ninguna nota que cuente`:'',bien:'No queda ninguna por publicar'},
  {k:'revision',t:'Revisiones respondidas',mal:rev?`${pl(rev,'revisión','revisiones')} por responder`:'',bien:'No hay ninguna pendiente'},
  {k:'clases',t:'Listas de las clases pasadas',mal:sl?`${pl(sl,'clase','clases')} sin lista`:'',bien:'No falta ninguna lista'},
  {k:'ausencias',t:'Decisión por ausencias',decide:true,mal:sd?`Falta decidir sobre ${pl(sd,'estudiante','estudiantes')} con más del 15\u00a0%`:'',bien:'No hay decisiones pendientes'}]};
const faltaCierre=g=>requisitos(g).filter(x=>x.mal).map(x=>x.mal);
const txtFinal=f=>f.l?`${f1(f.p)} ${f.l}`:f.txt;
const cerrar=g=>{g.cerrado=HOY;for(const s of g.list)avisar(s,`Nota final de ${mat(g).n}: ${txtFinal(final(g,s))}`,'est-materia-'+g.id);anota(`cerró ${mat(g).n}, grupo ${g.cod}`)};
const puedeReabrir=g=>!!g.cerrado&&HOY<=cierreDe(g);
const reabrir=(g,motivo)=>{g.cerrado=null;for(const s of g.list)avisar(s,`Reabrieron ${mat(g).n}: tu nota final puede cambiar`,'est-materia-'+g.id);anota(`reabrió ${mat(g).n}, grupo ${g.cod}: ${motivo}`)};
/* Devuelve el motivo si no se puede matricular, o vacío. antes: cuántos se suman antes en la misma tanda */
const impide=(g,s,antes=0)=>g.cerrado?'La materia está cerrada':g.list.includes(s)?'Ya está en la lista':retirado(g,s)?'Tiene un retiro anotado':!usr(s).on?'Cuenta suspendida':S.grupos.some(o=>o.m===g.m&&!o.cerrado&&o.list.includes(s))?'Ya está en otro grupo de esta materia':g.list.length+antes>=g.cupo?'El grupo está lleno':choqueAlumno(g,s)?`Choca con ${mat(choqueAlumno(g,s)).n}`:'';
const matricular=(g,s)=>{g.list.push(s);avisar(s,`Te matricularon en ${mat(g).n}, grupo ${g.cod}`,'est-materia-'+g.id);anota(`matriculó a ${usr(s).n} en ${mat(g).n}`)};
const retirar=(g,s,motivo)=>{g.list=g.list.filter(x=>x!==s);g.ret.push({s,f:HOY,motivo});delete g.esp[s];delete g.baja[s];avisar(s,`Anotaron tu retiro de ${mat(g).n}`,'est-materia-'+g.id);anota(`anotó el retiro de ${usr(s).n} en ${mat(g).n}: ${motivo}`)};
const deshacerRetiro=(g,s,motivo)=>{g.ret=g.ret.filter(r=>r.s!==s);g.list.push(s);avisar(s,`Deshicieron tu retiro de ${mat(g).n}`,'est-materia-'+g.id);anota(`deshizo el retiro de ${usr(s).n} en ${mat(g).n}: ${motivo}`)};
/* Mover la fecha de una evaluación. Con el plan publicado se avisa al grupo con la fecha nueva; la anterior solo queda en el registro */
const moverFecha=(t,a)=>{const g=grp(t.g),de=t.d;t.d=a;if(!publicado(g))return;for(const s of g.list)avisar(s,`${t.n} de ${mat(g).n} cambió de fecha: ahora es el ${fmt(a)}`,'est-materia-'+g.id);anota(`cambió la fecha de ${t.n} en ${mat(g).n}, del ${fmt(de)} al ${fmt(a)}`)};
/* Aulas y choques de una clase suelta: aula libre, profesor y estudiantes */
const aulas=()=>[...new Set(S.grupos.map(g=>g.aula))].sort();
const solapa=(x,ini,fin)=>x[1]<fin&&ini<x[2];
const abiertos=()=>S.grupos.filter(g=>!g.cerrado);
const aulaLibre=(aula,f,ini,fin,g)=>sinClases(f)||!abiertos().some(o=>o.id!==g.id&&turnos(o,f).some(x=>solapa(x,ini,fin)&&aulaDe(o,f,x)===aula));
/* Por qué no se puede dar la clase a esa hora, o vacío */
const impideClase=(g,f,ini,fin)=>{for(const o of abiertos()){if(sinClases(f)||!turnos(o,f).some(x=>solapa(x,ini,fin)))continue;
  if(o.id===g.id)return'El grupo ya tiene clase a esa hora.';
  if(g.prof&&o.prof===g.prof)return`A esa hora das ${mat(o).n}, grupo ${o.cod}.`;
  const n=g.list.filter(s=>o.list.includes(s)).length;if(n)return`${pl(n,'estudiante tiene','estudiantes tienen')} ${mat(o).n} a esa hora.`}
 return''};
/* Piezas de pantalla */
const tag=(x,k='mut')=>`<span class="tag" style="--k:var(--${k});--kf:var(--${k}2)">${esc(x)}</span>`,vacio=(a,b='',d='')=>`<div class="emp">${d?db(d,84):''}<b>${a}</b>${b}</div>`;
/* titulo(título, frase, acciones, dibujo): encabezado de toda pantalla, siempre igual: dibujo y texto a la izquierda, acciones a la derecha */
const titulo=(t,p='',ac='',d='')=>`<div class="pt">${d?db(d,64):''}<div class="pt-t"><h1>${t}</h1>${p?`<p>${p}</p>`:''}</div>${ac?`<div class="ac">${ac}</div>`:''}</div>`,sec=(t,cuerpo,x='',p='',d='')=>`<section><div class="sh">${d?db(d,40):''}<h2>${t}</h2>${x}${p?`<p>${p}</p>`:''}</div>${cuerpo}</section>`;
const tabs=(clave,l,cur,lab)=>`<div class="seg" role="tablist" aria-label="${lab}">${l.map(([v,n])=>`<button role="tab" id="${clave}-${v}" data-a="poner" data-k="${clave}" data-id="${v}" aria-selected="${v===cur}">${n}</button>`).join('')}</div>`;
const elegir=(clave,l,cur,lab)=>`<div class="pick" role="group" aria-label="${lab}">${l.map(([v,n])=>`<button id="${clave}-${v}" data-a="poner" data-k="${clave}" data-id="${v}" aria-pressed="${v===cur}">${n}</button>`).join('')}</div>`;
/* Promedio del grupo en una asignación, con lo publicado */
const media=(g,t)=>{const l=g.list.map(s=>pub(t.id,s)).filter(v=>typeof v==='number');return l.length?r1(l.reduce((a,v)=>a+v,0)/l.length):null};
/* Gráficas. El color es el de la materia (.co); data-tip da el detalle al pasar el puntero o enfocar */
/* renglones(grupo, alumno, {sim, fijo}): una fila por asignación con su nombre, una barra de 0 a 100 y la nota escrita. La raya marca con cuánto se aprueba.
   Sin alumno muestra el promedio del grupo. sim: lo que falta lleva un control deslizante. fijo: solo se mira. */
const valorDe=(x,nada)=>x==null?`<small>${nada}</small>`:MARCA[x]?`<small>${MARCA[x]}</small>`:`<b class="n">${f1(x)}</b>${LT(x)}`;
const renglones=(g,s,{sim=false,fijo=false}={})=>{const l=(R==='est'?visibles(g):tareas(g)).filter(t=>t.w>0),libre=r2(100-l.reduce((a,t)=>a+t.w,0)),min=minimo(g);if(!l.length)return '';
 return `<div class="rn co" style="${co(g)};--min:${min}">${sim||l.some(t=>(s?pub(t.id,s):media(g,t))!=null)?`<p class="rn-m" aria-hidden="true"><span>${min} para aprobar</span></p>`:''}<ul>${l.map(t=>{const v=s?pub(t.id,s):media(g,t),q=sim&&v==null,x=q?S.sim[mio(t.id)]??null:v,num=s?[]:g.list.map(i=>pub(t.id,i)).filter(i=>typeof i==='number'),
   de=`<span class="rn-n"><b>${esc(t.n)}</b><small>Vale ${f1(t.w)} %${num.length>1?`. Notas de ${f1(Math.min(...num))} a ${f1(Math.max(...num))}`:''}</small></span>`,
   val=`<span class="rn-v">${valorDe(x,q?'Sin nota':!s&&g.list.some(i=>pub(t.id,i)!=null)?'Sin promedio':(t.real??t.d)<HOY?'Sin publicar':'Es el '+fmt(t.real??t.d))}</span>`,
   ba=x==null||x==='EX'?'<span class="rn-0"></span>':`<span class="rn-b" aria-hidden="true"><i style="--v:${altura(x)}"></i></span>`;
  return q?`<li class="rn-f si">${de}<input type="range" id="b-${t.id}" class="${x==null?'nada':''}" data-sim="${t.id}" min="0" max="100" step="1" value="${x??0}" style="--v:${x??0}" aria-label="Nota que crees sacar en ${esc(t.n)}" aria-valuetext="${x??'Sin nota'}">${val}</li>`
   :fijo?`<li class="rn-f">${de}${ba}${val}</li>`:`<li><button class="rn-f" id="b-${t.id}" data-a="tarea" data-id="${t.id}">${de}${ba}${val}</button></li>`}).join('')}${libre>0?`<li class="rn-f rn-l"><span class="rn-n"><b>Por definir</b><small>${s?`Falta que ${R==='est'?'tu profesor':'el profesor'} defina`:'Todavía sin asignaciones:'} ${f1(libre)} %</small></span></li>`:''}</ul></div>`};
/* nivel(valor, mínimo): la misma barra suelta, para una fila que ya trae su número */
const nivel=(v,min)=>`<span class="rn-b" style="--min:${min}" aria-hidden="true"><i style="--v:${v??0}"></i></span>`;
/* aro([[valor, estilo, clase?]], centro, {tam, min, lab}): anillo sobre 100. centro es HTML; min marca un límite */
const aro=(l,centro,{tam=84,min=null,lab=''}={})=>{let a=0;return `<span class="aro" style="--t:${tam}px" role="img" aria-label="${esc(lab)}" data-tip="${esc(lab)}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="riel" cx="50" cy="50" r="43"/>${l.filter(x=>x[0]>0).map(([v,st,k=''])=>{const r=`<circle class="co ${k}" style="${st}" cx="50" cy="50" r="43" pathLength="100" stroke-dasharray="${Math.max(.5,v-(l.length>1?1.4:0))} 100" transform="rotate(${a*3.6-90} 50 50)"/>`;a+=v;return r}).join('')}${min==null?'':`<line x1="50" y1="0" x2="50" y2="14" transform="rotate(${min*3.6} 50 50)"/>`}</svg><span>${centro}</span></span>`};
/* semanario(grupos): rejilla semanal de clases. Devuelve HTML */
const lunesDe=n=>{const d=dt(INICIO);d.setDate(d.getDate()+n*7);return d},semVista=()=>U[R].sem??semana(HOY);
/* Con lun (un Date) la semana lleva fechas, feriados, límites, reposiciones y el aula de ese día; sin él es la semana tipo */
const semanario=(gs,ir=g=>'',nota=(g,aula)=>aula,lun=null)=>{const A=7,B=19,dia=i=>{const d=new Date(lun);d.setDate(d.getDate()+i);return iso(d)},
  dias=gs.some(g=>g.slots.some(s=>s[0]===5)||lun&&turnos(g,dia(5)).length)?6:5,chapa=c=>`<span class="fch co" style="${tf(TF[c.tipo][1])}">${esc(c.n)}</span>`;
 const bloque=(g,s,d)=>{const aula=lun?aulaDe(g,dia(d),s):g.aula,extra=s.repo?'Reposición. ':lun&&aula!==g.aula?'Cambio de aula. ':'';
  return `<a class="co" ${ir(g)?`href="#${ir(g)}"`:''} style="${co(g)};top:${(s[1]-A)/(B-A)*100}%;height:${(s[2]-s[1])/(B-A)*100}%"><b>${esc(mat(g).n)}</b><span>${hora(s[1])} a ${hora(s[2])}</span><span>${esc(extra+nota(g,aula))}</span></a>`};
 return `<div class="tw"><div class="hz" style="--d:${dias}"><span></span>${DIAS.slice(0,dias).map((d,i)=>`<b class="${(lun?dia(i)===HOY:i===2)?'hoy':''}">${d}${lun?`<small class="n">${fmt(dia(i))}</small>${fechasEn(dia(i)).filter(c=>c.tipo!=='feriado').map(chapa).join('')}`:''}</b>`).join('')}<div class="hh">${Array.from({length:B-A},(_,i)=>`<span>${A+i}:00</span>`).join('')}</div>${DIAS.slice(0,dias).map((_,d)=>lun&&sinClases(dia(d))?`<div class="hd libre co" style="${tf('F')}"><p>Sin clases<br>${esc(sinClases(dia(d)).n)}</p></div>`:`<div class="hd">${gs.flatMap(g=>(lun?turnos(g,dia(d)):g.slots.filter(s=>s[0]===d)).map(s=>bloque(g,s,d))).join('')}</div>`).join('')}</div></div>`};
/* Horario de estudiante y profesor: la semana elegida, con flechas para moverse */
const semanaCon=(gs,ir,nota)=>{const n=semVista(),l=lunesDe(n),v=new Date(l);v.setDate(v.getDate()+5);return `<div class="smn"><button class="btn q" id="sm-a" data-a="semana" data-id="-1" aria-label="Semana anterior" ${n<=0?'disabled':''}>${ic('izq')}</button><h2 aria-live="polite">${fmt(iso(l))} al ${fmt(iso(v))}</h2><button class="btn q" id="sm-s" data-a="semana" data-id="1" aria-label="Semana siguiente" ${n>=SEMANAS-1?'disabled':''}>${ic('der')}</button><span class="m">Semana ${n+1} de ${SEMANAS}</span>${n!==semana(HOY)?'<button class="lnk" id="sm-h" data-a="semana" data-id="0">Ir a esta semana</button>':''}</div>${semanario(gs,ir,nota,l)}`};
/* Próximas fechas del calendario académico, en filas. cola(c) añade algo al final de cada una */
const mayusF=s=>s.charAt(0).toUpperCase()+s.slice(1);
const listaFechas=(l,cola=c=>`<span class="m n">${c.d<=HOY&&HOY<=c.h?'Ahora':faltan(c.d)===1?'Mañana':`En ${faltan(c.d)} días`}</span>`)=>`<ul class="fcs">${l.map(c=>`<li><span class="fdi co" style="${tf(TF[c.tipo][1])}" aria-hidden="true"><b class="n">${dt(c.d).getDate()}</b><small>${fmt(c.d,{month:'short'})}</small></span><div class="g"><b>${esc(c.n)}</b><small>${mayusF(cuandoF(c))}</small>${tag(TF[c.tipo][0],TF[c.tipo][1])}</div>${cola(c)}</li>`).join('')}</ul>`;
const fechasProx=(n=9)=>S.fechas.filter(c=>c.h>=HOY).sort((a,b)=>a.d<b.d?-1:1).slice(0,n);
/* Pequeña celebración desde un elemento: tarea hecha, notas publicadas, materia cerrada */
const chispas=el=>{if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;for(let i=0;i<16;i++){const e=document.createElement('i'),t=TONOS[i%8],a=i/16*Math.PI*2,d=46+i%4*18;e.className='chispa';e.style.cssText=`left:${x-5}px;top:${y-5}px;background:oklch(${t[2]} ${t[3]} ${t[0]})`;(el.closest('dialog[open]')??document.body).append(e);e.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+26}px) rotate(${i*40}deg) scale(.3)`,opacity:0}],{duration:620+i%3*90,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=()=>e.remove()}};
/* Detalle de una marca: sale al pasar el puntero o enfocar. Va en la capa superior para verse también en los diálogos */
const tip=e=>{const m=e.target.closest?.('[data-tip]'),q=$('#tip');if(!m||!m.dataset.tip){try{q.hidePopover()}catch{}return}q.textContent=m.dataset.tip;try{q.showPopover()}catch{}const r=(m.querySelector(':scope>i')??m).getBoundingClientRect(),w=q.offsetWidth,h=q.offsetHeight;q.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';q.style.top=(r.top-h-34>8?r.top-h-34:r.bottom+10)+'px'};
for(const t of['pointerover','focusin'])document.addEventListener(t,tip);document.addEventListener('scroll',()=>{const m=document.activeElement;if(m?.matches('[data-tip]:focus-visible'))return tip({target:m});try{$('#tip').hidePopover()}catch{}},true);
/* Aviso breve en la capa superior: se ve aunque haya un diálogo abierto */
const di=x=>{const e=$('#toast');e.textContent=x;e.hidden=false;try{e.hidePopover();e.showPopover()}catch{}clearTimeout(di.t);di.t=setTimeout(()=>{try{e.hidePopover()}catch{}e.hidden=true},3400)};
/* pedir: diálogo con formulario. fn recibe los datos y devuelve un texto si hay error, o nada si terminó */
const pedir=(t,cuerpo,ok,fn,{peligro=false}={})=>{const d=$('#dlg');d.innerHTML=`<form method="dialog" novalidate><h2>${t}</h2>${cuerpo}<p class="err" id="er" role="alert" hidden></p><div class="act"><button type="button" class="btn" data-a="cancelar">Cancelar</button><button class="btn ${peligro?'x':'p'}">${ok}</button></div></form>`;d.showModal();d.querySelector('form').onsubmit=e=>{e.preventDefault();const m=fn(Object.fromEntries(new FormData(e.target)),e.target);if(m){$('#er').textContent=m;$('#er').hidden=false}else{d.close();pintar()}}};
const panel=(t,p,cuerpo,k='')=>{const d=$('#sheet');d.className=k;d.innerHTML=`<div class="stk"><div style="display:flex;gap:12px;align-items:start"><div style="flex:1"><h2 style="font-size:23px">${t}</h2><p class="m">${p}</p></div><button class="btn g q" data-a="cerrarPanel" aria-label="Cerrar">${ic('x')}</button></div>${cuerpo}</div>`;if(!d.open)d.showModal()};
/* Roles. Cada archivo registra: ROL.x={nav:()=>[[vista,texto,icono,cuenta?]],lateral:()=>html,vistas:{vista:id=>html},acc:{},entra:{},cambia:{}}
   Opcionales: cabeza:()=>html junto al logo del menú; porRuta, si las secciones de la materia son páginas y salen de la dirección (SEC) */
const ROL={},CUENTA={est:'s1',prof:'p1'},NOMBRE={est:'Estudiante',prof:'Profesor'},ALIAS={estudiante:'est',profesor:'prof'};
let R=null,V='',ID='',SEC=''; /* SEC: la sección que va al final de la dirección */
const ir=h=>{if(location.hash==='#'+h)ruta();else location.hash=h};
const pintar=()=>{const f=document.activeElement?.id;document.body.classList.toggle('pf',R==='prof');if(!R)return acceso();
 ROL[R].antes?.();$('#main').classList.remove('entra');
 $('#acceso').hidden=true;$('#app').hidden=false;const u=usr(yo()),n=S.avisos.filter(a=>a.to===yo()&&!a.visto).length,nav=ROL[R].nav(),aqui=ROL[R].aqui?.(V,ID)??(V==='materia'?mat(grp(ID)).n:nav.find(x=>x[0]===V)?.[1]??'');
 $('#side').innerHTML=`<div class="logo">${LOGO}NextGrade${ROL[R].cabeza?.()??''}</div><nav aria-label="Secciones">${nav.map(([v,t,i,c])=>`<a class="nv" href="#${R}-${v}" ${v===V?'aria-current="page"':''}>${ic(i)}<span>${t}</span>${c?`<em class="n">${c}</em>`:''}</a>`).join('')}</nav>${ROL[R].lateral?.()??''}<p class="pie">NextGrade · ${esc(S.periodo.n)}</p>`;
 $('#per').textContent=aqui;$('#per').classList.toggle('vac',V==='inicio');$('#bell').innerHTML=ic('campana')+(n?`<b>${n}</b>`:'');$('#bell').setAttribute('aria-label',`Notificaciones, ${n} sin leer`);
 $('#cta').innerHTML=`<span class="av">${esc(iniciales(u.n))}</span><span class="quien"><b>${esc(u.n)}</b><small>${NOMBRE[R]}</small></span>`;pintaTema();
 $('#main').innerHTML=ROL[R].vistas[V](ID);{const h=$('#main h1');if(h?.textContent.trim()===aqui)h.classList.add('dup')}{const z=$('#main .smn+.tw'),b=z?.querySelector('b.hoy');if(b&&z.scrollWidth>z.clientWidth)z.scrollLeft+=b.getBoundingClientRect().left-z.getBoundingClientRect().left-52}if(f)document.getElementById(f)?.focus({preventScroll:true});ROL[R].luego?.()};
/* Tema: sigue al sistema hasta que la persona lo cambia */
const oscuro=()=>(document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark';
const pintaTema=()=>{for(const b of $$('.tem button'))b.setAttribute('aria-pressed',oscuro()===(b.dataset.id==='dark'));for(const b of $$('[data-a=tema]:not([data-id])')){b.innerHTML=ic(oscuro()?'sol':'luna');b.setAttribute('aria-label',oscuro()?'Cambiar a tema claro':'Cambiar a tema oscuro');b.title=b.getAttribute('aria-label')}};
/* Sesión. El acceso no valida: se entra con la cuenta del rol elegido y lo escrito no se guarda. */
const guarda={leer(){try{return sessionStorage.getItem('nextgrade_sesion')??localStorage.getItem('nextgrade_sesion')}catch{return null}},poner(id,fija){try{(fija?localStorage:sessionStorage).setItem('nextgrade_sesion',id)}catch{}},quitar(){try{localStorage.removeItem('nextgrade_sesion');sessionStorage.removeItem('nextgrade_sesion')}catch{}}};
const entrar=u=>{CUENTA[u.r]=u.id;ir(u.r+'-inicio')};
const acceso=()=>{$('#app').hidden=true;const a=$('#acceso');a.hidden=false;a.innerHTML=`<section class="marca" aria-label="Qué puedes hacer en NextGrade"><div class="logo">${LOGO}NextGrade</div><h2 id="lg-h">${TITULO.est}</h2><div id="lg-tb"></div><canvas id="lg-cv" aria-hidden="true"></canvas></section>
 <main class="puerta"><button class="btn q" data-a="tema" type="button"></button><div><h1>Entra a tu cuenta</h1>
 <form id="login" novalidate><fieldset class="rol"><legend>Entro como</legend><div>${Object.entries(NOMBRE).map(([k,n],i)=>`<label><input type="radio" name="rol" id="lg-${k}" value="${k}" ${i?'':'checked'}><span>${n}</span></label>`).join('')}</div></fieldset>
 <div><label for="lg-c">Correo electrónico</label><input id="lg-c" name="correo" type="text" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="nombre@correo.edu"></div>
 <div><label for="lg-p">Contraseña</label><div class="clave"><input id="lg-p" name="clave" type="password" autocomplete="off"><button type="button" class="btn g q" data-a="verClave" aria-label="Mostrar contraseña" aria-pressed="false">${ic('ver')}</button></div><p class="err may" id="lg-may" hidden>Bloq Mayús está activado.</p></div>
 <label class="rec"><input type="checkbox" name="fija" checked>Mantener la sesión iniciada</label>
 <button class="btn p" id="lg-ok">Entrar</button></form>
 <p class="pide">¿Aún no tienes cuenta? Pídela a la administración.</p></div></main>`;pintaTema();TB=tablero($('#lg-cv'),$('#lg-tb'),'est')};
document.addEventListener('submit',e=>{if(e.target.id!=='login')return;e.preventDefault();const u=usr({est:'s1',prof:'p1'}[e.target.elements.rol.value]),fija=e.target.elements.fija.checked;$('#lg-ok').textContent='Entrando…';TB.entra(()=>{guarda.quitar();guarda.poner(u.id,fija);entrar(u)})});
for(const t of['keydown','keyup'])document.addEventListener(t,e=>{if(e.target.id==='lg-p')$('#lg-may').hidden=!e.getModifierState?.('CapsLock')});
/* Una sesión guardada de un rol que no está aquí se borra: entrar con ella daría vueltas sin fin */
const ruta=()=>{const h=location.hash.slice(1),[r,v,id,tab]=h.split('-');R=ALIAS[r]??(ROL[r]?r:null);if(!R){const s=guarda.leer(),u=usr(s);if(u&&ROL[u.r])return entrar(u);if(s)guarda.quitar()}V=R&&ROL[R].vistas[v]?v:'inicio';ID=id??'';SEC=tab??'';if(R&&V==='materia'&&!grp(ID))V='inicio';const pest=R&&V==='materia'&&!ROL[R].porRuta&&ROL[R].tabs?.includes(tab);if(pest)U[R].tab=tab;document.body.classList.remove('open');$('#pop').hidden=true;for(const d of $$('dialog[open]'))d.close();pintar();{const m=$('#main');m.classList.remove('entra');void m.offsetWidth;m.classList.add('entra');clearTimeout(ruta.t);ruta.t=setTimeout(()=>m.classList.remove('entra'),900)}scrollTo(0,0);if(pest)$('#main [role=tablist]')?.scrollIntoView()};
/* Un solo menú flotante a la vez. Devuelve true si quedó abierto */
const abrePop=(k,b)=>{const p=$('#pop'),si=p.hidden||p.dataset.k!==k;p.dataset.k=k;p.hidden=!si;for(const x of['#bell','#cta'])$(x).setAttribute('aria-expanded',si&&x===b);return si};
/* Acciones comunes */
const ACC={
 menu:()=>document.body.classList.toggle('open'),poner(id,e){U[R][e.dataset.k]=id;pintar()},cancelar:()=>$('#dlg').close(),cerrarPanel:()=>$('#sheet').close(),
 tema(id){const t=id??(oscuro()?'light':'dark');document.documentElement.dataset.theme=t;try{localStorage.setItem('nextgrade_tema',t)}catch{}pintaTema()},
 semana(id){U[R].sem=+id?Math.max(0,Math.min(SEMANAS-1,semVista()+ +id)):semana(HOY);pintar()},
 buscar:()=>abreBus(),hallado:i=>elige(+i),
 verClave(_,b){const i=$('#lg-p'),v=i.type==='password';i.type=v?'text':'password';b.innerHTML=ic(v?'nover':'ver');b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',v?'Ocultar contraseña':'Mostrar contraseña')},
 cuenta(){const p=$('#pop'),u=usr(yo());if(!abrePop('cuenta','#cta'))return;p.innerHTML=`<b>${esc(u.n)}</b><p class="m">${esc(u.m)}</p><div class="tem" role="group" aria-label="Tema">${[['light','Claro','sol'],['dark','Oscuro','luna']].map(([k,n,i])=>`<button data-a="tema" data-id="${k}" aria-pressed="${oscuro()===(k==='dark')}">${ic(i)}${n}</button>`).join('')}</div><button class="op" data-a="datos">Mis datos${ic('personas')}</button><button class="op del" data-a="salir">Cerrar sesión${ic('salir')}</button>`},
 datos(){const u=usr(yo());$('#pop').hidden=true;panel(esc(u.n),NOMBRE[R],`<dl><dt>Correo</dt><dd>${esc(u.m)}</dd>${u.ced?`<dt>Cédula</dt><dd>${esc(u.ced)}</dd>`:''}<dt>${R==='est'?'Carrera':'Área'}</dt><dd>${esc(u.car)}</dd></dl>`)},
 salir(){guarda.quitar();U.est={};history.replaceState(null,'','#');ruta()},
 avisos(){const p=$('#pop'),l=S.avisos.filter(a=>a.to===yo());if(!abrePop('avisos','#bell'))return;p.innerHTML=`<h2 style="margin-bottom:14px">Notificaciones</h2><ul class="li">${l.map(a=>`<li><button data-a="aviso" data-id="${S.avisos.indexOf(a)}">${esc(a.x)}</button>${a.visto?'':tag('Nueva','A')}</li>`).join('')||vacio('Sin avisos')}</ul>`;l.forEach(a=>a.visto=true);$('#bell b')?.remove()},
 aviso:i=>ir(S.avisos[i].go)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const f=ROL[R]?.acc?.[b.dataset.a]??ACC[b.dataset.a];f?.(b.dataset.id,b);return}if(!e.target.closest('#pop'))$('#pop').hidden=true;if(e.target.id==='sheet'){const r=e.target.getBoundingClientRect();if(e.clientX<r.left)e.target.close()}});
document.addEventListener('input',e=>ROL[R]?.entra?.[e.target.dataset.in]?.(e.target.value,e.target));
document.addEventListener('change',e=>ROL[R]?.cambia?.[e.target.dataset.ch]?.(e.target.value,e.target));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#pop').hidden=true;document.body.classList.remove('open')}});
/* Simulación: un control deslizante por asignación. Sin nota todavía, la primera flecha empieza en el mínimo */
const simula=(id,v)=>{v=Math.max(0,Math.min(100,Math.round(v)));S.sim[mio(id)]=v;const b=$('#b-'+id);if(b){b.value=v;b.style.setProperty('--v',v);b.classList.remove('nada');b.setAttribute('aria-valuetext',v);b.parentElement.querySelector('.rn-v').innerHTML=valorDe(v)}ROL[R].alSimular?.()};
document.addEventListener('input',e=>{const i=e.target.dataset?.sim;if(i)simula(i,+e.target.value)});
document.addEventListener('keydown',e=>{const i=e.target.dataset?.sim;if(i&&S.sim[mio(i)]==null&&/^(Arrow|Page)/.test(e.key)){e.preventDefault();simula(i,minimo(grp(tarea(i).g)))}});
/* Buscador general (Ctrl+K). ROL.x.hallar() añade lo propio del rol: [{t:título, s:detalle, i:icono, g?:grupo, go?:ruta, a?:acción, id?}] */
let HALL=[],HI=0;const plano=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const listaBus=()=>{const q=plano($('#bq').value.trim()).split(/\s+/).filter(Boolean),l=[...ROL[R].nav().map(([v,t,i])=>({t,s:'Sección',i,go:`${R}-${v}`})),...(ROL[R].hallar?.()??[])];HALL=l.filter(x=>q.every(p=>plano(x.t+' '+x.s).includes(p))).slice(0,q.length?12:8);HI=0;pintaBus()};
const pintaBus=()=>{$('#bl').innerHTML=HALL.map((x,i)=>`<li role="presentation"><button role="option" id="bo-${i}" tabindex="-1" data-a="hallado" data-id="${i}" aria-selected="${i===HI}">${x.g?ico(x.g):`<span class="ico z" aria-hidden="true">${ic(x.i)}</span>`}<span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></button></li>`).join('')||`<li>${vacio('Sin resultados','Prueba con otra palabra.')}</li>`;$('#bq').setAttribute('aria-activedescendant',HALL.length?'bo-'+HI:'');$('#bo-'+HI)?.scrollIntoView({block:'nearest'})};
const abreBus=()=>{if(!R||$('dialog[open]'))return;$('#pop').hidden=true;const d=$('#bus');d.innerHTML=`<input id="bq" type="text" role="combobox" aria-expanded="true" aria-controls="bl" autocomplete="off" spellcheck="false" placeholder="Busca una materia, tarea, persona o sección" aria-label="Buscar en NextGrade"><ul id="bl" role="listbox" aria-label="Resultados"></ul>`;d.showModal();listaBus()};
const elige=i=>{const x=HALL[i];if(!x)return;$('#bus').close();if(x.go)ir(x.go);else ROL[R].acc[x.a]?.(x.id)};
document.addEventListener('input',e=>{if(e.target.id==='bq')listaBus()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return abreBus()}if(e.target.id!=='bq')return;const n={ArrowDown:1,ArrowUp:-1}[e.key];if(n&&HALL.length){e.preventDefault();HI=(HI+n+HALL.length)%HALL.length;pintaBus()}else if(e.key==='Enter'){e.preventDefault();elige(HI)}});
document.addEventListener('click',e=>{if(e.target.id==='bus')e.target.close()});
/* Un estado guardado de una versión anterior no sirve: se empieza de nuevo */
const arrancar=()=>{const hot=self.claude?.hot,go=d=>{if(d?.S?.v===S.v&&d.S.grupos){S=d.S;U=d.U}addEventListener('hashchange',ruta);ruta()};hot?.snapshot?.(()=>({S,U}));hot?.ready?hot.ready(go):go(hot?.data)};
