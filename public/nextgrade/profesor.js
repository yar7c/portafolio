/* Profesor: plan del curso, calificar, agenda, asistencia y clases, matrícula y retiros, avisos, correcciones y cierre.
   Las reglas del negocio viven en base.js. */
{
/* Secciones de una materia, en el orden del menú: [id, nombre, icono]. Cada una es una página: #prof-materia-<grupo>-<id> */
const SECCIONES=[['notas','Notas','notas'],['asistencia','Asistencia','asistencia'],['estudiantes','Estudiantes','personas'],['avisos','Avisos','avisos'],['plan','Plan del curso','plan'],['correcciones','Correcciones','editar'],['cierre','Cierre','candado']];
const NOMBRE_SEC=Object.fromEntries(SECCIONES.map(x=>[x[0],x[1]]));
/* Tipos de categoría del plan y la plantilla sugerida */
const TIPOS_CAT={parcial:'Parciales',final:'Semestral',asis:'Asistencia',otro:'Otras actividades'};
const PLANTILLA=[['Parciales','parcial',30],['Quizzes','otro',15],['Laboratorios','otro',20],['Semestral','final',35]];
const AUS={cerca:['Cerca del límite','C'],pasa:['Pasó del 15 %','F'],tercio:['Llegó a un tercio','F']};
const FIN_SEM=masDias(INICIO,SEMANAS*7-1),HORAS=Array.from({length:27},(_,i)=>7+i/2),MESES_AG=[2,3,4,5,6];
/* Consultas */
const mias=()=>S.grupos.filter(g=>g.prof===yo()),abiertas=()=>mias().filter(g=>!g.cerrado);
/* La materia de la pantalla: en Calificar se llega desde la asignación */
const actual=()=>{const g=grp(V==='calificar'?tarea(ID)?.g:ID);return g&&g.prof===yo()?g:null},abierta=()=>{const g=actual();return g&&!g.cerrado?g:null};
/* La sección en pantalla sale siempre de la dirección. Calificar es parte de Notas */
const seccion=()=>V==='materia'&&NOMBRE_SEC.hasOwnProperty(SEC)?SEC:'notas';
/* Lo pendiente de cada sección, para el número del menú: [cuántos, qué son] */
const PENDIENTE={
 notas:g=>{const n=tareas(g).filter(t=>g.list.some(s=>borrador(t.id,s)!=null)).length;return[n,n===1?'asignación en borrador':'asignaciones en borrador']},
 asistencia:g=>{const n=sinListaDe(g).length;return[n,n===1?'clase sin lista':'clases sin lista']},
 plan:g=>[publicado(g)?0:1,'sin publicar'],
 correcciones:g=>[revisPend(g).length,'por responder']};
/* Un grupo por su id: solo si es del profesor y está abierto */
const propio=id=>{const g=grp(id);return g&&g.prof===yo()&&!g.cerrado?g:null};
const notasDeTarea=t=>Object.entries(S.G).filter(([k])=>k.startsWith(t.id+'|')).map(x=>x[1]);
/* Con una nota puesta, aunque sea en borrador, la fecha ya no cambia */
const mueve=(g,t)=>!g.cerrado&&!esAsis(t)&&!conNotas(t);
const conNotas=t=>notasDeTarea(t).some(q=>q.pub!=null||q.dr!=null),conPublicadas=t=>notasDeTarea(t).some(q=>q.pub!=null);
const enSemestre=d=>!!d&&semana(d)>=0&&semana(d)<SEMANAS;
const mayus=s=>s.charAt(0).toUpperCase()+s.slice(1),completa=s=>fmt(s,{day:'numeric',month:'long',year:'numeric'});
/* Nombre como botón que abre la ficha. sub es HTML ya escapado */
const quien=(g,s,sub='')=>`<button class="pf-quien" data-a="ficha" data-id="${g.id}|${s}" title="Ver ficha"><b>${esc(usr(s).n)}</b>${sub?`<small>${sub}</small>`:''}</button>`;
/* Los nombres se repiten: cuando pasa, se añade el correo */
const conCorreo=s=>{const u=usr(s);return S.users.some(o=>o.id!==s&&o.n===u.n)?`${u.n} (${u.m})`:u.n};
/* Dos grupos de la misma materia se distinguen por el código */
const repetida=g=>mias().some(o=>o.id!==g.id&&o.m===g.m),nombreG=g=>mat(g).n+(repetida(g)?`, grupo ${g.cod}`:'');
/* Aviso cuando la fecha elegida cae en feriado. No impide guardar */
const avisoDia=f=>{const c=f&&sinClases(f);return c?`Ese día no hay clases: ${c.n}`:''};
/* Revisiones que pide el estudiante y siguen sin respuesta */
const revPend=(t,s)=>S.revis.find(r=>r.t===t&&r.s===s&&r.estado==='pendiente'),cuandoPidio=r=>fmt(r.f,{day:'numeric',month:'long'});
const motivoDe=(r,extra='')=>`<div class="pf-dicho"><b>Motivo del estudiante, ${cuandoPidio(r)}</b><p>${esc(r.motivo)}</p>${extra}</div>`;
/* Título de diálogo o panel con el dibujo de su función */
const cab=(d,t)=>`<span class="pf-th">${db(d,48)}<span>${t}</span></span>`;
/* La tarjeta principal de cada sección: como sec(), pero su título es el h1 de la página */
const pagina=(t,cuerpo,x='',p='',d='')=>`<section class="pf-pag"><div class="sh">${d?db(d,40):''}<h1>${t}</h1>${x}${p?`<p>${p}</p>`:''}</div>${cuerpo}</section>`;
/* Celebración desde el primer elemento que se vea, ya sin el diálogo encima */
const festeja=(...l)=>requestAnimationFrame(()=>chispas(l.map(x=>$(x)).find(e=>{const r=e?.getBoundingClientRect();return r&&r.width&&r.top>=0&&r.bottom<=innerHeight})));
/* Fecha en que de verdad se aplica y textos de fechas */
const aplica=t=>t.real??t.d,fechaLarga=f=>fmt(f,{day:'numeric',month:'long'});
const hace=f=>{const d=-faltan(f);return d<=0?'hoy':d===1?'hace 1 día':`hace ${d} días`};
const fechaTarea=t=>`${t.fin?'Fecha oficial: ':''}${fechaLarga(t.d)}${t.real?`. Se aplicará el ${fechaLarga(t.real)}`:''}`;
const puntosDe=t=>esAsis(t)?'Se calcula con la asistencia':t.rub?`Rúbrica: ${t.rub.map(c=>`${c.n} ${f1(c.p)}`).join(', ')}. Total ${f1(t.max)} puntos`:`Sobre ${f1(t.max)} puntos`;
const puntosCortos=t=>esAsis(t)?'Se calcula con la asistencia':t.rub?`Rúbrica, ${f1(t.max)} puntos`:`${f1(t.max)} puntos`;
/* Puntos o porcentajes escritos: un decimal como máximo y sin pasar del tope. null si no sirve */
const numero=(x,max)=>{const v=String(x).trim().replace(',','.');return /^\d+(\.\d?)?$/.test(v)&&+v<=max+1e-9?+v:null};
const avisaGrupo=(g,x,go='est-horario')=>{for(const s of g.list)avisar(s,x,go)};
/* Clases ya pasadas sin lista, la más reciente primero */
const sinLista=()=>abiertas().flatMap(g=>sinListaDe(g).map(f=>({g,f}))).sort((a,b)=>a.f<b.f?1:-1);
/* Notas por publicar: lo que ya venció sin publicar, más cualquier borrador. El semestral cuenta desde su fecha oficial y la asistencia desde la última clase */
const porCalificar=()=>abiertas().filter(publicado).flatMap(g=>tareas(g).map(t=>{
 const vence=esAsis(t)?HOY>=ultimaClase(g):t.fin?HOY>=t.d:t.d<HOY,
  dr=g.list.filter(s=>borrador(t.id,s)!=null).length,
  sin=faltantes(g,t).filter(s=>borrador(t.id,s)==null).length;
 return{g,t,dr,n:dr+(vence?sin:0),hechas:g.list.length-sin,total:g.list.length}}).filter(x=>x.n)).sort((a,b)=>a.t.d<b.t.d?-1:1);
const porCerrar=g=>requisitos(g).every(r=>!r.mal||r.decide);
const sem8=g=>!g.cerrado&&publicado(g)&&!g.acum&&!!g.list.length&&semana(HOY)+1>=8;

/* Quién necesita ayuda: bajo la nota mínima (con al menos 20 % evaluado), ausencias desde el 10 % o dos o más «No presentó».
   Cada motivo: estado, lo que lee el profesor y lo que se le propone escribir al estudiante */
const porAusencias=(g,s)=>{const a=asistencia(g,s),p=f1(a.aus);return{
 cerca:['C',`Ausencias ${p} %, cerca del límite de ${LIMITE_AUS} %`,`Llevas ${f1(a.h)} horas de ausencia, ${p} % del curso, y el límite es ${LIMITE_AUS} %.`],
 pasa:['F',`Ausencias ${p} %, pasó del ${LIMITE_AUS} %`,`Tus ausencias ya son ${p} % del curso: al pasar de ${LIMITE_AUS} % la nota final puede bajar una letra.`],
 tercio:['F',`Ausencias ${p} %, llegó a un tercio`,`Tus ausencias llegan a ${p} % del curso: con un tercio se pierde la calificación.`]}[nivelAus(a.aus)]};
const necesitan=(gs=abiertas())=>gs.flatMap(g=>g.list.map(s=>{const c=calc(g,s),p=c.prom,np=tareas(g).filter(t=>pub(t.id,s)==='NP').length;
 return{g,s,p,m:[c.d>=20&&riesgo(g,s)&&['F',`Promedio ${f1(p)}, se aprueba con ${minimo(g)}`,`Tu promedio va en ${f1(p)} y se aprueba con ${minimo(g)}.`],
  porAusencias(g,s),
  np>1&&['C',`No presentó ${np} asignaciones`,`Te faltó presentar ${np} asignaciones.`]].filter(Boolean)}}).filter(x=>x.m.length)).sort((a,b)=>b.m.length-a.m.length||(a.p??101)-(b.p??101));
const escritoHoy=(g,s)=>S.comun.some(c=>c.g===g.id&&c.para===s&&c.f===HOY);
const sugerido=(g,s,m)=>`Hola, ${usr(s).n.split(' ')[0]}:\nTe escribo por ${mat(g).n} porque quiero ayudarte. ${m.map(x=>x[2]).join(' ')}\n¿Conversamos esta semana? Respóndeme a ${usr(yo()).m} y dime qué día te queda bien.\n${usr(yo()).n.split(' ')[0]}`;
/* deGrupo: dentro de la materia no hace falta repetir cuál es */
const secAyuda=(l,deGrupo)=>`<div id="pf-ayuda" tabindex="-1">${sec('Quién necesita ayuda',l.length?`<ul class="pf-ay ${deGrupo?'pf-ay1':''}">${l.map(({g,s,m})=>{const u=usr(s),ya=escritoHoy(g,s),de=[!deGrupo&&nombreG(g),conCorreo(s)!==u.n&&u.m].filter(Boolean).join(', ');
 return `<li>${deGrupo?'':ico(g)}<div class="pf-ay-n">${quien(g,s,esc(de))}</div><p class="pf-ay-m">${m.map(([k,x])=>tag(x,k)).join('')}</p><div class="pf-ay-b">${ya?'<small>Le escribiste hoy</small>':''}<button class="btn" id="pf-ay-${g.id}-${s}" data-a="ayudar" data-id="${g.id}|${s}" aria-label="${esc(`${ya?'Escribir de nuevo':'Escribirle'} a ${u.n}, ${nombreG(g)}`)}">${ya?'Escribir de nuevo':'Escribirle'}</button></div></li>`}).join('')}</ul>`:vacio('Nadie necesita ayuda ahora','<p>Aquí sale quien baja del mínimo, falta mucho o deja de presentar.</p>'),l.length?`<span class="pf-cnt n">${l.length}</span>`:'',l.length?'El mensaje le llega en privado, solo a esa persona.':'','ayuda')}</div>`;

/* Todo lo que puede hacer el profesor, cada cosa en la primera materia donde tiene sentido hoy */
const accesosProf=()=>{const a=abiertas(),m=mias(),con=a.filter(g=>g.list.length),p=porCalificar()[0],rv=m.flatMap(revisPend)[0],atras=sinLista()[0],
 hoy=sinClases(HOY)?null:con.find(g=>turnos(g,HOY).length&&!S.asis[g.id+'|'+HOY]);
 const va=(g,tab,foco)=>!g?{a:'sinMateria'}:foco?{a:'ira',id:`${g.id}|${tab}|${foco}`}:`prof-materia-${g.id}-${tab}`;
 const sinPlan=a.find(g=>!publicado(g)),copia=a.find(g=>!publicado(g)&&fuentes(g).length);
 return accesos([
  ['notas','Calificar','Escribe y publica las notas',p?{a:'calificar',id:p.t.id}:va(con[0]??a[0],'notas')],
  ['asistencia','Pasar lista','Marca quién vino a clase',hoy?{a:'lista',id:`${hoy.id}|${HOY}`}:atras?{a:'lista',id:`${atras.g.id}|${atras.f}`}:va(con[0]??a[0],'asistencia')],
  ['ayuda','Quién necesita ayuda','Apoya a quien va bajo',{a:'verAyuda'}],
  ['estudiantes','Matricular estudiantes','Uno o varios a la vez',va(a.find(g=>g.list.length<g.cupo)??a[0],'estudiantes','pf-buscar')],
  ['avisos','Avisos al grupo','Escribe a todos o a uno',va(con[0]??a[0],'avisos','pf-avisar')],
  ['ponderacion','Plan del curso','Categorías, pesos y asignaciones',va(sinPlan??a[0],'plan')],
  ['plan','Copiar un plan','Trae el de otro grupo',va(copia??sinPlan??a[0],'plan',copia&&'pf-cpb')],
  ['correccion','Correcciones','Cambios de notas ya publicadas',va(m.find(g=>S.corr.some(c=>tarea(c.t)?.g===g.id))??con[0]??m[0],'correcciones')],
  ['revision','Revisiones de nota','Responde lo que te piden',va(rv?grp(tarea(rv.t).g):m.find(g=>S.revis.some(r=>tarea(r.t)?.g===g.id))??con[0]??m[0],'correcciones',rv&&'pf-rv-'+rv.id)],
  ['cierre','Cerrar materia','Deja las notas definitivas',va(a.find(porCerrar)??a[0],'cierre')],
  ['acta','Acta final','Las notas definitivas del grupo',va(m.find(g=>g.cerrado)??a[0],'cierre')],
  ['calendario','Agenda','Las fechas de tus asignaciones','prof-agenda'],
  ['horario','Clases y aulas','Cancela, repone o cambia de aula','prof-horario'],
  ['buscar','Buscar','Encuentra materias o personas',{a:'buscar'}]])};

/* Inicio */
const corta=x=>x.length>90?x.slice(0,90).trimEnd()+'…':x;
const inicio=()=>{const hola=titulo(`Hola, ${esc(usr(yo()).n.split(' ')[0])}`,`${mayus(largo(HOY))}. Semana ${semana(HOY)+1} de ${SEMANAS}.`);
 if(!mias().length)return hola+sec('Tus materias',vacio('Todavía no tienes materias asignadas','<p>Cuando la universidad te asigne un grupo aparecerá aquí.</p>','oferta'));
 const p=porCalificar(),n=p.reduce((a,x)=>a+x.n,0),listas=abiertas().filter(porCerrar);
 const libre=sinClases(HOY),hoy=abiertas().flatMap(g=>turnos(g,HOY).map(x=>({g,x}))).sort((a,b)=>a.x[1]-b.x[1]);
 /* Entregas de tus grupos y fechas del calendario académico, en orden */
 const fechas=[...abiertas().flatMap(g=>tareas(g).filter(t=>aplica(t)>=HOY&&!esAsis(t)).map(t=>({d:aplica(t),g,t}))),...S.fechas.filter(c=>c.h>=HOY).map(c=>({d:c.d,c}))].sort((a,b)=>a.d<b.d?-1:1).slice(0,5);
 /* También se responden las de materias cerradas */
 const revs=mias().flatMap(g=>revisPend(g).map(r=>({g,r}))).sort((a,b)=>a.r.f<b.r.f?-1:1),sinPlan=abiertas().filter(g=>!publicado(g));
 /* Lo que sigue: calificar, cerrar o responder, en ese orden. Lo que dice esta tarjeta no se repite en Pendientes */
 const x=p[0],cierra=!n&&listas[0],otra=!n&&!cierra&&revs[0],sig=n?x.g:cierra||otra?.g;
 const linea=n?`${p.length===1?'Todo está en':'Empieza por'} ${esc(x.t.n)}: ${[x.dr&&`${x.dr} en borrador`,x.n-x.dr&&`${x.n-x.dr} sin calificar`].filter(Boolean).join(' y ')}.${p.length>1?' Lo demás está en Pendientes.':''}`
  :cierra?'Ya se puede cerrar.':otra?`${esc(usr(otra.r.s).n)} pide revisar ${esc(tarea(otra.r.t).n)}: «${esc(corta(otra.r.motivo))}»`:'Todo lo que ya venció está publicado.';
 const boton=n?`<button class="btn p" data-a="calificar" data-id="${x.t.id}">Calificar ${esc(x.t.n)}</button>`:cierra?`<button class="btn p" data-a="abrir" data-id="${cierra.id}|cierre">Revisar y cerrar</button>`:otra?`<button class="btn p" data-a="responder" data-id="${otra.r.id}">Responder</button>`:'';
 const principal=`<div class="prin"><div><p class="pf-ant">${n||otra?'Lo que sigue':cierra?'Lista para cerrar':'Todo al día'}</p><h2>${n?`Tienes ${pl(n,'nota','notas')} por publicar`:'No tienes notas por publicar'}</h2><p>${linea}</p>${sig?`<p class="pf-mat">${ico(sig,1)}<span>${esc(mat(sig).n)}, grupo ${esc(sig.cod)}</span></p>`:''}${boton?`<div class="ac">${boton}</div>`:''}</div>${db(n?'notas':cierra?'cierre':otra?'revision':'tareas',132)}</div>`;
 const lista=g=>!g.list.length?'':S.asis[g.id+'|'+HOY]?`<button class="lnk pf-lg" data-a="lista" data-id="${g.id}|${HOY}" aria-label="${esc(`Lista guardada de ${mat(g).n}`)}">Lista guardada</button>`:`<button class="btn" data-a="lista" data-id="${g.id}|${HOY}" aria-label="${esc(`Pasar lista de ${mat(g).n}`)}">Pasar lista</button>`;
 const deHoy=sec('Clases de hoy',libre?vacio(`Hoy no hay clases: ${esc(libre.n)}`):hoy.length?`<ul class="pf-hoy">${hoy.map(({g,x})=>`<li>${ico(g)}<div class="g"><a href="#prof-materia-${g.id}">${esc(mat(g).n)}</a><small>${hora(x[1])} a ${hora(x[2])}</small><small>${esc(aulaDe(g,HOY,x))}${repetida(g)?`, grupo ${esc(g.cod)}`:''}</small></div>${lista(g)}</li>`).join('')}</ul>`:vacio('Hoy no tienes clases'),'<a class="lnk pf-lg" href="#prof-horario">Horario</a>','','horario');
 /* Una sola lista de pendientes, lo más urgente arriba. k distingue el tipo de fila */
 const fila=(k,dib,t,g,sub,boton,mas='')=>`<li data-k="${k}">${db(dib,40)}<div class="g"><b>${t}</b><small class="pf-de">${ico(g,1)}<span>${esc(nombreG(g))}</span></small>${sub?`<small>${sub}</small>`:''}</div>${mas}${boton}</li>`;
 const califica=({g,t,dr,hechas,total})=>fila('notas','notas',`${t.fin?'Publicar el semestral':'Calificar'} ${esc(t.n)}`,g,
  `${t.d===HOY?'Es hoy':`${t.d<HOY?'Fue el':'Es el'} ${fmt(t.d)}`}. ${hechas} de ${total} calificadas${dr?`, ${dr} en borrador`:''}`,
  `<button class="btn" data-a="calificar" data-id="${t.id}" aria-label="${esc(`Calificar ${t.n}, ${nombreG(g)}`)}">Calificar</button>`);
 const atras=sinLista(),resto=p.slice(n?1:0),pend=[
  ...revs.filter(y=>y!==otra).map(({g,r})=>{const k=tarea(r.t),u=usr(r.s);return fila('rev','revision',`Revisión que pide ${esc(u.n)}`,g,`${conCorreo(r.s)!==u.n?`${esc(u.m)}. `:''}${esc(k.n)}, nota ${leer(pub(r.t,r.s))}. La pidió ${hace(r.f)}`,`<button class="btn p" data-a="responder" data-id="${r.id}" aria-label="${esc(`Responder a ${u.n}, ${k.n}`)}">Responder</button>`,`<p class="pf-mv">${esc(corta(r.motivo))}</p>`)}),
  ...sinPlan.map(g=>fila('plan','ponderacion','Publicar el plan del curso',g,g.plan.cats.length?'Está en borrador':'Todavía está vacío',`<button class="btn" data-a="abrir" data-id="${g.id}|plan" aria-label="${esc(`Ir al plan de ${nombreG(g)}`)}">Ir al plan</button>`)),
  ...resto.filter(y=>y.t.d<HOY).map(califica),
  ...atras.slice(0,5).map(({g,f})=>fila('lista','asistencia',`Falta la lista del ${diaDe(f)}`,g,'',`<button class="btn" data-a="lista" data-id="${g.id}|${f}" aria-label="${esc(`Pasar lista de ${nombreG(g)}, ${diaDe(f)}`)}">Pasar lista</button>`)),
  ...abiertas().filter(sem8).map(g=>fila('acum','notas','Publicar notas acumuladas',g,'Ya pasó la semana 8',`<button class="btn" data-a="acumulado" data-id="${g.id}" aria-label="${esc(`Publicar notas acumuladas de ${nombreG(g)}`)}">Publicar</button>`)),
  ...resto.filter(y=>y.t.d>=HOY).map(califica),
  ...listas.filter(g=>g!==cierra).map(g=>fila('cierre','cierre','Lista para cerrar',g,'Plan completo y todas las notas publicadas',`<button class="btn" data-a="abrir" data-id="${g.id}|cierre">Revisar y cerrar</button>`))],mas=Math.max(0,atras.length-5);
 const pendientes=sec('Pendientes',pend.length?`<ul class="pf-pen">${pend.join('')}</ul>${mas?`<p class="m pf-mas">Hay ${pl(mas,'lista','listas')} más en Asistencia de cada materia.</p>`:''}`:vacio('Nada más pendiente','<p>Cuando algo necesite tu atención aparecerá aquí.</p>','tareas'),pend.length?`<span class="pf-cnt n">${pend.length+mas}</span>`:'');
 const proximas=sec('Próximas fechas',fechas.length?`<ul class="li">${fechas.map(({d,g,t,c})=>`<li>${t?ico(g,1):`<span class="ico co s" style="${tf(TF[c.tipo][1])}" aria-hidden="true">${ic('fecha')}</span>`}<div class="g"><b>${esc(t?t.n:c.n)}</b><small>${t?`${esc(nombreG(g))}, vale ${f1(t.w)}&nbsp;%`:`${TF[c.tipo][0]}, ${cuandoF(c)}`}</small></div><span class="m pf-rel">${c&&d<=HOY?'Ahora':rel(d)}</span></li>`).join('')}</ul>`:'<p class="m">No quedan fechas por delante.</p>','<a class="lnk pf-lg" href="#prof-agenda">Agenda</a>','','calendario');
 return hola
 +`<div class="cols pf-par">${principal}${deHoy}</div><div class="cols pf-par">${pendientes}${proximas}</div>${secAyuda(necesitan())}<div class="pf-acs">${sec('Todo lo que puedes hacer',accesosProf())}</div>`};

/* Clases canceladas, reposiciones y cambios de aula de los grupos que se pidan */
const reposicionDe=(g,f)=>S.repo.find(r=>r.g===g.id&&r.de===f);
const textoRepo=r=>`${diaDe(r.f)}, de ${hora(r.ini)} a ${hora(r.fin)}, ${r.aula}`;
const cambiosDe=gs=>[
  ...Object.entries(S.canc).map(([k,x])=>{const[id,f]=k.split('|');return{g:grp(id),f,canc:x}}),
  ...Object.entries(S.aulaDia).map(([k,aula])=>{const[id,f]=k.split('|');return{g:grp(id),f,aula}})
 ].filter(x=>gs.includes(x.g)).sort((a,b)=>a.f.localeCompare(b.f));
const listaCambios=(gs,deGrupo)=>{const l=cambiosDe(gs);return l.length?`<ul class="li">${l.map(x=>{const r=x.canc&&reposicionDe(x.g,x.f);
 return `<li class="pf-fila">${deGrupo?'':ico(x.g,1)}<div class="g"><b>${x.canc?'Clase cancelada':'Cambio de aula'}: ${diaDe(x.f)}</b>${deGrupo?'':`<small>${esc(nombreG(x.g))}</small>`}<small>${x.canc?`${esc(x.canc.motivo)} ${r?`Se repone el ${textoRepo(r)}.`:'Sin reposición todavía.'}`:`Ese día es en ${esc(x.aula)}`}</small></div>${x.canc&&!r&&!x.g.cerrado?`<button class="btn" data-a="reponer" data-id="${x.g.id}|${x.f}" aria-label="${esc(`Reponer la clase del ${diaDe(x.f)}, ${nombreG(x.g)}`)}">Reponer</button>`:''}</li>`}).join('')}</ul>`:''};
const botonesClase=(gid='')=>`<div class="ac"><button class="btn" id="pf-canc" data-a="cancelarClase" data-id="${gid}">Cancelar una clase</button><button class="btn" id="pf-aula" data-a="cambiarAula" data-id="${gid}">Cambiar el aula de un día</button></div>`;

/* Horario: la semana elegida, los cambios de clases y las fechas del calendario académico */
const horario=()=>{const px=fechasProx(),m=mias(),cambios=listaCambios(m);
 return `<div class="pf-pt">${titulo('Horario','El horario y las aulas fijas vienen de la universidad. Aquí puedes cancelar, reponer o cambiar el aula de un día.',abiertas().length?botonesClase():'','horario')}</div>`
 +(m.length?`<section class="pf-sem">${semanaCon(m,g=>'prof-materia-'+g.id,(g,aula)=>[repetida(g)&&g.cod,g.cerrado?'Cerrada':aula].filter(Boolean).join(', '))}</section>`:vacio('Todavía no tienes materias asignadas','','horario'))
 +(cambios?sec('Cambios en tus clases',cambios,'','','horario'):'')
 +`<div class="pf-fechas" id="pf-fechas" tabindex="-1">${sec('Fechas del semestre',px.length?listaFechas(px):'<p class="m">No quedan fechas por delante.</p>','','','calendario')}</div>`};

/* Promedio del grupo, una barra por asignación. Sin nada publicado no hay barras: basta una frase que lo diga */
const notasGrupo=g=>{const l=tareas(g).filter(t=>t.w>0);return `<div class="sh">${db('avance',40)}<h2>Promedio del grupo</h2></div>${l.some(t=>media(g,t)!=null)?renglones(g,null):`<p class="m">${!tareas(g).length?'Todavía no hay asignaciones. Aquí verás el promedio del grupo en cada una.':'Todavía no hay promedios. Los verás aquí cuando publiques notas.'}</p>`}`};

/* Materia: notas. La tabla es la vista general; las notas se escriben en Calificar */
const txtPub=n=>n?`Publicar ${pl(n,'nota','notas')}`:'Publicar notas';
const promedio=(g,s)=>{const p=calc(g,s).prom,br=tareas(g).some(t=>borrador(t.id,s)!=null),pb=br?calc(g,s,t=>borrador(t.id,s)??pub(t.id,s)).prom:null;
 return `${p==null?'<span class="m">Sin notas</span>':`<b class="n">${f1(p)}</b> ${LT(p)}`}${pb!=null?`<small>Con borrador ${f1(pb)}</small>`:''}`};
const sinPlanAun=g=>vacio('Primero publica el plan del curso',`<p>Las notas se ponen cuando el plan está publicado.</p>${g.cerrado?'':`<button class="btn p" data-a="abrir" data-id="${g.id}|plan">Ir al plan del curso</button>`}`,'ponderacion');
/* Letra grande y nota pequeña; NP y EX van con su sigla */
const marcaNota=v=>MARCA[v]?`<b class="pf-sg">${v}</b>`:`${LT(v)}<small class="n">${f1(v)}</small>`;
const celda=(g,t,s)=>{const v=pub(t.id,s),d=borrador(t.id,s),id=`pf-n-${t.id}-${s}`,de=`${usr(s).n}, ${t.n}: `;
 if(v!=null){const rv=revPend(t.id,s);return `<td><button class="pf-cel pf-pub ${rv?'pf-rev':''}" id="${id}" data-a="corregir" data-id="${t.id}|${s}" title="${rv?'Pide revisión de esta nota':'Corregir'}" aria-label="${esc(`${de}${leer(v)}. ${rv?'Pide revisión. ':''}Corregir`)}">${marcaNota(v)}</button>${rv?`<small class="pf-pide">${ic('globo')}Revisión</small>`:''}</td>`}
 if(g.cerrado)return '<td class="m">Sin nota</td>';
 if(d!=null)return `<td><button class="pf-cel pf-br" id="${id}" data-a="calificar" data-id="${t.id}|${s}" aria-label="${esc(`${de}borrador ${leer(d)}. Abrir en Calificar`)}">${marcaNota(d)}</button><small>Borrador</small></td>`;
 return `<td><button class="pf-cel pf-vac" id="${id}" data-a="calificar" data-id="${t.id}|${s}" aria-label="${esc(`${de}sin nota. Calificar`)}"><span aria-hidden="true">–</span></button></td>`};
const bandaAcum=g=>sem8(g)?`<div class="pf-banda"><div><b>Toca publicar las notas acumuladas</b><p>Ya pasó la semana 8: cada estudiante recibe lo que lleva.</p></div><button class="btn p" id="pf-acum" data-a="acumulado" data-id="${g.id}">Publicar notas acumuladas</button></div>`:g.acum?`<p class="m pf-acum">Notas acumuladas publicadas el ${fechaLarga(g.acum)}.</p>`:'';
const pNotas=g=>{const l=tareas(g),marco=(cuerpo,frase='')=>pagina('Notas',cuerpo,'',frase,'notas');
 if(!publicado(g))return marco(sinPlanAun(g));
 if(!l.length)return marco(vacio('Todavía no hay asignaciones',g.cerrado?'':'<p>Agrégalas en Plan del curso.</p>','notas'));
 if(!g.list.length)return marco(vacio('Todavía no hay estudiantes','<p>Matricúlalos en Estudiantes.</p>','estudiantes'));
 return marco(`${bandaAcum(g)}<div class="tw pf-tw"><table class="pf-notas"><thead><tr><th scope="col">Estudiante</th>${l.map(t=>`<th scope="col"><button class="pf-col" id="pf-col-${t.id}" data-a="calificar" data-id="${t.id}" title="Calificar ${esc(t.n)}"><b>${esc(t.n)}</b><small>${fmt(aplica(t))}, vale ${f1(t.w)} %</small></button></th>`).join('')}<th scope="col" class="r">Promedio</th></tr></thead><tbody>${g.list.map(s=>`<tr><th scope="row">${quien(g,s,esc(usr(s).ced))}</th>${l.map(t=>celda(g,t,s)).join('')}<td class="r" id="pf-p-${s}">${promedio(g,s)}</td></tr>`).join('')}</tbody></table></div>
 <div class="pf-ley m"><span><i class="pf-l-pub"></i>Publicada: tócala para corregirla</span>${g.cerrado?'':'<span><i class="pf-l-dr"></i>Borrador: solo lo ves tú</span>'}${revisPend(g).length?'<span><i class="pf-l-rev"></i>Revisión: el estudiante pide que mires la nota</span>':''}<span>NP: no presentó, cuenta como 0</span><span>EX: exento, no cuenta en el promedio</span></div>`,g.cerrado?'':'Toca el nombre de una asignación para calificarla.')};

/* Calificar una asignación */
const notaGrande=v=>v==null?'<span class="m">Sin nota</span>':MARCA[v]?`<b class="pf-sg">${v}</b><small>${MARCA[v]}</small>`:`${LT(v)}<b class="n">${f1(v)}</b><small>sobre 100</small>`;
const totalDe=(t,d)=>{const sin=t.rub.filter((_,i)=>d?.cr?.[i]==null).length;return d?.pts!=null?`Total <b class="n">${f1(d.pts)}</b> de ${f1(t.max)}`:sin<t.rub.length?`${sin===1?'Falta':'Faltan'} ${pl(sin,'criterio','criterios')}`:`Total <b class="n">–</b> de ${f1(t.max)}`};
const campoPts=(t,s,d)=>{const u=usr(s),campo=(rotulo,max,id,col,tipo,valor,nombre)=>`<label class="pf-cr"><span>${rotulo} <small>de ${f1(max)}</small></span><input class="n" id="${id}" data-in="${tipo}" data-s="${s}" data-col="${col}" data-max="${max}" inputmode="decimal" autocomplete="off" maxlength="6" value="${valor??''}" aria-label="${esc(`${nombre}, de ${f1(max)}, ${u.n}`)}"></label>`;
 if(!t.rub)return `<div class="pf-cl-p">${campo('Puntos',t.max,'pf-pt-'+s,'p','pts',d?.pts,'Puntos')}</div>`;
 return `<div class="pf-cl-p pf-cl-rub">${t.rub.map((c,i)=>campo(esc(c.n),c.p,`pf-c${i}-${s}`,'c'+i,'crit',d?.cr?.[i],c.n)).join('')}<p class="pf-suma" id="pf-tot-${s}">${totalDe(t,d)}</p></div>`};
const filaCal=(g,t,s)=>{const u=usr(s),v=pub(t.id,s),d=detalle(t.id,s,v==null?'dr':'pub'),q=borrador(t.id,s),
  nom=`<div class="pf-cl-n">${quien(g,s,esc(conCorreo(s)!==u.n?u.m:u.ced))}${sinCalificacion(g,s)?tag(g.esp[s]?ESP[g.esp[s]]:'Sin calificación'):''}</div>`;
 if(v!=null||g.cerrado)return `<li class="pf-cl pf-cl-ya">${nom}<div class="pf-cl-p">${d?.pts!=null&&v!=null?`<p><b class="n">${f1(d.pts)}</b> de ${f1(t.max)} puntos</p>`:''}${d?.cr&&t.rub?`<small>${t.rub.map((c,i)=>`${esc(c.n)} ${f1(d.cr[i])}`).join(', ')}</small>`:''}</div><div class="pf-cl-r">${notaGrande(v)}</div><div class="pf-cl-m">${revPend(t.id,s)?tag('Pide revisión','B'):''}${v!=null?`<button class="btn" id="pf-cg-${s}" data-a="corregir" data-id="${t.id}|${s}" aria-label="${esc(`Corregir la nota de ${u.n}`)}">Corregir</button>`:''}</div>${v!=null&&d?.c?`<p class="pf-cl-c m">Comentario: ${esc(d.c)}</p>`:''}</li>`;
 return `<li class="pf-cl">${nom}${campoPts(t,s,d)}<div class="pf-cl-r" id="pf-r-${s}" aria-live="polite">${notaGrande(q)}</div><div class="pf-cl-m" role="group" aria-label="${esc(`Marcas de ${u.n}`)}">${['NP','EX'].map(m=>`<button class="pf-marca" id="pf-${m}-${s}" data-a="marcar" data-id="${s}|${m}" aria-pressed="${q===m}" title="${MARCA[m]}" aria-label="${esc(`${MARCA[m]}, ${u.n}`)}">${m}</button>`).join('')}</div><label class="pf-cl-c"><span>Comentario (opcional)</span><input id="pf-co-${s}" data-in="coment" data-s="${s}" data-col="co" maxlength="300" autocomplete="off" value="${esc(d?.c??'')}" aria-label="${esc(`Comentario para ${u.n}`)}"></label></li>`};
const cuentaCal=(g,t)=>{const dr=g.list.filter(s=>borrador(t.id,s)!=null).length,p=g.list.filter(s=>pub(t.id,s)!=null).length;return{dr,p,sin:g.list.length-dr-p}};
const textoCuenta=c=>[c.p&&pl(c.p,'publicada','publicadas'),`${c.dr} en borrador`,`${c.sin} sin calificar`].filter(Boolean).join(', ');
/* El semestral se publica desde su fecha oficial; los borradores sí se guardan antes */
const antesDeFecha=t=>t.fin&&HOY<t.d;
const pieCal=(g,t)=>{const c=cuentaCal(g,t),no=antesDeFecha(t);
 return `<p class="err" id="pf-er" role="alert" hidden></p><div class="pf-pie"><p class="m" id="pf-cuenta" aria-live="polite">${textoCuenta(c)}</p>${no?`<p class="m">El semestral se puede publicar desde el ${fechaLarga(t.d)}. Los borradores se guardan.</p>`:''}<button class="btn p" id="pf-pubt" data-a="publicar" ${!c.dr||no?'disabled':''}>${no?`Publicar desde el ${fmt(t.d)}`:txtPub(c.dr)}</button></div>`};
/* La asistencia como nota se calcula sola: el porcentaje de horas sin ausencias sin justificar */
const notaAsis=(g,s)=>r1(100-asistencia(g,s).aus);
const calAsis=(g,t)=>{const desde=ultimaClase(g),listo=HOY>=desde,l=faltantes(g,t);
 return `<ul class="li">${g.list.map(s=>{const v=pub(t.id,s);return `<li class="pf-fila"><div class="g">${quien(g,s,txtAus(asistencia(g,s)))}</div><div class="pf-cl-r">${notaGrande(v??notaAsis(g,s))}</div>${v!=null?`<button class="btn" data-a="corregir" data-id="${t.id}|${s}">Corregir</button>`:''}</li>`}).join('')}</ul>${g.cerrado?'':`<div class="pf-pie"><p class="m">${listo?pl(l.length,'nota por publicar','notas por publicar'):`Se puede publicar desde la última clase, el ${fechaLarga(desde)}.`}</p><button class="btn p" id="pf-pubt" data-a="publicar" ${listo&&l.length?'':'disabled'}>${listo?txtPub(l.length):`Publicar desde el ${fmt(desde)}`}</button></div>`}`};
const vCalificar=id=>{const t=tarea(id),g=t&&grp(t.g);
 if(!g||g.prof!==yo())return vacio('Esta asignación no está a tu cargo','<p><a class="lnk" href="#prof-inicio">Volver al inicio</a></p>');
 const l=tareas(g),i=l.indexOf(t),sin=g.list.filter(s=>pub(id,s)==null&&borrador(id,s)==null).length,editable=!g.cerrado&&publicado(g)&&!esAsis(t);
 const paso=(o,rotulo,clave)=>`<button class="btn" id="pf-${clave}" data-a="calificar" data-id="${o?.id??''}" ${o?'':'disabled'}>${rotulo}</button>`;
 const cabecera=`<div class="pf-mh">${ico(g)}<div class="pf-mhd"><h1>${esc(t.n)}</h1><p>${esc(mat(g).n)}, grupo ${esc(g.cod)}. ${mayus(fechaTarea(t))}. Vale ${f1(t.w)} %.</p><p class="m">${esc(puntosDe(t))}</p></div>
  <div class="ac"><a class="btn" href="#prof-materia-${g.id}-notas">Todas las notas</a></div>
  <nav class="pf-nav" aria-label="Otras asignaciones">${paso(l[i-1],ic('izq')+'Anterior','ant')}<span class="m">${i+1} de ${l.length}</span>${paso(l[i+1],'Siguiente'+ic('der'),'sig')}</nav></div>`;
 const cuerpo=!publicado(g)?sinPlanAun(g):!g.list.length?vacio('Todavía no hay estudiantes','<p>Matricúlalos en Estudiantes.</p>','estudiantes'):esAsis(t)?calAsis(g,t):`<ul class="pf-cls">${g.list.map(s=>filaCal(g,t,s)).join('')}</ul>${g.cerrado?'':pieCal(g,t)}`;
 const acciones=`<div class="ac">${editable&&sin&&t.d<HOY?`<button class="btn" id="pf-falt-NP" data-a="completar" data-id="${id}|NP">NP a quienes faltan</button><button class="btn" id="pf-falt-EX" data-a="completar" data-id="${id}|EX">EX a quienes faltan</button>`:''}${publicado(g)&&conPublicadas(t)&&puedeCorregir(g)?`<button class="btn" id="pf-grupo" data-a="grupo" data-id="${id}">Corrección de grupo</button>`:''}</div>`;
 return cabecera+sec('Calificar',cuerpo,acciones,editable?'Se guarda solo como borrador. Enter baja a la fila siguiente.':esAsis(t)?'Se calcula sola con la asistencia. Las justificadas y las tardanzas no restan.':'','notas')};

/* Materia: asistencia. Lo marcado vive en U.prof.lista['g|fecha'] hasta que se guarda */
const delDia=(g,f,s)=>U.prof.lista?.[g.id+'|'+f]?.[s]??S.asis[g.id+'|'+f]?.[s];
const cambiadas=(g,f)=>Object.keys(U.prof.lista?.[g.id+'|'+f]??{}).filter(s=>g.list.includes(s));
/* La elegida; si no, la de hoy, la pendiente más reciente o la última */
const fechaLista=g=>{const l=clases(g),x=U.prof.fecha?.[g.id];return l.includes(x)?x:l.includes(HOY)?HOY:l.findLast(f=>!S.asis[g.id+'|'+f])??l.at(-1)};
const fijaFecha=(g,f)=>(U.prof.fecha??={})[g.id]=f;
/* Si la marca vuelve a lo guardado, deja de ser un cambio */
const marcaAsis=(g,f,s,v)=>{const k=g.id+'|'+f,d=((U.prof.lista??={})[k]??={}),o=S.asis[k]?.[s],m=x=>x.e==='J'?(x.m??'').trim():'';if(o&&o.e===v.e&&m(o)===m(v))delete d[s];else d[s]=v;if(!Object.keys(d).length)delete U.prof.lista[k]};
const cuentaLista=(g,f)=>{const c={P:0,T:0,A:0,J:0,x:0};for(const s of g.list)c[delDia(g,f,s)?.e??'x']++;return[pl(c.P,'presente','presentes'),c.T&&pl(c.T,'tardanza','tardanzas'),pl(c.A,'ausente','ausentes'),c.J&&pl(c.J,'justificada','justificadas'),`${c.x} sin marcar`].filter(Boolean).join(', ')};
const filaLista=(g,f,s)=>{const v=delDia(g,f,s),u=usr(s);return `<li class="pf-al" data-s="${s}"><div class="g">${quien(g,s,esc(u.ced))}</div><div class="pf-est" role="group" aria-label="${esc(`Asistencia de ${conCorreo(s)}`)}">${Object.entries(ASIS).map(([k,n])=>`<button id="pf-as-${s}-${k}" data-a="asis" data-id="${s}" data-e="${k}" aria-pressed="${v?.e===k}">${n}</button>`).join('')}</div><label class="pf-mot" ${v?.e==='J'?'':'hidden'}><span>Motivo (opcional)</span><input id="pf-mo-${s}" data-in="motivo" data-s="${s}" maxlength="80" autocomplete="off" value="${esc(v?.m??'')}" aria-label="${esc(`Motivo (opcional) de ${conCorreo(s)}`)}"></label></li>`};
const pasarLista=g=>{const f=fechaLista(g),n=cambiadas(g,f).length;return pagina('Asistencia',`<div class="pf-lc"><label class="f">Clase<select id="pf-clase" data-ch="clase">${clases(g).reverse().map(x=>`<option value="${x}" ${x===f?'selected':''}>${x===HOY?`Hoy, ${diaDe(x)}`:mayus(diaDe(x))+(S.asis[g.id+'|'+x]?'':', sin lista')}</option>`).join('')}</select></label></div><ul class="li">${g.list.map(s=>filaLista(g,f,s)).join('')}</ul><p class="err" id="pf-lerr" role="alert" hidden></p><div class="pf-pie"><p class="m" id="pf-cuenta" aria-live="polite">${cuentaLista(g,f)}</p><p id="pf-sinG" role="status" ${n?'':'hidden'}>Cambios sin guardar</p><button class="btn p" id="pf-guardar" data-a="guardarLista" ${n?'':'disabled'}>Guardar lista</button></div>`,'<button class="btn" id="pf-todos" data-a="faltantesPresentes">Marcar presentes a los que faltan</button>','','asistencia')};
/* Cambian las marcas sin repintar, para no perder el foco ni la posición */
const pintaFila=(g,f,s)=>{const li=$(`#main .pf-al[data-s="${s}"]`),v=delDia(g,f,s);for(const b of li.querySelectorAll('.pf-est button'))b.setAttribute('aria-pressed',b.dataset.e===v?.e);li.querySelector('.pf-mot').hidden=v?.e!=='J';if(v?.e==='J')li.querySelector('.pf-mot input').value=v.m??''};
const pintaPie=(g,f)=>{const n=cambiadas(g,f).length;$('#pf-cuenta').textContent=cuentaLista(g,f);$('#pf-guardar').disabled=!n;$('#pf-sinG').hidden=!n;$('#pf-lerr').hidden=true};
const tira=(g,s)=>{const l=clases(g),a=asistencia(g,s),sin=l.length-a.total;return `<div class="pf-tira" role="img" aria-label="${esc(`${pl(l.length,'clase','clases')}: ${cuentaAsis(a)}${sin?`, ${sin} sin registro`:''}`)}">${l.map(f=>{const e=S.asis[g.id+'|'+f]?.[s]?.e;return `<i ${e?`data-e="${e}"`:''} title="${diaCorto(f)}: ${e?ASIS[e]:'Sin registro'}">${e&&e!=='P'?e:''}</i>`}).join('')}</div>`};
/* primero: cuando no hay lista que pasar, el resumen encabeza la página */
const resumenAsis=(g,primero)=>(primero?pagina:sec)(primero?'Asistencia':'Resumen',`<div class="pf-ra"><table class="pf-rt"><thead><tr><th scope="col">Estudiante</th><th scope="col">Clases</th><th scope="col" class="r">Sin justificar, límite 15 %</th><th scope="col" class="r">Ausencias</th><th scope="col" class="r">Tardanzas</th></tr></thead><tbody>${g.list.map(s=>{const a=asistencia(g,s),n=nivelAus(a.aus);return `<tr><th scope="row">${quien(g,s)}</th><td class="pf-rc">${tira(g,s)}</td><td class="pf-rp r">${n?tag(...AUS[n])+' ':''}<span><b class="n">${f1(a.h)} h</b> de ausencia, ${f1(a.aus)} %</span></td><td class="pf-ru r n" data-l="Ausencias">${a.a}</td><td class="pf-rd r n" data-l="Tardanzas">${a.t}</td></tr>`}).join('')}</tbody></table></div><p class="pf-ley pf-lasis m" aria-hidden="true">${Object.entries(ASIS).map(([k,n])=>`<span><i data-e="${k}">${k==='P'?'':k}</i>${n}</span>`).join('')}<span><i></i>Sin registro</span></p>`,'',`Se cuentan las horas sin justificar sobre las ${f1(horasTotal(g))} horas del curso. Las tardanzas solo se registran. Más del 15 % baja una letra; con un tercio no hay calificación.`,'avance');
const pAsistencia=g=>{const clasesSec=g.cerrado?'':sec('Clases y aulas',listaCambios([g],true)||'<p class="m">No hay clases canceladas ni cambios de aula.</p>',botonesClase(g.id),'','horario'),
  vacia=(t,p)=>pagina('Asistencia',vacio(t,p,'asistencia'),'','','asistencia');
 return `<div class="pf-pila">${!g.list.length?vacia('Todavía no hay estudiantes','<p>Matricúlalos en Estudiantes.</p>'):!clases(g).length?vacia('Todavía no hay clases','<p>Aparecen según el horario del grupo.</p>'):g.cerrado?resumenAsis(g,true):pasarLista(g)+resumenAsis(g)}${clasesSec}</div>`};
/* Guarda la lista. Corregir una de un día anterior pide motivo */
const guardaLista=(g,f,motivo)=>{const k=g.id+'|'+f,antes=S.asis[k],m=mat(g).n,nueva={...antes};
 for(const s of cambiadas(g,f)){const v=U.prof.lista[k][s],a=antes?.[s]?.e,x=v.m?.trim();nueva[s]=v.e==='J'&&x?{e:'J',m:x}:{e:v.e};
  if(a!==v.e&&(a==='A'||v.e==='A'))avisar(s,a?`Corrigieron tu asistencia en ${m} del ${fmt(f)}: ${ASIS[v.e]}`:`Tienes una ausencia en ${m}, ${fmt(f)}`,`est-materia-${g.id}-asis`)}
 S.asis[k]=nueva;delete U.prof.lista[k];fijaFecha(g,f);anota(`${antes?'corrigió la':'pasó'} lista en ${m}, ${fmt(f)}${motivo?`: ${motivo}`:''}`);di(`${antes?'Corregiste':'Guardaste'} la lista del ${fmt(f)}`)};

/* Cancelar, reponer y cambiar el aula. Se cancelan clases sin lista guardada: las que vienen o las pasadas sin lista */
const cancelables=g=>[...new Set([...sinListaDe(g),...diasCon(g,HOY,ultima(g))])].filter(f=>!S.asis[g.id+'|'+f]&&turnos(g,f).length).sort();
const porVenir=g=>diasCon(g,HOY,ultima(g));
const opcionesFecha=(l,sel)=>l.map(f=>`<option value="${f}" ${f===sel?'selected':''}>${mayus(diaDe(f))}${f===HOY?', hoy':''}</option>`).join('');
const opcionesGrupo=(l,g)=>l.map(o=>`<option value="${o.id}" ${o===g?'selected':''}>${esc(mat(o).n)}, grupo ${esc(o.cod)}</option>`).join('');
const elegirGrupo=(l,g,fijo,cambio)=>fijo?`<p><b>${esc(nombreG(g))}</b></p><input type="hidden" name="g" value="${g.id}">`:`<label class="f">Materia<select name="g" id="pf-dg" data-ch="${cambio}">${opcionesGrupo(l,g)}</select></label>`;
const camposRepo=(g,ini)=>`<div class="g2"><label class="f">Día de la reposición<input type="date" name="rf" id="pf-rf" data-ch="repo" min="${HOY}" max="${ultima(g)}"></label><label class="f">Empieza a las<select name="rh" id="pf-rh" data-ch="repo">${HORAS.map(h=>`<option value="${h}" ${h===ini?'selected':''}>${hora(h)}</option>`).join('')}</select></label></div><label class="f">Aula libre<select name="ra" id="pf-ra" data-ch="repo"><option value="">Elige primero el día</option></select></label><p class="pf-fer" id="pf-rmsg" role="status"></p>`;
/* Revisa día, hora y aula de una reposición. Devuelve las aulas libres y el motivo si no se puede */
const revisaRepo=(g,dur,f,ini,aula)=>{const fin=ini+dur,libres=f?aulas().filter(a=>aulaLibre(a,f,ini,fin,g)):[];
 const err=!f?'Elige el día de la reposición.':f<HOY?'Ese día ya pasó.':f>ultima(g)?`La última clase del curso es el ${fechaLarga(ultima(g))}.`:sinClases(f)?`Ese día no hay clases: ${sinClases(f).n}.`:dt(f).getDay()===0?'Los domingos no hay clases.':fin>22?'La clase terminaría después de las 22:00.':impideClase(g,f,ini,fin)||(!libres.length?'No hay aulas libres a esa hora.':aula&&!libres.includes(aula)?'Esa aula está ocupada a esa hora.':'');
 return{err,libres,fin}};
const duraDe=(g,f)=>duracion(horarioEn(g,f))||horasClase(g,f);
/* Al cambiar día u hora, se rehace la lista de aulas libres */
const pintaRepo=()=>{const f=$('#dlg form'),g=propio(f.elements.g.value),fecha=f.elements.f.value,dia=f.elements.rf.value,sel=f.elements.ra;if(!g)return;
 const r=revisaRepo(g,duraDe(g,fecha),dia,+f.elements.rh.value),antes=sel.value,propia=r.libres.includes(antes)?antes:r.libres.includes(g.aula)?g.aula:r.libres[0];
 sel.innerHTML=r.libres.map(a=>`<option ${a===propia?'selected':''}>${esc(a)}</option>`).join('')||'<option value="">Sin aulas libres</option>';
 $('#pf-rmsg').textContent=dia?r.err:''};
const cancela=(g,f,motivo)=>{const k=g.id+'|'+f;S.canc[k]={motivo};S.repo=S.repo.filter(r=>!(r.g===g.id&&r.f===f));delete S.aulaDia[k];delete U.prof.lista?.[k];
 avisaGrupo(g,`Se canceló la clase de ${mat(g).n} del ${diaDe(f)}: ${motivo}`);anota(`canceló la clase de ${mat(g).n} del ${fmt(f)}: ${motivo}`)};
const repone=(g,de,r)=>{S.repo.push({id:'k'+ ++S.seq,g:g.id,de,...r});avisaGrupo(g,`Reposición de ${mat(g).n}: ${textoRepo(r)}`);anota(`programó la reposición de ${mat(g).n} el ${fmt(r.f)}`)};
const aulasEn=(g,f)=>aulas().filter(a=>turnos(g,f).every(x=>aulaLibre(a,f,x[1],x[2],g)));
const opcionesAula=(g,f)=>{const cur=aulaDe(g,f,turnos(g,f)[0]);return aulasEn(g,f).map(a=>`<option ${a===cur?'selected':''}>${esc(a)}</option>`).join('')};

/* Materia: avisos al grupo. Cada uno dice quién falta por leerlo */
const pAvisos=g=>{const l=S.comun.filter(c=>c.g===g.id);
 return pagina('Avisos',l.length?`<ul class="li pf-avisos">${l.map(c=>{const d=c.para?[c.para]:g.list,sin=d.filter(s=>!c.leido.includes(s));return `<li><div class="g"><b>${esc(c.t)}</b><p class="pf-txt">${esc(c.x)}</p><small>${completa(c.f)}. ${c.para?`Para ${esc(conCorreo(c.para))}`:'Todo el grupo'}. Leído por ${d.length-sin.length} de ${d.length}</small><small>${sin.length?`Falta por leerlo: ${sin.map(s=>esc(conCorreo(s))).join(', ')}`:'Ya lo leyeron todos'}</small></div>${g.cerrado?'':`<button class="btn g del" id="pf-bo-${c.id}" data-a="borrarAviso" data-id="${c.id}" aria-label="${esc(`Eliminar el aviso ${c.t}`)}">Eliminar</button>`}</li>`}).join('')}</ul>`:vacio('Sin avisos',g.cerrado?'':'<p>Escribe al grupo o a una sola persona.</p>','avisos'),g.cerrado?'':`<button class="btn p" id="pf-avisar" data-a="nuevoAviso" ${g.list.length?'':'disabled'}>${ic('mas')}Nuevo aviso</button>`,'','avisos')};
/* Aviso al grupo o privado (para): queda en la materia y avisa a quien corresponda. Devuelve el error del formulario, o nada */
const enviarAviso=(g,para,d,f)=>{const asunto=d.t.trim(),x=d.x.trim(),m=mat(g).n,mal=(k,e)=>{f.elements[k].setAttribute('aria-invalid','true');f.elements[k].focus();return e};
 for(const e of f.elements)e.removeAttribute('aria-invalid');
 if(!asunto)return mal('t','Escribe el asunto.');
 if(!x)return mal('x','Escribe el mensaje.');
 const c={id:'n'+ ++S.seq,g:g.id,para,t:asunto,x,f:HOY,prof:yo(),leido:[]},dest=para?[para]:g.list;S.comun.unshift(c);
 for(const a of dest)avisar(a,`Aviso de ${m}: ${asunto}`,`est-materia-${g.id}-avisos`,{c:c.id});
 anota(para?`envió un aviso a ${usr(para).n} en ${m}`:`envió un aviso al grupo de ${m}`);di(S.periodo.avisos?`Aviso enviado a ${pl(dest.length,'estudiante','estudiantes')}`:'Aviso guardado en la materia. Las notificaciones están apagadas')};
const redactar=(g,s='')=>{if(!g.list.length)return;
 pedir(cab('avisos','Nuevo aviso'),`<label class="f">Para<select name="para" id="pf-ap"><option value="">Todo el grupo</option>${g.list.map(x=>`<option value="${x}" ${x===s?'selected':''}>${esc(conCorreo(x))}</option>`).join('')}</select></label><label class="f">Asunto<input name="t" id="pf-at" maxlength="80" autocomplete="off"></label><label class="f">Mensaje<textarea name="x" id="pf-ax" maxlength="600" rows="5"></textarea></label><p class="m">Después de enviarlo no se puede editar.</p>`,'Enviar aviso',(d,f)=>enviarAviso(g,d.para||null,d,f))};

/* Ficha de un estudiante, sobre la materia en la que se abrió */
const ficha=(g,s)=>{const u=usr(s),r=resumenDe(g,s),a=asistencia(g,s),n=nivelAus(a.aus),l=tareas(g),cs=S.corr.filter(c=>c.s===s&&tarea(c.t)?.g===g.id),
 faltas=clases(g).reverse().map(f=>({f,r:S.asis[g.id+'|'+f]?.[s]})).filter(x=>x.r&&x.r.e!=='P'),
 /* Las barras no muestran borradores ni asignaciones sin peso */
 fuera=l.filter(t=>!t.w||borrador(t.id,s)!=null),
 nota=t=>{const v=pub(t.id,s),d=borrador(t.id,s);return v!=null?MARCA[v]??`<b class="n">${f1(v)}</b> ${LT(v)}`:d!=null?`<span class="pf-bdr">Borrador ${leer(d)}</span>`:'<span class="m">Pendiente</span>'};
 panel(cab('estudiantes',esc(u.n)),`${esc(mat(g).n)}, grupo ${esc(g.cod)}`,`<dl><dt>Correo</dt><dd>${esc(u.m)}</dd><dt>Cédula</dt><dd>${esc(u.ced)}</dd><dt>Carrera</dt><dd>${esc(u.car)}</dd></dl>
 <div class="pf-fp co" style="${co(g)}">${r.p==null?'':`<span>${g.cerrado?'Nota final':'Promedio'}</span><b class="n">${f1(r.p)}</b> ${chipL(r.l)}`}${estado(g,s)}</div>
 ${renglones(g,s,{fijo:true})}
 ${!l.length?'<p class="m">Todavía no hay asignaciones.</p>':fuera.length?`<div><h3>${fuera.some(t=>!t.w)?'Borradores y asignaciones sin peso':'Borradores, solo los ves tú'}</h3><ul class="li">${fuera.map(t=>`<li><div class="g"><b>${esc(t.n)}</b><small>Vale ${f1(t.w)} %, ${fmt(t.d)}</small></div><span class="r">${nota(t)}</span></li>`).join('')}</ul></div>`:''}
 <div><h3>Asistencia</h3><p>${txtAus(a)} ${n?tag(...AUS[n]):''}</p>${a.total?`<p class="m">${cuentaAsis(a)}</p>${faltas.length?`<ul class="li">${faltas.map(({f,r})=>`<li><div class="g"><b>${mayus(diaCorto(f))}</b>${r.m?`<small>${esc(r.m)}</small>`:''}</div>${tag(ASIS[r.e],ASIS_K[r.e])}</li>`).join('')}</ul>`:''}`:'<p class="m">Todavía no hay registro.</p>'}</div>
 ${cs.length?`<div><h3>Correcciones</h3><ul class="li">${cs.map(c=>`<li><div class="g"><b>${esc(tarea(c.t).n)}: de ${leer(c.de)} a ${leer(c.a)}</b><small>${esc(c.motivo)}</small></div></li>`).join('')}</ul></div>`:''}
 <div class="act">${g.cerrado?'':`<button class="btn" data-a="escribir" data-id="${g.id}|${s}">Escribirle</button>`}<button class="btn p" data-a="verNotas" data-id="${g.id}|${s}">Ver notas</button></div>`,'pf-ficha')};

/* Cómo le fue al grupo: cuántos aprobaron y quiénes hay en cada letra. Solo notas publicadas; NP no aprueba y EX no cuenta.
   Hasta 12 notas van los nombres; con más, una barra por letra con la cantidad escrita */
const reparto=(g,t)=>{const v=g.list.map(s=>[s,pub(t.id,s)]),l=v.filter(x=>typeof x[1]==='number').sort((a,b)=>b[1]-a[1]),n=l.map(x=>x[1]),np=v.filter(x=>x[1]==='NP').length,ex=v.filter(x=>x[1]==='EX').length,
 tot=n.length+np,ok=n.filter(x=>entero(x)>=minimo(g)).length,tit='<h3>Cómo le fue al grupo</h3>',
 aparte=(np?`<p>No presentó: <b class="n">${np}</b></p>`:'')+(ex?`<p>Exento: <b class="n">${ex}</b> <span class="m">(no cuenta)</span></p>`:'');
 if(!tot)return `<div class="pf-como">${tit}<p class="m">Todavía no hay notas publicadas${ex?' que cuenten':''}.</p>${aparte}</div>`;
 const quienes=x=>!x.length?'<span class="m">Nadie</span>'
  :n.length>12?`<span class="pf-cant"><span class="rn-b" aria-hidden="true"><i style="--v:${x.length/n.length*100}"></i></span><span class="n">${pl(x.length,'estudiante','estudiantes')}</span></span>`
  :`<ul class="pf-fichas">${x.map(([s,nota])=>`<li>${esc(conCorreo(s))} <b class="n">${f1(nota)}</b></li>`).join('')}</ul>`;
 return `<div class="pf-como co" style="${co(g)}">${tit}<div><p class="pf-apr"><b class="n">${ok} de ${tot}</b> ${ok===1||tot===1?'aprobó':'aprobaron'}</p><p class="m">Se aprueba con ${minimo(g)} o más.</p></div>${n.length?`<ul class="pf-letras">${ESCALA.map(([k,,,nom])=>`<li><span class="pf-let"><span class="L" style="--k:var(--${k});--kf:var(--${k}2)">${k}</span>${nom}</span>${quienes(l.filter(x=>letra(x[1])===k))}</li>`).join('')}</ul>`:''}${aparte}${n.length?`<dl class="pf-res">${[['Promedio',f1(n.reduce((a,x)=>a+x,0)/n.length)],['Más alta',f1(Math.max(...n))],['Más baja',f1(Math.min(...n))]].map(([k,x])=>`<div><dt>${k}</dt><dd class="n">${x}</dd></div>`).join('')}</dl>`:''}</div>`};

/* Materia: estudiantes */
const resultados=(g,q)=>{const x=q.trim().toLowerCase();
 if(x.length<3)return x?'<p class="m">Escribe al menos 3 caracteres.</p>':'';
 const l=S.users.filter(u=>u.r==='est'&&u.m.toLowerCase().includes(x));
 if(!l.length)return '<p>No hay una cuenta con ese correo. Las cuentas las crea la universidad.</p>';
 return `<ul class="li">${l.slice(0,6).map(u=>{const m=impide(g,u.id);return `<li class="pf-fila"><div class="g"><b>${esc(u.n)}</b><small>${esc(u.m)}</small><small>Cédula ${esc(u.ced)}, ${esc(u.car)}</small></div>${m?`<span class="m">${esc(m)}</span>`:`<button class="btn" id="pf-m-${u.id}" data-a="matricular" data-id="${u.id}" aria-label="${esc(`Matricular a ${u.n}, ${u.m}`)}">Matricular</button>`}</li>`}).join('')}</ul>${l.length>6?`<p class="m">Hay ${l.length} coincidencias. Escribe más del correo para acotar.</p>`:''}`};
/* Varios correos pegados de una vez: a quién se puede matricular y por qué no a los demás. El cupo cuenta a los de la misma tanda */
const tanda=(g,texto)=>{let antes=0;return[...new Set(texto.toLowerCase().split(/[\s,;]+/).filter(Boolean))].map(c=>{const u=S.users.find(u=>u.r==='est'&&u.m.toLowerCase()===c),no=u?impide(g,u.id,antes):'No hay una cuenta con ese correo';if(!no)antes++;return{c,u,no}})};
const vistaTanda=(g,texto)=>{const l=tanda(g,texto);return l.length?`<ul class="li">${l.map(x=>`<li><span class="pf-chk ${x.no?'err':'ok'}">${ic(x.no?'x':'ok')}</span><div class="g"><b>${esc(x.u?x.u.n:x.c)}</b>${x.u?`<small>${esc(x.u.m)}</small>`:''}<small>${x.no?`No se puede: ${esc(x.no.charAt(0).toLowerCase()+x.no.slice(1))}`:'Se puede matricular'}</small></div></li>`).join('')}</ul>`:''};
const txtTanda=n=>n?`Matricular a ${n}`:'Matricular';
const estado=(g,s)=>{if(g.cerrado){const f=final(g,s);return tag(f.m?f.txt:f.ok?'Aprueba':'No aprueba',f.m?'mut':f.ok?'A':'F')}return calc(g,s).prom==null?tag('Sin notas'):riesgo(g,s)?tag('Bajo el mínimo','F'):tag('Aprobando','A')};
/* Quien entra tarde: asignaciones ya vencidas que no pudo presentar */
const vencidasDe=(g,s)=>publicado(g)?tareas(g).filter(t=>!t.fin&&!esAsis(t)&&t.d<HOY&&pub(t.id,s)==null&&borrador(t.id,s)==null):[];
const tardio=g=>{const x=U.prof.tarde;if(!x||x.g!==g.id||g.cerrado)return'';const l=x.s.filter(s=>g.list.includes(s)&&vencidasDe(g,s).length);if(!l.length)return'';
 return `<div class="pf-tarde" role="status"><div><b>${l.length===1?`${esc(usr(l[0]).n)} entró`:`${l.length} estudiantes entraron`} cuando ya habían pasado asignaciones</b><p>${vencidasDe(g,l[0]).map(t=>`${esc(t.n)} (vale ${f1(t.w)} %)`).join(', ')}. Con la exención, no cuentan en su promedio.</p></div><div class="ac"><button class="btn p" data-a="exentarTarde">Exentar</button><button class="btn" data-a="dejarTarde">Dejar pendientes</button></div></div>`};
const pEstudiantes=g=>{const q=U.prof.q?.[g.id]??'',v=U.prof.v?.[g.id]??'',ayuda=g.cerrado?[]:necesitan([g]),tarde=HOY>limiteRetiro(g),si=tanda(g,v).filter(x=>!x.no).length;
 const buscador=g.cerrado?'':`<div class="pf-alta"><div class="pf-busca"><h3>Matricular estudiante</h3><p class="m">Busca por correo: hay estudiantes con el mismo nombre.</p><input type="search" id="pf-buscar" data-in="buscar" inputmode="email" autocomplete="off" spellcheck="false" aria-label="Correo del estudiante" placeholder="Correo, por ejemplo ana.gomez" value="${esc(q)}"><div id="pf-res" aria-live="polite">${resultados(g,q)}</div></div>
  <div class="pf-busca"><h3>Matricular varios a la vez</h3><label class="f">Correos separados por coma, espacio o renglón<textarea id="pf-varios" data-in="varios" rows="3" spellcheck="false" autocomplete="off">${esc(v)}</textarea></label><div id="pf-vp" aria-live="polite">${vistaTanda(g,v)}</div><div class="ac"><button class="btn p" id="pf-vm" data-a="matricularVarios" ${si?'':'disabled'}>${txtTanda(si)}</button></div></div></div>`;
 const aviso=g.cerrado?'':`<p class="m pf-limite">${tarde?`La fecha límite para retirar fue el ${completa(limiteRetiro(g))}: ya no se pueden anotar retiros.`:`Los retiros se pueden anotar hasta el ${completa(limiteRetiro(g))}.`}</p>`;
 const lista=g.list.length?`<div class="tw"><table class="pf-lista"><thead><tr><th>Nombre</th><th>Correo</th><th>Cédula</th><th class="r">${g.cerrado?'Nota final':'Promedio'}</th><th>Estado</th>${g.cerrado?'':'<th><span class="pf-sr">Acciones</span></th>'}</tr></thead><tbody>${g.list.map(s=>{const u=usr(s),r=resumenDe(g,s);return `<tr><th scope="row" class="pf-c-n">${quien(g,s)}</th><td class="pf-c-m">${esc(u.m)}</td><td class="pf-c-c n">${esc(u.ced)}</td><td class="pf-c-p r">${r.p==null?'':`<b class="n">${f1(r.p)}</b> ${chipL(r.l)}`}</td><td class="pf-c-e">${estado(g,s)}</td>${g.cerrado?'':`<td class="pf-c-a r"><button class="btn g del" id="pf-r-${s}" data-a="retirar" data-id="${s}" ${tarde?'disabled title="Ya pasó la fecha límite de retiro"':''} aria-label="${esc(`Anotar el retiro de ${u.n}, ${u.m}`)}">Anotar retiro (R)</button></td>`}</tr>`}).join('')}</tbody></table></div>`:vacio('La lista está vacía','<p>Busca por correo para matricular al primer estudiante.</p>','estudiantes');
 const retirados=g.ret.length?`<div class="pf-ret"><h3>Retirados</h3><ul class="li">${g.ret.map(r=>{const u=usr(r.s);return `<li class="pf-fila"><span class="pf-R" title="Retirado">R</span><div class="g"><b>${esc(u.n)}</b><small>${esc(u.m)}</small><small>${completa(r.f)}. ${esc(r.motivo)}</small></div>${g.cerrado?'':`<button class="btn" id="pf-nr-${r.s}" data-a="noRetiro" data-id="${r.s}" aria-label="${esc(`Deshacer el retiro de ${u.n}`)}">Deshacer retiro</button>`}</li>`}).join('')}</ul></div>`:'';
 const acciones=`<div class="ac">${!g.cerrado&&g.cupo<g.tope?'<button class="btn" id="pf-cupo" data-a="ampliar">Ampliar cupo</button>':''}<button class="btn" id="pf-copiar" data-a="copiar" ${g.list.length?'':'disabled'}>${ic('archivo')}Copiar lista</button></div>`;
 return pagina('Estudiantes',(ayuda.length?secAyuda(ayuda,true):'')+buscador+tardio(g)+aviso+lista+retirados,acciones,`${g.list.length} de ${g.cupo} cupos ocupados.`,'estudiantes')};

/* Materia: plan del curso. En borrador se arma; publicado, los pesos quedan fijos y solo cambian con «Ajustar pesos» */
const deCat=(g,c)=>tareas(g).filter(t=>t.cat===c.id),libre=c=>c.tipo!=='final'&&c.tipo!=='asis',admiten=g=>g.plan.cats.filter(libre);
const botonTarea=(a,t,texto,mas='')=>`<button class="btn ${mas}" id="pf-${a}-${t.id}" data-a="${a}" data-id="${t.id}" aria-label="${esc(`${texto}: ${t.n}`)}">${texto}</button>`;
const filaPlan=(g,t)=>{const c=catDe(t),fija=!libre(c),notas=conNotas(t);
 return `<li class="pf-pt-f"><div class="g"><b>${esc(t.n)}</b>${t.t?`<small>${esc(t.t)}</small>`:''}<small>${esAsis(t)?'Se pone desde la última clase, el '+fechaLarga(ultimaClase(g)):mayus(fechaTarea(t))}. ${esc(puntosDe(t))}</small></div><b class="n pf-vale">${f1(t.w)} %</b>${g.cerrado?'':`<div class="ac">${esAsis(t)?'':botonTarea('editarTarea',t,'Editar')+(notas?'':botonTarea('mover',t,t.fin?'Fecha adelantada':'Mover fecha'))}${fija?'':`<button class="btn g del" data-a="eliminar" data-id="${t.id}" ${notas?'disabled title="Tiene notas: no se puede borrar"':''} aria-label="${esc(`Borrar ${t.n}${notas?', tiene notas':''}`)}">Borrar</button>`}</div>`}</li>`};
const tarjetaCat=(g,c)=>{const l=deCat(g,c),cada=c.w/(l.length+1),borr=!publicado(g);
 const pie=g.cerrado?'':`<div class="pf-cat-p">${libre(c)?`<button class="btn" id="pf-mas-${c.id}" data-a="nuevaEn" data-id="${c.id}" aria-label="${esc(`Agregar asignación en ${c.n}`)}">${ic('mas')}Agregar asignación</button><small>${l.length?`Si agregas otra, cada una valdrá ${f1(cada)} %`:`La primera valdrá ${f1(c.w)} %`}</small>`:`<small>${c.tipo==='final'?'El semestral es una sola asignación.':'La nota se calcula sola con la asistencia.'}</small>`}${borr?`<span class="ac"><button class="btn q" id="pf-ec-${c.id}" data-a="editarCat" data-id="${c.id}" aria-label="${esc(`Editar la categoría ${c.n}`)}">Editar categoría</button><button class="btn g del" data-a="eliminarCat" data-id="${c.id}" aria-label="${esc(`Borrar la categoría ${c.n}`)}">Borrar categoría</button></span>`:''}</div>`;
 return `<li class="pf-cat"><div class="pf-cat-h"><div class="g"><h3>${esc(c.n)}</h3><small>${TIPOS_CAT[c.tipo]}, ${pl(l.length,'asignación','asignaciones')}</small></div><b class="n">${f1(c.w)} %</b></div>${l.length?`<ul>${l.map(t=>filaPlan(g,t)).join('')}</ul>`:'<p class="m">Todavía sin asignaciones.</p>'}${pie}</li>`};
const totalPlan=cats=>r2(cats.reduce((a,c)=>a+c.w,0));
const revisaPlan=g=>{const e=fallasPlan(g.plan.cats,tareas(g)),n=notasPlan(g.plan.cats,tareas(g));
 const fila=(x,k)=>`<li class="${k}">${ic(k==='err'?'x':'alerta')}<span>${esc(x)}</span></li>`;
 return `<div class="pf-chequeo"><h3>${e.length?'Falta para poder publicar':'El plan se puede publicar'}</h3>${e.length||n.length?`<ul>${e.map(x=>fila(x,'err')).join('')}${n.map(x=>fila(x,'av')).join('')}</ul>`:''}<div class="ac"><button class="btn p" id="pf-pplan" data-a="publicarPlan" ${e.length?'disabled':''}>Publicar plan</button></div></div>`};
const histPlan=g=>g.plan.hist.length?`<div class="pf-hist"><h3>Cambios de pesos</h3><ul class="li">${g.plan.hist.map(h=>`<li><div class="g"><b>${completa(h.f)}</b><small>${h.cambios.map(c=>`${esc(c.n)}: de ${f1(c.de)} % a ${f1(c.a)} %`).join('. ')}</small>${h.motivo?`<small>Motivo: ${esc(h.motivo)}</small>`:''}</div></li>`).join('')}</ul></div>`:'';
const pPlan=g=>{const cats=g.plan.cats,tot=totalPlan(cats),borr=!publicado(g),copiar=borr&&!g.cerrado&&fuentes(g).length;
 const acciones=g.cerrado?'':borr?`<div class="ac">${cats.length?'':'<button class="btn p" id="pf-plantilla" data-a="plantilla">Usar plantilla sugerida</button>'}${copiar?`<button class="btn" id="pf-cpb" data-a="copiarPlan">${ic('copiar')}Copiar de otro grupo</button>`:''}<button class="btn" id="pf-ncat" data-a="nuevaCat">${ic('mas')}Nueva categoría</button></div>`:'<button class="btn" id="pf-ajustar" data-a="ajustar">Ajustar pesos</button>';
 const frase=borr?'Está en borrador: el grupo todavía no lo ve y no se pueden poner notas.':`Publicado el ${fechaLarga(g.plan.pub)}. Los pesos están fijos.${!g.cerrado&&tareas(g).some(conNotas)?' Una asignación con notas no se puede mover ni borrar.':''}`;
 const vacia=vacio('El plan está vacío',g.cerrado?'':'<p>Usa la plantilla sugerida, copia el de otro grupo o crea la primera categoría.</p>','ponderacion');
 return pagina('Plan del curso',`${cats.length?`<p class="pf-total ${tot===100?'':'pf-mal'}" id="pf-total">Total <b class="n">${f1(tot)} %</b></p><ul class="pf-cats">${cats.map(c=>tarjetaCat(g,c)).join('')}</ul>`:vacia}${borr&&!g.cerrado&&cats.length?revisaPlan(g):''}${histPlan(g)}`,acciones,g.cerrado?'':frase,'ponderacion')};

/* El semestral y la asistencia traen su única asignación; la fecha del semestral es la oficial */
const ajustaCat=(g,c)=>{const l=S.tasks.filter(t=>t.g===g.id&&t.cat===c.id);
 for(const t of l){t.fin=c.tipo==='final';if(t.fin)t.d=g.fin;else t.real=null}
 if(!l.length&&c.tipo==='final')S.tasks.push(T('t'+ ++S.seq,g.id,c.id,'Semestral','Todo el curso',g.fin,{fin:true}));
 if(!l.length&&c.tipo==='asis')S.tasks.push(T('t'+ ++S.seq,g.id,c.id,'Asistencia','Porcentaje de horas asistidas',ultimaClase(g)));
 repesar(g)};
const borraTareas=l=>{const ids=new Set(l.map(t=>t.id));S.tasks=S.tasks.filter(t=>!ids.has(t.id));for(const m of[S.G,S.P])for(const k in m)if(ids.has(k.split('|')[0]))delete m[k]};
const dialogoCat=(g,c)=>pedir(cab('ponderacion',c?'Editar categoría':'Nueva categoría'),`<label class="f">Nombre<input name="n" id="pf-cn" maxlength="40" autocomplete="off" value="${esc(c?.n??'')}"></label><div class="g2"><label class="f">Tipo<select name="tipo" id="pf-ck">${Object.entries(TIPOS_CAT).map(([k,n])=>`<option value="${k}" ${k===(c?.tipo??'otro')?'selected':''}>${n}</option>`).join('')}</select></label><label class="f">Peso (%)<input name="w" id="pf-cw" inputmode="decimal" maxlength="5" autocomplete="off" value="${c?.w??''}"></label></div><p class="m">El semestral tiene una sola asignación. La asistencia se calcula sola.</p>`,c?'Guardar':'Crear categoría',d=>{
 const n=d.n.trim(),w=numero(d.w,100),l=c?deCat(g,c):[];
 if(!n)return 'Escribe un nombre.';
 if(g.plan.cats.some(o=>o!==c&&plano(o.n)===plano(n)))return 'Ya hay una categoría con ese nombre.';
 if(!w)return 'El peso es un número mayor que 0 y hasta 100, con un decimal como máximo.';
 if(d.tipo!=='otro'&&d.tipo!=='parcial'&&g.plan.cats.some(o=>o!==c&&o.tipo===d.tipo))return `Ya hay una categoría de ${TIPOS_CAT[d.tipo].toLowerCase()}.`;
 if(c&&d.tipo!==c.tipo){
  if(d.tipo==='final'&&l.length>1)return 'El semestral es una sola asignación: borra las demás antes.';
  if(d.tipo==='asis'&&l.length)return 'La asistencia se calcula sola: borra sus asignaciones antes.';
  if(c.tipo==='asis')borraTareas(l)}
 const x=c??{id:'c'+ ++S.seq};Object.assign(x,{n,tipo:d.tipo,w});if(!c)g.plan.cats.push(x);ajustaCat(g,x);
 anota(`${c?'cambió':'creó'} la categoría ${n} en el plan de ${mat(g).n}`)});

/* Copiar el plan de otro grupo: primero los de la misma materia. Categorías, asignaciones, puntos y rúbricas; las notas, nunca */
const fuentes=g=>mias().filter(o=>o.id!==g.id&&o.plan.cats.length).sort((a,b)=>(b.m===g.m)-(a.m===g.m));
/* Días de clase del grupo que quedan en el semestre, sin feriados */
const diasClase=g=>{const l=[];for(const d=dt(HOY);enSemestre(iso(d));d.setDate(d.getDate()+1)){const f=iso(d);if(f>HOY&&!sinClases(f)&&turnos(g,f).length)l.push(f)}return l};
/* La fecha del origen si todavía no pasó y aquí hay clase; si no, la siguiente clase libre */
const proponer=(g,l)=>{const dias=diasClase(g),usadas=new Set(tareas(g).map(t=>t.d)),igual=l.map(t=>{if(t.d>HOY&&dias.includes(t.d)&&!usadas.has(t.d)){usadas.add(t.d);return t.d}});
 return l.map((t,i)=>{if(igual[i])return igual[i];const d=t.d>HOY?dias.filter(f=>f>=t.d):dias,f=d.find(x=>!usadas.has(x))??d[0]??dias.at(-1)??HOY;usadas.add(f);return f})};
const conFechaPropia=(o,t)=>!t.fin&&o.plan.cats.find(c=>c.id===t.cat)?.tipo!=='asis';
const vistaCopia=(g,o)=>{const propias=tareas(o).filter(t=>conFechaPropia(o,t)),f=proponer(g,propias);
 return `<ul class="pf-cpl">${o.plan.cats.map(c=>`<li class="pf-cpc"><b>${esc(c.n)}</b><span class="n">${f1(c.w)} %</span></li>${tareas(o).filter(t=>t.cat===c.id).map(t=>{const i=propias.indexOf(t);
  return i<0?`<li class="pf-cpt-f"><span><b>${esc(t.n)}</b><small>${c.tipo==='final'?`Fecha oficial: ${fechaLarga(g.fin)}`:'Se calcula con la asistencia'}</small></span></li>`
   :`<li class="pf-fc pf-cpt-f"><span><b>${esc(t.n)}</b><small>${esc(puntosCortos(t))}</small></span><input type="date" id="pf-cd-${t.id}" data-in="fer" min="${HOY}" value="${f[i]}" aria-label="${esc(`Fecha de ${t.n}`)}"><span class="pf-fer" role="status">${esc(avisoDia(f[i]))}</span></li>`}).join('')}`).join('')}</ul><p class="m">Se copian nombres, temas, pesos, puntos y rúbricas. Las notas no.</p>`};
const copiaDePlan=(g,o,fechas)=>{borraTareas(tareas(g));const mapa={};
 g.plan.cats=o.plan.cats.map(c=>{const id='c'+ ++S.seq;mapa[c.id]=id;return{id,n:c.n,tipo:c.tipo,w:c.w}});
 for(const t of tareas(o)){const c=o.plan.cats.find(x=>x.id===t.cat);if(!c)continue;
  const d=t.fin?g.fin:c.tipo==='asis'?ultimaClase(g):fechas[t.id];
  S.tasks.push(T('t'+ ++S.seq,g.id,mapa[c.id],t.n,t.t,d,{max:t.max,rub:t.rub&&t.rub.map(x=>({...x})),fin:t.fin}))}
 repesar(g)};
const dialogoCopia=g=>{const l=fuentes(g);if(!l.length)return;
 pedir(cab('plan','Copiar de otro grupo'),`<div class="pf-cp"><p class="m">Para ${esc(mat(g).n)}, grupo ${esc(g.cod)}.${g.plan.cats.length?' Reemplaza lo que hay en este borrador.':''}</p><label class="f">Grupo de origen<select name="o" id="pf-co" data-ch="copiaOrigen">${l.map(o=>`<option value="${o.id}">${esc(o.cod)}, ${esc(mat(o).n)}${o.cerrado?' (cerrada)':''}</option>`).join('')}</select></label><div id="pf-cpv">${vistaCopia(g,l[0])}</div></div>`,'Copiar plan',(d,f)=>{
  const o=grp(d.o),fechas={};
  for(const t of tareas(o).filter(t=>conFechaPropia(o,t))){const i=f.querySelector('#pf-cd-'+t.id);
   if(!enSemestre(i.value)||i.value<HOY){i.setAttribute('aria-invalid','true');i.focus();return `${t.n}: elige una fecha desde hoy y dentro del semestre.`}
   fechas[t.id]=i.value}
  copiaDePlan(g,o,fechas);anota(`copió el plan de ${mat(o).n}, grupo ${o.cod}, a ${mat(g).n}, grupo ${g.cod}`);di('Plan copiado. Revísalo y publícalo')})};

/* Ajustar pesos de un plan publicado. Con notas publicadas pide motivo y enseña cómo cambia cada promedio */
const pesosNuevos=g=>g.plan.cats.map(c=>({...c,w:numero($(`#pf-aj-${c.id}`)?.value??c.w,100)??0}));
const promedioCon=(g,s,w)=>calc(g,s,t=>pub(t.id,s),t=>w[t.id]??0).prom;
const vistaAjuste=(g,cats)=>{const e=fallasPlan(cats,tareas(g)),tot=totalPlan(cats),w=pesosDe(cats,tareas(g));
 const antesDespues=tareas(g).some(conPublicadas)?`<div class="tw"><table class="pf-ad"><thead><tr><th scope="col">Estudiante</th><th scope="col" class="r">Antes</th><th scope="col" class="r">Después</th></tr></thead><tbody>${g.list.map(s=>{const a=calc(g,s).prom,b=promedioCon(g,s,w);return `<tr><th scope="row">${esc(conCorreo(s))}</th><td class="r n" data-l="Antes">${a==null?'Sin notas':f1(a)}</td><td class="r n" data-l="Después">${b==null?'Sin notas':`<b>${f1(b)}</b>`}</td></tr>`}).join('')}</tbody></table></div>`:'';
 return `<p class="pf-cpt ${e.length?'pf-mal':''}" role="status">Total ${f1(tot)} %. ${e.length?esc(e.join(' ')):'Cumple las reglas.'}</p>${antesDespues}`};
const dialogoAjuste=g=>{const hay=tareas(g).some(conPublicadas);
 pedir(cab('ponderacion','Ajustar pesos'),`<div class="pf-aj">${g.plan.cats.map(c=>`<label class="f">${esc(c.n)} (%)<input name="w${c.id}" id="pf-aj-${c.id}" data-in="ajuste" inputmode="decimal" maxlength="5" autocomplete="off" value="${c.w}"></label>`).join('')}</div><div id="pf-ajv">${vistaAjuste(g,g.plan.cats)}</div>${hay?'<label class="f">Motivo del cambio<textarea name="motivo" id="pf-ajm" maxlength="200"></textarea></label><p class="m">Ya hay notas publicadas: el grupo recibe un aviso con el peso anterior y el nuevo.</p>':''}`,'Guardar pesos',d=>{
  if(g.plan.cats.some(c=>numero(d['w'+c.id],100)==null))return 'Cada peso es un número de 0 a 100, con un decimal como máximo.';
  const cats=pesosNuevos(g),e=fallasPlan(cats,tareas(g)),cambios=cats.map((c,i)=>({n:c.n,de:g.plan.cats[i].w,a:c.w})).filter(x=>x.de!==x.a),motivo=(d.motivo??'').trim();
  if(e.length)return e.join(' ');
  if(!cambios.length)return 'No cambiaste ningún peso.';
  if(hay&&motivo.length<10)return 'Explica el motivo con al menos 10 caracteres.';
  cats.forEach((c,i)=>g.plan.cats[i].w=c.w);repesar(g);g.plan.hist.unshift({f:HOY,motivo,cambios});
  const texto=cambios.map(c=>`${c.n} de ${f1(c.de)} % a ${f1(c.a)} %`).join(', ');
  if(hay)avisaGrupo(g,`Cambiaron los pesos en ${mat(g).n}: ${texto}`,`est-materia-${g.id}`);
  anota(`ajustó los pesos de ${mat(g).n}: ${texto}${motivo?`. ${motivo}`:''}`);di('Pesos guardados')})};

/* Nueva asignación y editar. La fecha se cambia después con «Mover fecha» */
let nCri=0;
const filaCri=(c={n:'',p:''},fijo=false)=>{const i=++nCri;return `<li class="pf-cri"><label class="f">Criterio<input name="cn" id="pf-crn-${i}" maxlength="60" autocomplete="off" value="${esc(c.n)}" ${fijo?'disabled':''}></label><label class="f">Puntos<input name="cp" id="pf-crp-${i}" data-in="puntosRub" inputmode="decimal" maxlength="5" autocomplete="off" value="${c.p}" ${fijo?'disabled':''}></label>${fijo?'':'<button type="button" class="btn g del" data-a="criMenos" aria-label="Quitar este criterio">Quitar</button>'}</li>`};
const opcionesCat=(g,sel)=>admiten(g).map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${esc(c.n)}, ${f1(c.w)} %</option>`).join('');
const valeNueva=(g,cid)=>{const c=g.plan.cats.find(c=>c.id===cid);if(!c)return'';const n=deCat(g,c).length+1;return n>1?`Cada asignación de ${c.n} valdrá ${f1(c.w/n)} %.`:`Valdrá ${f1(c.w)} %.`};
const paraTareas=()=>abiertas().filter(g=>admiten(g).length);
const formTarea=({g,t=null,cat='',fecha='',elegir:conGrupo=false})=>{
 const fijo=!!t&&conPublicadas(t),drafts=t&&!fijo?g.list.filter(s=>borrador(t.id,s)!=null).length:0,c=t?catDe(t):admiten(g).find(c=>c.id===cat)??admiten(g)[0];
 const prox=fecha||masDias(HOY,7),mias_=S.rubs.filter(r=>r.prof===yo()),off=fijo?'disabled':'';
 const grupo=conGrupo?elegirGrupo(paraTareas(),g,false,'grupoTarea'):`<p class="m">Para ${esc(mat(g).n)}, grupo ${esc(g.cod)}.</p><input type="hidden" name="g" value="${g.id}">`;
 const categoria=t?`<input type="hidden" name="cat" value="${t.cat}">`:`<label class="f">Categoría<select name="cat" id="pf-ncatg" data-ch="catTarea">${opcionesCat(g,c.id)}</select></label><p class="m" id="pf-vale">${esc(valeNueva(g,c.id))}</p>`;
 const cuando=t?'':`<div class="pf-fc"><label class="f">Fecha<input type="date" name="d" id="pf-nd" data-in="fer" min="${INICIO}" max="${FIN_SEM}" value="${prox}"></label><span class="pf-fer" role="status">${esc(avisoDia(prox))}</span></div>`;
 const puntaje=`<label class="pf-op"><input type="checkbox" name="conRub" id="pf-conrub" data-ch="conRub" ${t?.rub?'checked':''} ${off}>Calificar con rúbrica</label>
  <label class="f" id="pf-bmax" ${t?.rub?'hidden':''}>Puntos en total<input name="max" id="pf-nmax" inputmode="decimal" maxlength="5" autocomplete="off" value="${t?.max??100}" ${off}></label>
  <div class="pf-rub" id="pf-brub" ${t?.rub?'':'hidden'}>${mias_.length&&!fijo?`<label class="f">Usar una rúbrica guardada<select id="pf-rubg" data-ch="rubGuardada"><option value="">Elegir</option>${mias_.map(r=>`<option value="${r.id}">${esc(r.n)}</option>`).join('')}</select></label>`:''}
  <ul id="pf-cris">${(t?.rub??[{n:'',p:''}]).map(x=>filaCri(x,fijo)).join('')}</ul>${fijo?'':`<div class="ac"><button type="button" class="btn" id="pf-crimas" data-a="criMas">${ic('mas')}Agregar criterio</button></div>`}<p class="pf-suma" id="pf-rubt" role="status">Total <b class="n">${f1(t?.rub?t.max:0)}</b> puntos</p>${fijo?'':'<label class="pf-op"><input type="checkbox" name="guardar" id="pf-guar" data-ch="guardaRub">Guardar para reutilizar</label><label class="f" id="pf-bnr" hidden>Nombre de la rúbrica<input name="nr" id="pf-nr" maxlength="60" autocomplete="off"></label>'}</div>`;
 const nota=fijo?'<p class="m">Ya hay notas publicadas: los puntos y la rúbrica no cambian.</p>':drafts?`<p class="pf-fer">Hay ${pl(drafts,'nota','notas')} en borrador. Si cambias los puntos o la rúbrica se borran sus puntos; los comentarios se quedan.</p>`:'';
 pedir(cab('tareas',t?'Editar asignación':'Nueva asignación'),`<div class="pf-ft">${grupo}${categoria}<label class="f">Nombre<input name="n" id="pf-nn" maxlength="60" autocomplete="off" value="${esc(t?.n??'')}" placeholder="Por ejemplo, Quiz 3"></label><label class="f">Tema o instrucciones<textarea name="t" id="pf-nt" maxlength="300">${esc(t?.t??'')}</textarea></label>${cuando}${nota}${puntaje}</div>`,t?'Guardar':'Crear asignación',(d,f)=>guardaTarea(t,d,f))};
/* Devuelve el error del formulario, o nada si quedó guardada */
const guardaTarea=(t,d,f)=>{const g=propio(d.g);if(!g)return 'Esa materia ya no está abierta.';
 const n=d.n.trim(),c=g.plan.cats.find(c=>c.id===d.cat),fijo=!!t&&conPublicadas(t);
 if(!c)return 'Elige una categoría.';
 if(!n)return 'Escribe un nombre.';
 if(tareas(g).some(x=>x!==t&&plano(x.n)===plano(n)))return 'Ya hay una asignación con ese nombre.';
 if(!t&&!enSemestre(d.d))return 'Elige una fecha dentro del semestre.';
 if(!t&&publicado(g)&&c.tipo==='parcial'&&tareas(g).filter(x=>catDe(x)?.tipo==='parcial').length>=4)return 'Ya hay 4 parciales: es el máximo.';
 let max=t?.max,rub=t?.rub??null;
 if(!fijo){
  if(d.conRub){const nombres=[...f.querySelectorAll('[name=cn]')],pts=[...f.querySelectorAll('[name=cp]')];
   rub=nombres.map((x,i)=>({n:x.value.trim(),p:numero(pts[i].value,1000)}));
   if(!rub.length)return 'Agrega al menos un criterio.';
   if(rub.some(x=>!x.n))return 'Cada criterio necesita un nombre.';
   if(rub.some(x=>!x.p))return 'Cada criterio necesita puntos mayores que 0, con un decimal como máximo.';
   max=r1(rub.reduce((a,x)=>a+x.p,0))}
  else{rub=null;max=numero(d.max,1000);if(!max)return 'Los puntos son un número mayor que 0, con un decimal como máximo.'}
  if(d.conRub&&d.guardar){const nr=d.nr.trim();if(!nr)return 'Escribe un nombre para la rúbrica.';
   const cr=rub.map(x=>({...x})),igual=S.rubs.find(r=>r.prof===yo()&&plano(r.n)===plano(nr));if(igual)Object.assign(igual,{n:nr,cr});else S.rubs.push({id:'u'+ ++S.seq,prof:yo(),n:nr,cr})}}
 if(t){const cambio=t.max!==max||JSON.stringify(t.rub)!==JSON.stringify(rub);
  if(cambio)for(const s of g.list){const q=borrador(t.id,s);if(q!=null||detalle(t.id,s,'dr'))ponBorrador(t,s,{pts:null,cr:null},MARCA[q]?q:null)}
  Object.assign(t,{n,t:d.t.trim(),max,rub});anota(`editó ${n} en ${mat(g).n}`);return void di('Cambios guardados')}
 S.tasks.push(T('t'+ ++S.seq,g.id,c.id,n,d.t.trim(),d.d,{max,rub}));repesar(g);
 if(publicado(g))avisaGrupo(g,`Nueva asignación en ${mat(g).n}: ${n}, para el ${fmt(d.d)}`,'est-materia-'+g.id);
 anota(`creó ${n} en ${mat(g).n}`);di(`Creaste ${n}`)};

/* Mover la fecha. El semestral no se mueve: solo se anota cuándo se aplicará si se adelanta */
const avisoFecha=(t,f)=>{const g=grp(t.g);if(!f)return'';if(!enSemestre(f))return 'Esa fecha queda fuera del semestre.';
 const otra=tareas(g).find(x=>x.id!==t.id&&!esAsis(x)&&aplica(x)===f);
 return [avisoDia(f),otra&&`El grupo ya tiene ${otra.n} ese día`].filter(Boolean).join('. ')};
const dialogoFecha=t=>{const g=grp(t.g),campo=(rotulo,min,max,valor)=>`<label class="f">${rotulo}<input type="date" name="d" id="pf-md" data-in="fechaNueva" data-t="${t.id}" min="${min}" max="${max}" value="${valor}"></label><p class="pf-fer" id="pf-mdm" role="status">${esc(avisoFecha(t,valor))}</p>`;
 if(t.fin)return pedir(cab('calendario','Fecha adelantada'),`<p><b>${esc(t.n)}</b>, ${esc(nombreG(g))}. La fecha oficial es el ${fechaLarga(t.d)} y no se mueve.</p>${campo('Se aplicará el',HOY,masDias(t.d,-1),t.real??'')}<p class="m">Deja la fecha vacía para quitar el adelanto. Las notas se publican desde la fecha oficial.</p>`,'Guardar',d=>{
  const f=d.d||null;
  if(f&&(f<HOY||f>=t.d))return `Elige un día desde hoy y antes del ${fechaLarga(t.d)}.`;
  if(f===t.real)return 'No cambiaste la fecha.';
  t.real=f;if(publicado(g))avisaGrupo(g,f?`${t.n} de ${mat(g).n} se aplicará el ${fmt(f)}. La fecha oficial sigue siendo el ${fmt(t.d)}`:`${t.n} de ${mat(g).n} vuelve a su fecha oficial, el ${fmt(t.d)}`);
  anota(f?`anotó que ${t.n} de ${mat(g).n} se aplicará el ${fmt(f)}`:`quitó el adelanto de ${t.n} en ${mat(g).n}`);di('Fecha guardada')});
 pedir(cab('calendario','Mover fecha'),`<p><b>${esc(t.n)}</b>, ${esc(nombreG(g))}. Ahora es el ${fechaLarga(t.d)}.</p>${campo('Fecha nueva',INICIO,FIN_SEM,t.d)}${publicado(g)?'<p class="m">El grupo recibe un aviso con la fecha nueva.</p>':''}`,'Mover fecha',d=>{
  if(!enSemestre(d.d))return 'Elige una fecha dentro del semestre.';
  if(d.d===t.d)return 'Elige una fecha distinta.';
  moverFecha(t,d.d);di(`${t.n} pasa al ${fmt(d.d)}`)})};

/* Semana 8: cada estudiante recibe lo que lleva */
const dialogoAcumulado=g=>pedir(cab('notas','Publicar notas acumuladas'),`<p class="m">${esc(nombreG(g))}. Cada estudiante recibe lo que lleva hasta hoy.</p><div class="tw"><table class="pf-ad"><thead><tr><th scope="col">Estudiante</th><th scope="col" class="r">Acumulado</th><th scope="col" class="r">Letra</th><th scope="col" class="r">Evaluado</th></tr></thead><tbody>${g.list.map(s=>{const c=calc(g,s);return `<tr><th scope="row">${esc(conCorreo(s))}</th><td class="r n" data-l="Acumulado">${c.prom==null?'Sin notas':f1(c.prom)}</td><td class="r" data-l="Letra">${LT(c.prom)}</td><td class="r n" data-l="Evaluado">${f1(c.d)} %</td></tr>`}).join('')}</tbody></table></div>`,'Publicar y avisar',()=>{
 g.acum=HOY;for(const s of g.list){const c=calc(g,s);avisar(s,c.prom==null?`${mat(g).n}, semana 8: todavía no tienes notas publicadas`:`${mat(g).n}, semana 8: llevas ${f1(c.prom)} (${letra(c.prom)}) con ${f1(c.d)} % evaluado`,'est-materia-'+g.id)}
 anota(`publicó las notas acumuladas de ${mat(g).n}`);di('Notas acumuladas publicadas')});

/* Corrección de grupo: sumar puntos a todos, sin pasar del máximo, o cambiar el total de puntos */
const reparteCr=(t,cr,extra)=>{let queda=extra;return cr.map((x,i)=>{const sube=r1(Math.max(0,Math.min(queda,t.rub[i].p-x)));queda=r1(queda-sube);return r1(x+sube)})};
const cambiosDeGrupo=(g,t,modo,v)=>g.list.map(s=>{const de=pub(t.id,s);if(typeof de!=='number')return null;
 const d=detalle(t.id,s),pts=d?.pts??r1(de*t.max/100),max=modo==='total'?v:t.max,nuevo=r1(Math.min(max,modo==='sumar'?pts+v:pts));
 const cr=d?.cr&&modo==='sumar'?reparteCr(t,d.cr,r1(nuevo-pts)):d?.cr??null;
 return{s,de,pts,nuevo,a:nuevo*100/max,det:{pts:nuevo,cr}}}).filter(x=>x&&Math.abs(x.a-x.de)>1e-9);
const valorGrupo=(t,modo,x)=>{const v=numero(x,1000);return !v||modo==='sumar'&&v>t.max?null:v};
const vistaGrupo=(g,t,modo,x)=>{const v=valorGrupo(t,modo,x);
 if(v==null)return String(x).trim()?`<p class="pf-cpt pf-mal">${modo==='sumar'?`Escribe de 0,1 a ${f1(t.max)} puntos.`:'Escribe un total mayor que 0.'}</p>`:'<p class="m">Escribe el valor para ver cómo queda cada nota.</p>';
 const l=cambiosDeGrupo(g,t,modo,v);
 return l.length?`<div class="tw"><table class="pf-ad"><thead><tr><th scope="col">Estudiante</th><th scope="col" class="r">Antes</th><th scope="col" class="r">Después</th></tr></thead><tbody>${l.map(c=>`<tr><th scope="row">${esc(conCorreo(c.s))}</th><td class="r n" data-l="Antes">${f1(c.de)}<small>${f1(c.pts)} de ${f1(t.max)}</small></td><td class="r n" data-l="Después"><b>${f1(c.a)}</b><small>${f1(c.nuevo)} de ${f1(modo==='total'?v:t.max)}</small></td></tr>`).join('')}</tbody></table></div>`:'<p class="pf-cpt">Con ese valor no cambia ninguna nota.</p>'};
const dialogoGrupo=t=>{const g=grp(t.g),conTotal=!t.rub&&!esAsis(t);
 pedir(cab('correccion','Corrección de grupo'),`<p><b>${esc(t.n)}</b>, ${esc(nombreG(g))}. Sobre ${f1(t.max)} puntos.</p><div class="g2"><label class="f">Qué cambiar<select name="modo" id="pf-gm" data-ch="grupoModo" data-t="${t.id}"><option value="sumar">Sumar puntos a todos</option>${conTotal?'<option value="total">Cambiar el total de puntos</option>':''}</select></label><label class="f"><span id="pf-gl">Puntos a sumar</span><input name="v" id="pf-gv" data-in="grupoValor" data-t="${t.id}" inputmode="decimal" maxlength="5" autocomplete="off"></label></div><div id="pf-gp">${vistaGrupo(g,t,'sumar','')}</div><label class="f">Motivo<textarea name="motivo" id="pf-gmo" maxlength="200"></textarea></label><p class="m">Se aplica al momento y cada estudiante recibe un aviso.</p>`,'Aplicar a todos',d=>{
  const v=valorGrupo(t,d.modo,d.v),motivo=d.motivo.trim();
  if(v==null)return d.modo==='sumar'?`Escribe los puntos a sumar, hasta ${f1(t.max)}.`:'Escribe el total nuevo de puntos.';
  const l=cambiosDeGrupo(g,t,d.modo,v);
  if(!l.length)return 'Con ese valor no cambia ninguna nota.';
  if(motivo.length<10)return 'Explica el motivo con al menos 10 caracteres.';
  if(!puedeCorregir(g))return 'El plazo para corregir ya terminó.';
  if(d.modo==='total'){const antes=t.max;t.max=v;
   for(const s of g.list){const b=detalle(t.id,s,'dr');if(b?.pts!=null)ponBorrador(t,s,{pts:Math.min(v,b.pts)})}
   anota(`cambió el total de ${t.n} en ${mat(g).n}, de ${f1(antes)} a ${f1(v)} puntos`)}
  for(const c of l)corregir({t:t.id,s:c.s,a:c.a,det:c.det,motivo,grupo:true});
  di(`Corregiste ${pl(l.length,'nota','notas')}`)})};

/* Corregir una nota publicada: puntos o criterios, con motivo y prueba. Se aplica al momento */
const notaDe=(t,campos)=>{if(campos.some(x=>x==null))return null;const pts=r1(campos.reduce((a,x)=>a+x,0));return{pts,a:pts*100/t.max}};
const dialogoCorregir=(t,s)=>{const g=grp(t.g),u=usr(s),de=pub(t.id,s),d=detalle(t.id,s),rv=revPend(t.id,s);
 if(!puedeCorregir(g))return panel(cab('correccion','Ya no se puede corregir'),`${esc(u.n)}, ${esc(t.n)}`,`<p>El plazo para corregir notas de esta materia terminó el ${completa(cierreDe(g))}.</p><p>Nota: <b class="n">${leer(de)}</b></p>`);
 const campo=(n,rotulo,max,v)=>`<label class="f">${rotulo}, de ${f1(max)}<input name="${n}" id="pf-co-${n}" data-in="corrPts" data-t="${t.id}" inputmode="decimal" maxlength="6" autocomplete="off" value="${v??''}"></label>`;
 const campos=t.rub?t.rub.map((c,i)=>campo('c'+i,esc(c.n),c.p,d?.cr?.[i])).join(''):campo('p','Puntos',t.max,d?.pts);
 pedir(cab('correccion','Corregir nota'),`<p><b>${esc(u.n)}</b>, ${esc(t.n)} de ${esc(mat(g).n)}<br><span class="m">${esc(u.m)}. Nota actual: <b>${leer(de)}</b></span></p>${rv?motivoDe(rv,`<button type="button" class="lnk pf-lg" id="pf-mant" data-a="mantener" data-id="${rv.id}">Mejor mantener la nota</button>`):''}<label class="f">Cambiar a<select name="tipo" id="pf-ct" data-ch="tipoCorr"><option value="">${t.rub?'Puntos por criterio':'Puntos'}</option>${Object.entries(MARCA).filter(([k])=>k!==de).map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><div class="pf-cpts" id="pf-cpts">${campos}</div><p class="pf-suma" id="pf-cres" role="status"></p><label class="f">Motivo<textarea name="motivo" id="pf-cm" placeholder="Qué se calificó mal y por qué"></textarea></label><label class="f">Prueba<input type="file" name="pruebas" id="pf-cpr" multiple></label><p class="m">Se aplica ya y el estudiante recibe un aviso. Queda registrada con el motivo y la prueba.${rv?' Tu motivo será la respuesta a su revisión.':''}</p>`,'Aplicar corrección',(x,f)=>{
  const mal=(k,m)=>{f.elements[k].setAttribute('aria-invalid','true');f.elements[k].focus();return m};
  for(const e of f.elements)e.removeAttribute('aria-invalid');
  const motivo=x.motivo.trim(),pruebas=[...f.elements.pruebas.files].map(p=>p.name);let a=x.tipo,det={pts:null,cr:null};
  if(!a){const nombres=t.rub?t.rub.map((_,i)=>'c'+i):['p'],topes=t.rub?t.rub.map(c=>c.p):[t.max],v=nombres.map((n,i)=>numero(x[n],topes[i])),k=v.findIndex(y=>y==null);
   if(k>=0)return mal(nombres[k],`${t.rub?`${t.rub[k].n}: e`:'E'}scribe de 0 a ${f1(topes[k])}, con un decimal como máximo.`);
   const n=notaDe(t,v);a=n.a;det={pts:n.pts,cr:t.rub?v:null}}
  if(a===de||typeof a==='number'&&typeof de==='number'&&Math.abs(a-de)<1e-9)return 'La nota nueva debe ser distinta de la actual.';
  if(a==='EX'&&calc(g,s,y=>y.id===t.id?'EX':pub(y.id,s)).prom==null)return mal('tipo','No se puede exentar de su única nota: se quedaría sin promedio.');
  if(motivo.length<10)return mal('motivo','Explica el motivo con al menos 10 caracteres.');
  if(!pruebas.length)return mal('pruebas','Adjunta al menos un archivo como prueba.');
  corregir({t:t.id,s,a,det,motivo,pruebas});di(`Nota corregida: ${u.n} pasa de ${leer(de)} a ${leer(a)}`)})};

/* Materia: correcciones. Todo cambio de una nota publicada queda aquí con su motivo */
const tarjetaRev=(g,r)=>{const k=tarea(r.t),u=usr(r.s),v=pub(r.t,r.s);return `<li class="pf-rv" id="pf-rv-${r.id}" tabindex="-1"><div class="pf-rv-h"><div class="g">${quien(g,r.s,`${conCorreo(r.s)!==u.n?`${esc(u.m)}<br>`:''}${esc(k.n)}, pidió el ${cuandoPidio(r)}, ${hace(r.f)}`)}</div><span class="pf-nv"><small>Nota</small><b class="n">${leer(v)}</b></span></div><p class="pf-mv">${esc(r.motivo)}</p><div class="ac"><button class="btn" id="pf-man-${r.id}" data-a="mantener" data-id="${r.id}" aria-label="${esc(`Mantener la nota de ${u.n} en ${k.n}`)}">Mantener la nota</button>${puedeCorregir(g)?`<button class="btn p" id="pf-cor-${r.id}" data-a="corregir" data-id="${r.t}|${r.s}" aria-label="${esc(`Corregir la nota de ${u.n} en ${k.n}`)}">Corregir la nota</button>`:''}</div></li>`};
const revisiones=g=>{const p=revisPend(g),h=S.revis.filter(r=>r.estado!=='pendiente'&&tarea(r.t)?.g===g.id);if(!p.length&&!h.length)return '';
 return pagina('Correcciones',`${p.length?`<ul class="pf-rvs">${p.map(r=>tarjetaRev(g,r)).join('')}</ul>`:'<p class="m">No hay ninguna por responder.</p>'}${h.length?`<details class="pf-hechas"><summary>${ic('der')}Ya respondidas (${h.length})</summary><ul class="li">${h.map(r=>`<li><div class="g"><div class="pf-hh"><b>${esc(usr(r.s).n)}, ${esc(tarea(r.t).n)}</b>${tag(REV[r.estado][0],REV[r.estado][1])}</div><small>Pidió: ${esc(r.motivo)}</small><p>Respuesta: ${esc(r.resp)}</p><small>${completa(r.fr??r.f)}</small></div></li>`).join('')}</ul></details>`:''}`,p.length?`<span class="pf-cnt n">${p.length}</span>`:'','Revisiones de nota que pidieron tus estudiantes.','revision')};
const pCorrecciones=g=>{const l=S.corr.filter(c=>tarea(c.t)?.g===g.id),rv=revisiones(g);
 const plazo=g.cerrado?`<p class="m pf-limite">${puedeCorregir(g)?`La materia está cerrada: puedes corregir hasta el ${completa(cierreDe(g))}.`:`El plazo para corregir terminó el ${completa(cierreDe(g))}.`}</p>`:'';
 const hechas=l.length?`<ul class="li pf-corr">${l.map(c=>`<li><div class="g"><b>${esc(usr(c.s).n)}, ${esc(tarea(c.t).n)}</b>${c.grupo?'<small>Corrección de grupo</small>':''}<p>${esc(c.motivo)}</p>${c.pruebas.length?`<small class="pf-pr">${ic('archivo')}${c.pruebas.map(esc).join(', ')}</small>`:''}<small>${completa(c.f)}</small></div><div class="pf-cambio"><b class="n">De ${leer(c.de)} a ${leer(c.a)}</b></div></li>`).join('')}</ul>`:'';
 if(!rv)return pagina('Correcciones',plazo+(hechas||vacio('Sin correcciones','<p>Si cambias una nota publicada, quedará aquí con su motivo.</p>','correccion')),'','','correccion');
 return `<div class="pf-pila">${rv}${hechas?sec('Correcciones hechas',plazo+hechas,'','','correccion'):''}</div>`};

/* Materia: cierre. Cada requisito trae el botón que lo resuelve */
const arregla=(g,r)=>{const boton=(a,id,texto)=>`<button class="btn" id="pf-arr-${r.k}" data-a="${a}" data-id="${id}">${texto}</button>`;
 if(r.k==='lista')return boton('ira',`${g.id}|estudiantes|pf-buscar`,'Ir a Estudiantes');
 if(r.k==='plan')return boton('abrir',`${g.id}|plan`,'Ir al plan');
 if(r.k==='notas'){const t=tareas(g).find(t=>faltantes(g,t).length);return t?boton('calificar',`${t.id}|${faltantes(g,t)[0]}`,'Calificar'):boton('abrir',`${g.id}|notas`,'Ir a Notas')}
 if(r.k==='revision')return boton('responder',revisPend(g)[0].id,'Responder');
 if(r.k==='clases')return boton('lista',`${g.id}|${sinListaDe(g)[0]}`,'Pasar lista');
 return boton('enfocar','pf-bj-'+porDecidir(g)[0],'Decidir')};
const filaFinal=(g,s,listo)=>{const f=final(g,s),u=usr(s),abre=!g.cerrado,a=asistencia(g,s);
 const resultado=f.m?tag(f.txt,f.m==='SC'?'F':'mut'):f.p==null?'<span class="m">Sin notas</span>':tag(listo?f.ok?'Aprueba':'No aprueba':f.ok?'Va aprobando':'Va por debajo',f.ok?'A':'F');
 const boton=(v,id,texto)=>`<button class="pf-marca" id="${id}" data-a="rebaja" data-id="${s}|${v}" aria-pressed="${f.rebaja===!!v}">${texto}</button>`;
 const rebaja=f.pasa15?`<div class="pf-dec"><small>${f1(a.aus)} % de ausencias sin justificar</small>${abre?`<span class="ac" role="group" aria-label="${esc(`Letra de ${u.n} por ausencias`)}">${boton(1,'pf-bj-'+s,`Bajar a ${bajar(f.base)}`)}${boton(0,'pf-nb-'+s,`Dejar ${f.base}`)}</span>`:`<small>${f.rebaja?'Bajó una letra':'No se bajó la letra'}</small>`}</div>`:'';
 const especial=abre&&f.m!=='SC'?`<label class="pf-esp"><span class="pf-sr">${esc(`Letra especial de ${u.n}`)}</span><select id="pf-esp-${s}" data-ch="especial" data-s="${s}"><option value="">Nota normal</option>${Object.entries(ESP).map(([k,n])=>`<option value="${k}" ${g.esp[s]===k?'selected':''}>${k}, ${n.toLowerCase()}</option>`).join('')}</select></label>`:'';
 const letraF=f.m==='I'||f.m==='N'?`<b class="pf-R">${f.m}</b>`:chipL(f.l);
 return `<tr><th scope="row">${quien(g,s,esc(u.ced))}</th><td class="r n pf-fp1" data-l="Promedio">${f.p==null?'':f1(f.p)}</td><td class="r n pf-fp2" data-l="Redondeo">${f.red??''}</td><td class="r pf-fp3" data-l="Letra">${letraF}</td><td class="pf-fp4">${resultado}</td><td class="pf-fp5">${rebaja}${especial}</td></tr>`};
const tablaFinal=(g,listo)=>{const retirados=g.ret.map(r=>`<tr><th scope="row">${quien(g,r.s,esc(usr(r.s).ced))}</th><td class="r pf-fp1"></td><td class="r pf-fp2"></td><td class="r pf-fp3" data-l="Letra"><b class="pf-R">R</b></td><td class="pf-fp4">${tag('Retirado')}</td><td class="pf-fp5"></td></tr>`).join('');
 return g.list.length||g.ret.length?`<div id="pf-finales" tabindex="-1">${sec('Notas finales',`<div class="tw"><table class="pf-finales"><thead><tr><th>Estudiante</th><th class="r">Promedio</th><th class="r">Redondeo</th><th class="r">Letra</th><th>Resultado</th><th>Ajustes</th></tr></thead><tbody>${g.list.map(s=>filaFinal(g,s,listo)).join('')}${retirados}</tbody></table></div>`,'',`${listo?'':'Vista previa con lo publicado hasta ahora. '}Se aprueba con ${minimo(g)} o más.`,'notas')}</div>`:''};
const pCierre=g=>{if(g.cerrado)return `<div class="pf-pila pf-cierre">${pagina('Cierre','',`<div class="ac">${descargas?`<button class="btn p" id="pf-pdf" data-a="acta" data-id="pdf">${ic('archivo')}Descargar PDF</button><button class="btn" id="pf-xls" data-a="acta" data-id="xlsx">Descargar Excel</button>`:''}<button class="btn" id="pf-cop" data-a="actaCopiar">Copiar</button></div>`,descargas?'Acta final: las notas definitivas del grupo. El Excel incluye también cada asignación.':'Acta final: copia las notas definitivas y pégalas en una hoja de cálculo.','acta')}${tablaFinal(g,true)}</div>`;
 const req=requisitos(g),falta=req.some(r=>r.mal);
 const lista=`<ul class="li pf-req">${req.map(r=>`<li class="pf-fila"><span class="pf-chk ${r.mal?'err':'ok'}">${ic(r.mal?'alerta':'ok')}</span><div class="g"><b>${r.t}</b><small>${esc(r.mal||r.bien)}</small></div>${r.mal?arregla(g,r):''}</li>`).join('')}</ul>`;
 return `<div class="pf-pila pf-cierre">${pagina('Cierre',lista,`<button class="btn p" id="pf-cerrar" data-a="cerrarMateria" ${falta?'disabled':''}>${ic('candado')}Cerrar materia</button>`,falta?'Antes de cerrar, completa lo que falta.':'Al cerrar, cada estudiante recibe su nota final.','cierre')}${tablaFinal(g,!falta)}</div>`};

/* Agenda: solo las asignaciones de todas las materias, hasta los semestrales */
const enMovil=()=>matchMedia('(max-width:760px)').matches;
const eventos=gs=>{const l=[];
 for(const g of gs){for(const t of tareas(g))if(!esAsis(t)){l.push({f:aplica(t),k:'tarea',g,t});if(t.real)l.push({f:t.d,k:'oficial',g,t})}}
 return l};
const rotulo=e=>{const{g,t}=e;
 if(e.k==='tarea')return[t.n,[nombreG(g),t.real?`Se aplica este día; la fecha oficial es el ${fmt(t.d)}`:t.fin&&'Semestral',!publicado(g)&&'Plan sin publicar'].filter(Boolean).join('. ')];
 return[`${t.n}, fecha oficial`,`${nombreG(g)}. Se aplicará el ${fmt(t.real)}`]};
const corto=e=>e.k==='tarea'?e.t.n:`${e.t.n} (oficial)`;
const accion=e=>`data-a="tarea" data-id="${e.t.id}"`;
const filaEv=(e,pre='')=>{const[n,sub]=rotulo(e);return `<li><button class="pf-ev" id="pf-ev${pre}-${e.k}-${e.t.id}" ${accion(e)}>${ico(e.g,1)}<span class="g"><b>${esc(n)}</b><small>${esc(sub)}</small></span></button></li>`};
const mesAgenda=(ev,m)=>{const primero=iso(new Date(2027,m,1)),hueco=(dt(primero).getDay()+6)%7,dias=new Date(2027,m+1,0).getDate();
 const celda=i=>{const f=iso(new Date(2027,m,i)),todo=ev.filter(e=>e.f===f),n=todo.length;
  const chip=x=>`<li><button class="pf-chip co" style="${co(x.g)}" id="pf-ch-${x.k}-${x.t.id}" ${accion(x)} title="${esc(rotulo(x).join('. '))}">${ic(MICO[x.g.m]??'materia')}<span>${esc(corto(x))}</span></button></li>`;
  const puntos_=todo.slice(0,3).map(x=>`<i class="co" style="${co(x.g)}"></i>`).join('');
  return `<div class="pf-dia ${f===HOY?'pf-hoyd':''}"><button class="pf-dn" id="pf-d-${f}" data-a="agDia" data-id="${f}" aria-label="${esc(`${diaDe(f)}${f===HOY?', hoy':''}, ${n?pl(n,'asignación','asignaciones'):'sin asignaciones'}`)}"><b class="n">${i}</b><span class="pf-pts" aria-hidden="true">${puntos_}</span></button>${n?`<ul class="pf-chips">${todo.slice(0,2).map(chip).join('')}${n>2?`<li><button class="pf-chip pf-masd" data-a="agDia" data-id="${f}">${n-2} más</button></li>`:''}</ul>`:''}</div>`};
 return `<div class="pf-mes">${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(d=>`<span class="pf-ds">${d}</span>`).join('')}${'<div class="pf-dia pf-off-d"></div>'.repeat(hueco)}${Array.from({length:dias},(_,i)=>celda(i+1)).join('')}</div>`};
const listaAgenda=(ev,m)=>{const pre=`2027-${String(m+1).padStart(2,'0')}-`;
 const dias=[...new Set(ev.filter(e=>e.f.startsWith(pre)).map(e=>e.f))].sort();
 return dias.length?`<ul class="pf-agl">${dias.map(f=>`<li class="${f<HOY?'pf-pasado':''}" id="pf-agd-${f}"><h3>${mayus(diaDe(f))}${f===HOY?', hoy':''}</h3><ul>${ev.filter(e=>e.f===f).map(e=>filaEv(e)).join('')}</ul></li>`).join('')}</ul>`:'<p class="m">No hay asignaciones este mes.</p>'};
const agenda=()=>{const m=mias(),mes=U.prof.agMes??4,modo=U.prof.agModo??(enMovil()?'lista':'mes'),sel=m.some(g=>g.id===U.prof.agMat)?U.prof.agMat:'',gs=sel?m.filter(g=>g.id===sel):m,ev=eventos(gs);
 const hd=titulo('Agenda','Las fechas de las asignaciones de todas tus materias.',paraTareas().length?`<button class="btn" id="pf-agn" data-a="agNueva" data-id="">${ic('mas')}Nueva asignación</button>`:'','calendario');
 if(!m.length)return hd+sec('Tus fechas',vacio('Todavía no tienes materias asignadas','','calendario'));
 const nombre=mayus(new Date(2027,mes,1).toLocaleDateString('es',{month:'long'}));
 const barra=`<div class="pf-agb"><div class="smn"><button class="btn q" id="pf-ma" data-a="agMes" data-id="-1" aria-label="Mes anterior" ${mes<=MESES_AG[0]?'disabled':''}>${ic('izq')}</button><h2 aria-live="polite">${nombre} 2027</h2><button class="btn q" id="pf-ms" data-a="agMes" data-id="1" aria-label="Mes siguiente" ${mes>=MESES_AG.at(-1)?'disabled':''}>${ic('der')}</button></div>${elegir('agModo',[['mes','Mes'],['lista','Lista']],modo,'Forma de ver')}<label class="pf-agf"><span>Materia</span><select id="pf-agmat" data-ch="agMat"><option value="">Todas</option>${m.map(g=>`<option value="${g.id}" ${g.id===sel?'selected':''}>${esc(nombreG(g))}</option>`).join('')}</select></label></div>`;
 return hd+`<section class="pf-ag">${barra}${modo==='mes'?mesAgenda(ev,mes):listaAgenda(ev,mes)}</section>`};
const panelDia=f=>{const gs=mias().filter(g=>!U.prof.agMat||g.id===U.prof.agMat),ev=eventos(gs).filter(e=>e.f===f),n=ev.length;
 panel(cab('calendario',mayus(diaDe(f))),n?pl(n,'asignación','asignaciones'):'Sin asignaciones este día',`${n?`<ul class="pf-agl pf-agp">${ev.map(e=>filaEv(e,'p')).join('')}</ul>`:''}${paraTareas().length?`<div class="act"><button class="btn p" data-a="agNueva" data-id="${f}">Nueva asignación este día</button></div>`:''}`)};

/* La materia */
const PANEL={notas:pNotas,asistencia:pAsistencia,estudiantes:pEstudiantes,avisos:pAvisos,plan:pPlan,correcciones:pCorrecciones,cierre:pCierre};
const bandaCerrada=g=>{const abre=puedeReabrir(g);return `<div class="pf-cerrada">${ic('candado')}<div><b>Cerrada el ${completa(g.cerrado)}.</b><p class="m">${abre?`Puedes corregir notas o reabrirla hasta el ${completa(cierreDe(g))}.`:`El plazo para corregir o reabrirla terminó el ${completa(cierreDe(g))}.`}</p></div>${abre?'<button class="btn" id="pf-reabrir" data-a="reabrir">Reabrir materia</button>':''}</div>`};
/* Encabezado de materia: una franja baja que da el contexto. El h1 de la página es la sección */
const franja=(g,s)=>{const m=mat(g),horas=g.slots.map((x,i)=>i?ranura(x).toLowerCase():ranura(x)).join(' y ')||'Sin horario asignado';
 return `<div class="pf-franja">${ico(g,1)}<p class="pf-fm">${esc(m.n)}</p><div class="pf-fx"><p>${esc(m.code)}, grupo ${esc(g.cod)}, ${esc(g.aula)}, ${g.list.length} de ${g.cupo} cupos</p><p class="pf-fh">${horas}</p></div>${!g.cerrado&&(s==='notas'||s==='plan')?`<button class="btn" id="pf-nueva" data-a="nueva">${ic('mas')}Nueva asignación</button>`:''}</div>`};
const vMateria=id=>{const g=grp(id);
 if(!g||g.prof!==yo())return vacio('Esta materia no está a tu cargo','<p><a class="lnk" href="#prof-inicio">Volver al inicio</a></p>');
 const s=seccion();
 return franja(g,s)
 +(g.cerrado?bandaCerrada(g):'')
 +`<div class="pf-panel">${PANEL[s](g)}</div>`
 /* El promedio del grupo va solo en Notas y debajo de la tabla: el trabajo queda arriba */
 +(s==='notas'&&publicado(g)?`<section id="pf-barra">${notasGrupo(g)}</section>`:'')};

/* Calificar: guardar el borrador de una persona. marca: 'NP', 'EX' o null para quitarla. Lo vacío no se guarda */
const ponBorrador=(t,s,cambio,marca)=>{const id=t.id+'|'+s,q=S.G[id]??={pub:null,dr:null},p=S.P[id]??={},d=p.dr??={pts:null,cr:null,c:''};
 Object.assign(d,cambio);
 if(marca!==undefined)q.dr=marca;
 else if('pts' in cambio||'cr' in cambio)q.dr=d.pts==null?null:d.pts*100/t.max;
 if(MARCA[q.dr]){d.pts=null;d.cr=null}
 if(d.pts==null&&!d.cr?.some(x=>x!=null)&&!d.c&&q.dr==null)delete p.dr;
 if(!p.pub&&!p.dr)delete S.P[id];
 if(q.pub==null&&q.dr==null)delete S.G[id]};
/* Actualiza una fila sin repintar, para no perder el foco al escribir */
const refrescaFila=(g,t,s)=>{const q=borrador(t.id,s),d=detalle(t.id,s,'dr'),tot=$('#pf-tot-'+s),c=cuentaCal(g,t),b=$('#pf-pubt'),no=antesDeFecha(t);
 $('#pf-r-'+s).innerHTML=notaGrande(q);if(tot)tot.innerHTML=totalDe(t,d);
 for(const m of['NP','EX'])$(`#pf-${m}-${s}`).setAttribute('aria-pressed',q===m);
 $('#pf-cuenta').textContent=textoCuenta(c);b.disabled=!c.dr||no;if(!no)b.textContent=txtPub(c.dr)};
const errorCal=()=>{const e=$('#main .pf-cls [aria-invalid=true]'),p=$('#pf-er');if(!p)return;p.hidden=!e;p.textContent=e?`El valor de ${usr(e.dataset.s).n} no se guardó: escribe de 0 a ${f1(+e.dataset.max)}, con un decimal como máximo.`:''};
/* La asignación en pantalla y su grupo, solo si se puede calificar */
const calificando=()=>{const g=abierta(),t=V==='calificar'?tarea(ID):null;return g&&t&&publicado(g)?{g,t}:null};
/* Puntos escritos en una fila: valida, guarda y actualiza. i es el criterio de la rúbrica */
const escribePuntos=(el,i)=>{const x=calificando();if(!x)return;const{g,t}=x,s=el.dataset.s,v=el.value.trim(),n=v===''?null:numero(v,+el.dataset.max),mal=v!==''&&n==null;
 el.setAttribute('aria-invalid',mal);
 if(i==null)ponBorrador(t,s,{pts:n,cr:null});
 else{const d=detalle(t.id,s,'dr'),cr=t.rub.map((_,k)=>d?.cr?.[k]??null);cr[i]=n;ponBorrador(t,s,{cr,pts:cr.every(y=>y!=null)?r1(cr.reduce((a,y)=>a+y,0)):null})}
 refrescaFila(g,t,s);errorCal()};

/* Clases sueltas: cancelar, reponer y cambiar de aula */
const dialogoCancelar=gid=>{const con=abiertas().filter(g=>cancelables(g).length),g=con.find(o=>o.id===gid)??con[0];if(!g)return di('No hay clases que se puedan cancelar');
 pedir(cab('horario','Cancelar una clase'),`<div id="pf-cc">${cuerpoCancelar(con,g,!!gid)}</div>`,'Cancelar la clase',d=>{
  const o=propio(d.g),f=d.f,motivo=d.motivo.trim();if(!o||!cancelables(o).includes(f))return 'Elige una clase.';
  if(motivo.length<5)return 'Escribe el motivo.';
  let r=null;
  if(d.repone){const x=revisaRepo(o,duraDe(o,f),d.rf,+d.rh,d.ra);if(x.err)return x.err;if(!d.ra)return 'Elige un aula libre.';r={f:d.rf,ini:+d.rh,fin:x.fin,aula:d.ra}}
  cancela(o,f,motivo);if(r)repone(o,f,r);di(r?'Clase cancelada y reposición programada':'Clase cancelada')},{peligro:true})};
const cuerpoCancelar=(con,g,fijo)=>{const l=cancelables(g),f=l.find(x=>x>=HOY)??l.at(-1);
 return `${elegirGrupo(con,g,fijo,'grupoCancela')}<label class="f">Clase<select name="f" id="pf-cf" data-ch="repo">${opcionesFecha(l,f)}</select></label><label class="f">Motivo<textarea name="motivo" id="pf-cmot" maxlength="160"></textarea></label><label class="pf-op"><input type="checkbox" name="repone" id="pf-crep" data-ch="conRepo">Programar la reposición ahora</label><div class="pf-brep" id="pf-brep" hidden>${camposRepo(g,horarioEn(g,f)[0]?.[1]??8)}</div><p class="m">El grupo recibe un aviso.</p>`};
const dialogoReponer=(g,f)=>pedir(cab('horario','Reponer la clase'),`<p><b>${esc(nombreG(g))}</b>. Repone la clase del ${diaDe(f)}.</p><input type="hidden" name="g" value="${g.id}"><input type="hidden" name="f" value="${f}">${camposRepo(g,horarioEn(g,f)[0]?.[1]??8)}`,'Programar la reposición',d=>{
 const x=revisaRepo(g,duraDe(g,f),d.rf,+d.rh,d.ra);if(x.err)return x.err;if(!d.ra)return 'Elige un aula libre.';
 repone(g,f,{f:d.rf,ini:+d.rh,fin:x.fin,aula:d.ra});di('Reposición programada')});
const cuerpoAula=(con,g,fijo,f=porVenir(g)[0])=>`${elegirGrupo(con,g,fijo,'grupoAula')}<label class="f">Día<select name="f" id="pf-af" data-ch="fechaAula">${opcionesFecha(porVenir(g),f)}</select></label><label class="f">Aula libre a esa hora<select name="aula" id="pf-aa">${opcionesAula(g,f)}</select></label><p class="m">Solo cambia ese día. El grupo recibe un aviso.</p>`;
const cambiaAula=(g,f,aula)=>{const k=g.id+'|'+f;
 for(const x of turnos(g,f))if(x.repo)x.repo.aula=aula;
 if(horarioEn(g,f).length&&!S.canc[k]){if(aula===g.aula)delete S.aulaDia[k];else S.aulaDia[k]=aula}
 avisaGrupo(g,`${mat(g).n}, ${diaDe(f)}: la clase es en ${aula}`);anota(`cambió el aula de ${mat(g).n} del ${fmt(f)} a ${aula}`)};
const dialogoAula=gid=>{const con=abiertas().filter(g=>porVenir(g).length),g=con.find(o=>o.id===gid)??con[0];if(!g)return di('No quedan clases por delante');
 pedir(cab('horario','Cambiar el aula de un día'),`<div id="pf-ca">${cuerpoAula(con,g,!!gid)}</div>`,'Cambiar aula',d=>{
  const o=propio(d.g),f=d.f;if(!o||!porVenir(o).includes(f))return 'Elige un día.';
  if(!d.aula)return 'No hay aulas libres a esa hora.';
  if(d.aula===aulaDe(o,f,turnos(o,f)[0]))return 'Esa ya es el aula de ese día.';
  cambiaAula(o,f,d.aula);di('Aula cambiada')})};

/* Menú lateral: la materia abierta se despliega y muestra sus secciones como enlaces */
const enlaceSeccion=(g,[k,n,i],aqui)=>{const[cuantos,que]=(!g.cerrado&&PENDIENTE[k]?.(g))||[0],nombre=cuantos?`${n}, ${k==='plan'?que:`${cuantos} ${que}`}`:n;
 return `<li><a class="nv pf-sec" id="pf-mn-${g.id}-${k}" href="#prof-materia-${g.id}-${k}" aria-label="${nombre}" data-nombre="${nombre}" ${k===aqui?'aria-current="page"':''}>${ic(i)}<span>${n}</span>${cuantos?`<em class="n" aria-hidden="true">${cuantos}</em>`:''}</a></li>`};
const menuMaterias=()=>{const l=mias(),abierto=V==='materia'||V==='calificar'?actual():null,s=seccion();
 return '<p class="gl" id="pf-gl">Mis materias</p>'+(l.length?`<nav class="pf-mats" aria-labelledby="pf-gl"><ul>${l.map(g=>{const si=g===abierto;
  return `<li class="co" style="${co(g)}"><a class="nv mt pf-mt" id="pf-mn-${g.id}" href="#prof-materia-${g.id}-notas" aria-expanded="${si}" ${si?'aria-current="true"':''} data-nombre="${esc(`${mat(g).n}, grupo ${g.cod}${g.cerrado?', cerrada':''}`)}">${ico(g,1)}<span>${esc(mat(g).n)} <em>${g.cerrado?'Cerrada':esc(g.cod)}</em></span>${ic('der')}</a>${si?`<ul class="pf-secs" aria-label="${esc(`Secciones de ${mat(g).n}`)}">${SECCIONES.map(x=>enlaceSeccion(g,x,s)).join('')}</ul>`:''}</li>`}).join('')}</ul></nav>`:'<p class="gl">Sin materias asignadas</p>')};

/* En el teléfono el menú es un cajón; en escritorio se puede reducir a iconos, y eso se recuerda */
const TEL=matchMedia('(max-width:820px)');
let mini=false,tMenu;try{mini=localStorage.getItem('nextgrade_menu')==='mini'}catch{}
const reducido=()=>mini&&!TEL.matches;
const pintaMenu=()=>{const r=reducido(),b=$('#pf-red'),n=r?'Ampliar menú':'Reducir menú';
 document.body.classList.toggle('pf-mini',r);
 if(b){b.innerHTML=ic(r?'der':'izq');b.setAttribute('aria-expanded',!r);b.setAttribute('aria-label',n);b.dataset.tip=n}
 /* Reducido, cada icono dice qué es al pasar el puntero o enfocarlo */
 for(const a of $$('#side nav a'))if(r)a.dataset.tip=a.dataset.nombre??a.textContent;else delete a.dataset.tip};
/* La sección actual queda a la vista aunque el menú no quepa entero. Se mueve solo el menú, nunca la página */
const aLaVista=()=>{const m=$('#side'),a=m.querySelector('[aria-current=page]');if(!a)return;const v=m.getBoundingClientRect(),r=a.getBoundingClientRect(),techo=v.top+m.querySelector('.logo').offsetHeight;
 if(r.top<techo)m.scrollTop-=techo-r.top+8;else if(r.bottom>v.bottom)m.scrollTop+=r.bottom-v.bottom+8};
const cajon=()=>document.body.classList.contains('open');
/* Con el cajón abierto, lo de detrás no se puede tocar ni recorrer con el teclado */
const sincroniza=()=>{const p=R==='prof',abre=p&&TEL.matches&&cajon(),h=$('.ham');
 $('#app>div').inert=abre;if(p)h.setAttribute('aria-expanded',abre);else h.removeAttribute('aria-expanded')};
const abreCajon=()=>{document.body.classList.add('open');sincroniza();aLaVista();($('#side [aria-current=page]')??$('#side nav a'))?.focus()};
const cierraCajon=()=>{document.body.classList.remove('open');sincroniza();$('.ham').focus()};

ROL.prof={
 tabs:SECCIONES.map(x=>x[0]),porRuta:true,
 antes(){sincroniza();try{$('#tip').hidePopover()}catch{}},
 cabeza:()=>'<button type="button" class="pf-red" id="pf-red" data-a="reducirMenu"></button>',
 nav:()=>[['inicio','Inicio','inicio'],['agenda','Agenda','fecha'],['horario','Horario','horario']],
 aqui:(v,id)=>{if(v==='calificar'){const g=grp(tarea(id)?.g);return g&&mat(g).n}if(v==='materia'&&grp(id).prof===yo())return NOMBRE_SEC[seccion()]},
 lateral:menuMaterias,
 hallar:()=>{const l=mias();return[...l.map(g=>({t:mat(g).n,s:`Materia, grupo ${g.cod}${g.cerrado?', cerrada':''}`,g,go:'prof-materia-'+g.id})),
  ...l.map(g=>({t:'Plan del curso',s:nombreG(g),i:'plan',g,go:'prof-materia-'+g.id+'-plan'})),
  ...l.flatMap(g=>tareas(g).map(t=>({t:t.n,s:`Asignación de ${nombreG(g)}, ${fmt(aplica(t))}`,i:'tareas',g,a:'tarea',id:t.id}))),
  ...l.flatMap(g=>g.list.map(s=>({t:usr(s).n,s:`Estudiante de ${nombreG(g)}, ${usr(s).m}`,i:'personas',g,a:'ficha',id:g.id+'|'+s})))]},
 vistas:{inicio,horario,agenda,materia:vMateria,calificar:vCalificar},
 acc:{
  /* Navegación */
  menu(){cajon()?cierraCajon():abreCajon()},
  reducirMenu(){mini=!mini;try{localStorage.setItem('nextgrade_menu',mini?'mini':'ancho')}catch{}try{$('#tip').hidePopover()}catch{}
   /* El ancho cambia con una transición breve, solo al pulsar: al cargar no se mueve nada */
   document.body.classList.add('pf-mueve');pintaMenu();aLaVista();clearTimeout(tMenu);tMenu=setTimeout(()=>document.body.classList.remove('pf-mueve'),300)},
  abrir(id){const[gid,tab]=id.split('|');for(const d of $$('dialog[open]'))d.close();ir(`prof-materia-${gid}-${tab}`)},
  calificar(id){const[tid,s]=id.split('|'),t=tarea(tid),g=t&&grp(t.g);if(!g||g.prof!==yo())return;for(const d of $$('dialog[open]'))d.close();
   U.prof.foco=s?pub(tid,s)!=null?'pf-cg-'+s:t.rub?'pf-c0-'+s:'pf-pt-'+s:null;ir('prof-calificar-'+tid)},
  ira(id){const[gid,tab,foco]=id.split('|');U.prof.foco=foco||null;ir(`prof-materia-${gid}-${tab}`)},
  verAyuda(){const e=$('#pf-ayuda');e.scrollIntoView();e.focus({preventScroll:true})},
  enfocar(id){const e=document.getElementById(id);e?.focus({preventScroll:true});e?.scrollIntoView({block:'center'})},
  sinMateria(){di('Todavía no tienes una materia abierta')},
  escribir(id){const[gid,s]=id.split('|'),g=grp(gid);if(g?.prof!==yo()||g.cerrado)return;$('#sheet').close();redactar(g,s)},
  verNotas(id){const[gid,s]=id.split('|'),t=tareas(grp(gid))[0];$('#sheet').close();U.prof.foco=t?`pf-n-${t.id}-${s}`:null;ir(`prof-materia-${gid}-notas`)},
  /* Detalle de una asignación */
  tarea(id){const t=tarea(id),g=t&&grp(t.g);if(!g||g.prof!==yo())return;const c=cuentaCal(g,t),p=publicado(g);
   panel(cab('tareas',esc(t.n)),`${esc(catDe(t)?.n??'')} de ${esc(mat(g).n)}`,`<dl><dt>Fecha</dt><dd>${mayus(largo(aplica(t)))}</dd>${t.real?`<dt>Fecha oficial</dt><dd>${mayus(largo(t.d))}</dd>`:''}<dt>Peso</dt><dd>${f1(t.w)} %</dd><dt>Puntos</dt><dd>${esc(puntosCortos(t))}</dd><dt>Publicadas</dt><dd>${c.p} de ${g.list.length}</dd><dt>En borrador</dt><dd>${c.dr}</dd><dt>Sin calificar</dt><dd>${c.sin}</dd></dl><p class="pf-txt">${t.t?esc(t.t):'Sin instrucciones'}</p>${p?reparto(g,t):'<p class="m">El plan está en borrador: todavía no se ponen notas.</p>'}${conNotas(t)&&!g.cerrado&&!esAsis(t)?'<p class="m">Ya tiene notas: la fecha no se puede cambiar.</p>':''}<div class="act">${!mueve(g,t)?'':`<button class="btn" data-a="mover" data-id="${t.id}">${t.fin?'Fecha adelantada':'Mover fecha'}</button>`}${p?`<button class="btn p" data-a="calificar" data-id="${t.id}">${g.cerrado?'Ver notas':'Calificar'}</button>`:`<button class="btn p" data-a="abrir" data-id="${g.id}|plan">Ir al plan</button>`}</div>`)},
  mover(id){const t=tarea(id),g=t&&grp(t.g);if(!g||g.prof!==yo()||!mueve(g,t))return;$('#sheet').close();dialogoFecha(t)},
  ficha(id){const[gid,s]=id.split('|'),g=grp(gid);if(g?.prof===yo())ficha(g,s)},
  /* Mensaje privado a quien necesita ayuda: viene sugerido y se puede cambiar */
  ayudar(id){const[gid,s]=id.split('|'),g=grp(gid);if(g?.prof!==yo()||g.cerrado||!g.list.includes(s))return;const u=usr(s),x=necesitan([g]).find(x=>x.s===s);
   pedir(cab('ayuda',`Escribirle a ${esc(u.n)}`),`<p class="m">${esc(nombreG(g))}. Solo ${esc(conCorreo(s))} verá este mensaje.</p><label class="f">Asunto<input name="t" id="pf-at" maxlength="80" autocomplete="off" value="${esc(`Quiero ayudarte en ${mat(g).n}`.slice(0,80))}"></label><label class="f">Mensaje<textarea name="x" id="pf-ax" maxlength="600" rows="7">${esc(sugerido(g,s,x?.m??[]))}</textarea></label><p class="m">Puedes cambiarlo. Después de enviarlo no se puede editar.</p>`,'Enviar mensaje',(d,f)=>enviarAviso(g,s,d,f))},
  /* Plan del curso */
  nueva(){const g=abierta();if(!g)return;if(!admiten(g).length)return ROL.prof.acc.abrir(g.id+'|plan');formTarea({g})},
  nuevaEn(cat){const g=abierta();if(g)formTarea({g,cat})},
  editarTarea(id){const g=abierta(),t=tarea(id);if(g&&t?.g===g.id)formTarea({g,t})},
  criMas(){$('#pf-cris').insertAdjacentHTML('beforeend',filaCri());$('#pf-cris li:last-child input').focus()},
  criMenos(_,b){b.closest('li').remove();sumaRub();$('#pf-crimas').focus()},
  eliminar(id){const g=abierta(),t=tarea(id);if(!g||t?.g!==g.id||conNotas(t)||!libre(catDe(t)))return;const c=catDe(t),quedan=deCat(g,c).length-1;
   pedir(cab('tareas','Borrar asignación'),`<p>Vas a borrar <b>${esc(t.n)}</b> de ${esc(mat(g).n)}.</p><p class="m">${quedan?`Los ${f1(c.w)} % de ${esc(c.n)} se reparten entre las ${quedan} que quedan.`:`${esc(c.n)} se queda sin asignaciones.`}</p>`,'Borrar',()=>{borraTareas([t]);repesar(g);anota(`borró ${t.n} de ${mat(g).n}`)},{peligro:true})},
  plantilla(){const g=abierta();if(!g||publicado(g)||g.plan.cats.length)return;
   for(const[n,tipo,w]of PLANTILLA){const c={id:'c'+ ++S.seq,n,tipo,w};g.plan.cats.push(c);ajustaCat(g,c)}
   anota(`usó la plantilla del plan en ${mat(g).n}`);pintar();di('Plantilla lista. Agrega las asignaciones')},
  nuevaCat(){const g=abierta();if(g&&!publicado(g))dialogoCat(g)},
  editarCat(id){const g=abierta(),c=g?.plan.cats.find(c=>c.id===id);if(c&&!publicado(g))dialogoCat(g,c)},
  eliminarCat(id){const g=abierta(),c=g?.plan.cats.find(c=>c.id===id);if(!c||publicado(g))return;const l=deCat(g,c);
   pedir(cab('ponderacion','Borrar categoría'),`<p>Vas a borrar <b>${esc(c.n)}</b>${l.length?` y sus ${pl(l.length,'asignación','asignaciones')}`:''}.</p>`,'Borrar',()=>{borraTareas(l);g.plan.cats=g.plan.cats.filter(x=>x!==c);repesar(g);anota(`borró la categoría ${c.n} en ${mat(g).n}`)},{peligro:true})},
  copiarPlan(){const g=abierta();if(g&&!publicado(g))dialogoCopia(g)},
  publicarPlan(){const g=abierta();if(!g||publicado(g)||fallasPlan(g.plan.cats,tareas(g)).length)return;
   pedir(cab('ponderacion','Publicar el plan'),`<p>El grupo verá las categorías, los pesos y las asignaciones, y recibirá un aviso.</p><p class="m">Después los pesos solo cambian con «Ajustar pesos», y queda registrado.</p>`,'Publicar plan',()=>{
    g.plan.estado='publicado';g.plan.pub=HOY;repesar(g);avisaGrupo(g,`Ya está el plan del curso de ${mat(g).n}`,'est-materia-'+g.id);anota(`publicó el plan de ${mat(g).n}, grupo ${g.cod}`);di('Plan publicado')})},
  ajustar(){const g=abierta();if(g&&publicado(g))dialogoAjuste(g)},
  /* Calificar y corregir */
  marcar(id){const x=calificando(),[s,m]=id.split('|');if(!x)return;const{g,t}=x;
   ponBorrador(t,s,{pts:null,cr:null},borrador(t.id,s)===m?null:m);
   for(const e of $$(`#main .pf-cls input[data-s="${s}"]:not([data-col=co])`)){e.value='';e.removeAttribute('aria-invalid')}
   refrescaFila(g,t,s);errorCal()},
  completar(id){const x=calificando(),[,m]=id.split('|');if(!x)return;const{g,t}=x,l=faltantes(g,t).filter(s=>borrador(t.id,s)==null);
   for(const s of l)ponBorrador(t,s,{},m);pintar();di(l.length?`${pl(l.length,'estudiante','estudiantes')} con «${MARCA[m]}» en borrador`:'No falta nadie')},
  publicar(){const x=calificando();if(!x)return;const{g,t}=x,asis=esAsis(t);
   if(antesDeFecha(t)||asis&&HOY<ultimaClase(g))return;
   const mal=$('#main .pf-cls [aria-invalid=true]');if(mal){di('Corrige los valores marcados en rojo antes de publicar');mal.focus();return}
   const n=asis?faltantes(g,t).length:cuentaCal(g,t).dr,sin=asis?0:faltantes(g,t).filter(s=>borrador(t.id,s)==null).length;
   if(!n)return;
   pedir(cab('notas',`Publicar ${pl(n,'nota','notas')}`),`<p>Se publica solo <b>${esc(t.n)}</b>: ${pl(n,'nota','notas')}. ${sin?`${sin===1?'Falta 1 nota':`Faltan ${sin} notas`} por calificar.`:'No falta ninguna.'}</p><p class="m">Los estudiantes las ven de inmediato. Después solo se cambian con una corrección, con motivo y prueba.</p>`,'Publicar',()=>{
    if(asis)for(const s of faltantes(g,t))ponBorrador(t,s,{pts:notaAsis(g,s),cr:null});
    const k=publicar(g,t);di(`Publicaste ${pl(k,'nota','notas')}`);festeja('#main .pf-mh>.ico','#per')})},
  corregir(id){const[tid,s]=id.split('|'),t=tarea(tid),g=t&&grp(t.g);if(g?.prof!==yo()||pub(tid,s)==null)return;$('#sheet').close();dialogoCorregir(t,s)},
  grupo(id){const t=tarea(id),g=t&&grp(t.g);if(g?.prof===yo()&&puedeCorregir(g))dialogoGrupo(t)},
  acumulado(id){const g=grp(id);if(g?.prof===yo()&&sem8(g))dialogoAcumulado(g)},
  responder(id){const r=S.revis.find(r=>r.id===id),g=r&&grp(tarea(r.t)?.g);if(!g||g.prof!==yo())return;U.prof.foco='pf-rv-'+r.id;ir(`prof-materia-${g.id}-correcciones`)},
  mantener(id){const r=S.revis.find(r=>r.id===id),k=r&&tarea(r.t),g=k&&grp(k.g);if(!g||g.prof!==yo()||r.estado!=='pendiente')return;const u=usr(r.s);
   pedir(cab('revision','Mantener la nota'),`<p><b>${esc(u.n)}</b>, ${esc(k.n)} de ${esc(mat(g).n)}<br><span class="m">${esc(u.m)}. Nota actual: <b>${leer(pub(r.t,r.s))}</b></span></p>${motivoDe(r)}<label class="f">Tu respuesta<textarea name="resp" id="pf-mr" maxlength="400" aria-describedby="pf-mra" placeholder="Por qué la nota se queda igual"></textarea></label><p class="m" id="pf-mra">La verá el estudiante. Mínimo 15 caracteres.</p>`,'Mantener la nota',(d,f)=>{
    const x=d.resp.trim();if(x.length<15){f.elements.resp.setAttribute('aria-invalid','true');f.elements.resp.focus();return 'Escribe una respuesta de al menos 15 caracteres.'}
    mantenerNota(id,x);di(`Respondiste a ${u.n}: la nota se mantiene`)});$('#pf-mr').focus()},
  /* Asistencia y clases */
  lista(id){const[gid,f]=id.split('|');fijaFecha(grp(gid),f);ir(`prof-materia-${gid}-asistencia`)},
  asis(s,b){const g=abierta();if(!g)return;const f=fechaLista(g);fijaFecha(g,f);marcaAsis(g,f,s,{...delDia(g,f,s),e:b.dataset.e});pintaFila(g,f,s);pintaPie(g,f)},
  faltantesPresentes(){const g=abierta();if(!g)return;const f=fechaLista(g),l=g.list.filter(s=>!delDia(g,f,s));if(!l.length)return di('No falta nadie por marcar');fijaFecha(g,f);for(const s of l){marcaAsis(g,f,s,{e:'P'});pintaFila(g,f,s)}pintaPie(g,f)},
  guardarLista(){const g=abierta();if(!g)return;const f=fechaLista(g),antes=S.asis[g.id+'|'+f];if(!cambiadas(g,f).length)return;
   const sin=g.list.filter(s=>!delDia(g,f,s));
   if(!antes&&sin.length){const p=$('#pf-lerr');p.textContent=`${sin.length===1?'Falta':'Faltan'} ${sin.length} por marcar antes de guardar.`;p.hidden=false;$(`#pf-as-${sin[0]}-P`).focus();return}
   if(antes&&f<HOY)return pedir(cab('asistencia','Corregir la lista'),`<p>${mayus(diaDe(f))}. Esta lista ya estaba guardada.</p><label class="f">Motivo del cambio<input name="m" id="pf-lm" maxlength="80" autocomplete="off"></label>`,'Guardar cambios',d=>{const m=d.m.trim();if(m.length<5)return 'Escribe un motivo breve.';guardaLista(g,f,m)});
   guardaLista(g,f);pintar();$('#pf-clase').focus({preventScroll:true})},
  cancelarClase:gid=>dialogoCancelar(gid),
  cambiarAula:gid=>dialogoAula(gid),
  reponer(id){const[gid,f]=id.split('|'),g=propio(gid);if(g&&S.canc[id]&&!reposicionDe(g,f))dialogoReponer(g,f)},
  /* Avisos */
  nuevoAviso(){const g=abierta();if(g)redactar(g)},
  borrarAviso(id){const g=abierta(),c=S.comun.find(c=>c.id===id);if(!g||c?.g!==g.id)return;
   pedir(cab('avisos','Eliminar aviso'),`<p><b>${esc(c.t)}</b> deja de verse para ${c.para?esc(conCorreo(c.para)):'el grupo'} y se borra su notificación.</p>`,'Eliminar',()=>{S.comun=S.comun.filter(x=>x!==c);S.avisos=S.avisos.filter(a=>a.c!==id);anota(`eliminó un aviso en ${mat(g).n}`);di('Aviso eliminado')},{peligro:true})},
  /* Estudiantes */
  matricular(s){const g=abierta();if(!g)return;const m=impide(g,s);if(m)return di(m);matricular(g,s);U.prof.tarde={g:g.id,s:[s]};di(`Matriculaste a ${usr(s).n}`);pintar();const i=$('#pf-buscar');if(i){i.focus({preventScroll:true});i.setSelectionRange(i.value.length,i.value.length)}},
  matricularVarios(){const g=abierta();if(!g)return;const l=tanda(g,U.prof.v?.[g.id]??'').filter(x=>!x.no);if(!l.length)return;
   for(const x of l)matricular(g,x.u.id);U.prof.tarde={g:g.id,s:l.map(x=>x.u.id)};U.prof.v[g.id]='';pintar();$('#pf-varios')?.focus({preventScroll:true});di(`Matriculaste a ${pl(l.length,'estudiante','estudiantes')}`)},
  ampliar(){const g=abierta();if(!g||g.cupo>=g.tope)return;
   pedir(cab('estudiantes','Ampliar cupo'),`<p>Hay ${g.cupo} cupos y ${g.list.length} ocupados. Puedes llegar hasta ${g.tope}.</p><label class="f">Cupo nuevo<input name="c" id="pf-cu" inputmode="numeric" maxlength="3" autocomplete="off" value="${g.cupo+1}"></label>`,'Ampliar',d=>{
    const c=d.c.trim();if(!/^\d+$/.test(c)||+c<=g.cupo||+c>g.tope)return `Escribe un número de ${g.cupo+1} a ${g.tope}.`;
    anota(`amplió el cupo de ${mat(g).n}, grupo ${g.cod}, de ${g.cupo} a ${+c}`);g.cupo=+c;di('Cupo ampliado')})},
  retirar(s){const g=abierta();if(!g||HOY>limiteRetiro(g)||!g.list.includes(s))return;const u=usr(s),n=tareas(g).filter(t=>pub(t.id,s)!=null).length;
   pedir(cab('estudiantes',`Anotar retiro de ${esc(u.n)}`),`<p>El retiro lo pide el estudiante a su unidad académica. Aquí lo anotas cuando ya está aprobado.</p><p class="m">${esc(u.m)} sale de la lista, aparece con R y recibe un aviso.${n?` Sus notas publicadas se conservan.`:''}</p><label class="f">Motivo<textarea name="motivo" id="pf-rmot" maxlength="160"></textarea></label>`,'Anotar retiro',d=>{
    const x=d.motivo.trim();if(x.length<5)return 'Escribe el motivo.';retirar(g,s,x);di(`Anotaste el retiro de ${u.n}`)},{peligro:true})},
  noRetiro(s){const g=abierta();if(!g||!retirado(g,s))return;const u=usr(s);
   pedir(cab('estudiantes','Deshacer retiro'),`<p><b>${esc(u.n)}</b> vuelve a la lista de ${esc(mat(g).n)} con sus notas.</p><label class="f">Motivo<textarea name="motivo" id="pf-nrm" maxlength="160"></textarea></label>`,'Deshacer retiro',d=>{
    const x=d.motivo.trim();if(g.list.length>=g.cupo)return 'El grupo está lleno: amplía el cupo primero.';
    if(S.grupos.some(o=>o!==g&&o.m===g.m&&!o.cerrado&&o.list.includes(s)))return 'Ya está en otro grupo de esta materia.';
    if(x.length<5)return 'Escribe el motivo.';deshacerRetiro(g,s,x);di(`${u.n} vuelve a la lista`)})},
  exentarTarde(){const g=abierta(),x=U.prof.tarde;if(!g||!x)return;let n=0;
   for(const s of x.s)if(g.list.includes(s))for(const t of vencidasDe(g,s)){ponBorrador(t,s,{},'EX');n++}
   U.prof.tarde=null;pintar();di(`${pl(n,'exención queda','exenciones quedan')} en borrador. Publícalas en cada asignación`)},
  dejarTarde(){U.prof.tarde=null;pintar()},
  copiar(){const g=actual();if(!g)return;const texto=g.list.map(s=>{const u=usr(s);return[u.n,u.ced,u.m].join('\t')}).join('\n');
   Promise.resolve().then(()=>navigator.clipboard.writeText(texto)).then(()=>di(`Copiaste ${pl(g.list.length,'estudiante','estudiantes')}. Ya puedes pegar la lista`),()=>panel(cab('estudiantes','Copia la lista a mano'),'El navegador no permitió copiar. Selecciona el texto y cópialo.',`<textarea readonly rows="10" aria-label="Lista del grupo" onfocus="this.select()">${esc(texto)}</textarea>`))},
  /* Cierre */
  rebaja(id){const g=abierta(),[s,v]=id.split('|');if(!g||!g.list.includes(s))return;g.baja[s]=v==='1';
   anota(`decidió ${v==='1'?'bajar':'no bajar'} la letra de ${usr(s).n} por ausencias en ${mat(g).n}`);pintar()},
  cerrarMateria(){const g=abierta();if(!g||faltaCierre(g).length)return;
   pedir(cab('cierre','Cerrar materia'),`<p>Vas a cerrar <b>${esc(mat(g).n)}</b>, grupo ${esc(g.cod)}, con ${pl(g.list.length,'estudiante','estudiantes')}.</p><p class="m">Cada estudiante recibe su nota final. ${HOY<=cierreDe(g)?`Podrás reabrirla hasta el ${completa(cierreDe(g))}.`:'El cierre de notas ya pasó: no podrás reabrirla.'}</p>`,'Cerrar materia',()=>{const f=faltaCierre(g);if(f.length)return f.join('. ');cerrar(g);di(`Cerraste ${mat(g).n}`);festeja('.pf-cerrada>svg','#main .pf-cierre h1','#per')})},
  reabrir(){const g=actual();if(!g||!puedeReabrir(g))return;
   pedir(cab('cierre','Reabrir materia'),`<p><b>${esc(mat(g).n)}</b>, grupo ${esc(g.cod)}. El grupo recibe un aviso y tendrás que cerrarla otra vez.</p><label class="f">Motivo<textarea name="motivo" id="pf-rem" maxlength="200"></textarea></label>`,'Reabrir',d=>{
    const x=d.motivo.trim();if(x.length<10)return 'Explica el motivo con al menos 10 caracteres.';reabrir(g,x);di(`Reabriste ${mat(g).n}`)})},
  async acta(tipo){const g=actual();if(!g?.cerrado||!descargas)return;try{await descargas.save({filename:`${actaDatos(g).archivo}.${tipo}`,data:tipo==='pdf'?actaPDF(g):actaExcel(g)});di('Acta descargada')}catch{di('No se descargó el acta. Puedes intentarlo de nuevo o copiarla')}},
  actaCopiar(){const g=actual();if(!g?.cerrado)return;const x=actaTexto(g);Promise.resolve().then(()=>navigator.clipboard.writeText(x)).then(()=>di('Copiaste el acta. Ya puedes pegarla'),()=>panel(cab('acta','Copia el acta a mano'),'El navegador no permitió copiar. Selecciona el texto y cópialo.',`<textarea readonly rows="14" aria-label="Acta final" onfocus="this.select()">${esc(x)}</textarea>`))},
  /* Agenda */
  agMes(id){U.prof.agMes=Math.max(MESES_AG[0],Math.min(MESES_AG.at(-1),(U.prof.agMes??4)+ +id));pintar()},
  agDia:f=>panelDia(f),
  agNueva(f){const l=paraTareas(),g=l.find(o=>o.id===U.prof.agMat)??l[0];if(!g)return di('Primero arma el plan del curso');$('#sheet').close();formTarea({g,fecha:f,elegir:true})}
 },
 entra:{
  pts(_,el){escribePuntos(el)},
  crit(_,el){escribePuntos(el,+el.dataset.col.slice(1))},
  coment(v,el){const x=calificando();if(x)ponBorrador(x.t,el.dataset.s,{c:v.trim()})},
  motivo(v,el){const g=abierta();if(!g)return;const f=fechaLista(g);fijaFecha(g,f);marcaAsis(g,f,el.dataset.s,{e:'J',m:v});pintaPie(g,f)},
  buscar(v){const g=abierta();if(!g)return;(U.prof.q??={})[g.id]=v;$('#pf-res').innerHTML=resultados(g,v)},
  varios(v){const g=abierta();if(!g)return;(U.prof.v??={})[g.id]=v;const n=tanda(g,v).filter(x=>!x.no).length,b=$('#pf-vm');$('#pf-vp').innerHTML=vistaTanda(g,v);b.disabled=!n;b.textContent=txtTanda(n)},
  fer(v,el){el.closest('.pf-fc').querySelector('.pf-fer').textContent=avisoDia(v)},
  ajuste(){const g=abierta();if(g)$('#pf-ajv').innerHTML=vistaAjuste(g,pesosNuevos(g))},
  puntosRub(){sumaRub()},
  fechaNueva(v,el){$('#pf-mdm').textContent=avisoFecha(tarea(el.dataset.t),v)},
  grupoValor(v,el){const t=tarea(el.dataset.t);$('#pf-gp').innerHTML=vistaGrupo(grp(t.g),t,$('#pf-gm').value,v)},
  corrPts(_,el){const t=tarea(el.dataset.t),f=el.form,v=t.rub?t.rub.map((c,i)=>numero(f.elements['c'+i].value,c.p)):[numero(f.elements.p.value,t.max)],n=notaDe(t,v);
   $('#pf-cres').innerHTML=n?`Nota nueva <b class="n">${f1(n.a)}</b> ${LT(n.a)}`:''}
 },
 cambia:{
  clase(v){const g=abierta();if(!g)return;fijaFecha(g,v);pintar()},
  especial(v,el){const g=abierta(),s=el.dataset.s;if(!g||!g.list.includes(s))return;if(v)g.esp[s]=v;else delete g.esp[s];
   anota(v?`marcó ${v} a ${usr(s).n} en ${mat(g).n}`:`quitó la marca especial de ${usr(s).n} en ${mat(g).n}`);pintar()},
  agMat(v){U.prof.agMat=v;pintar()},
  copiaOrigen(v){const g=abierta(),o=grp(v);if(g&&o)$('#pf-cpv').innerHTML=vistaCopia(g,o)},
  tipoCorr(v){for(const e of $$('#pf-cpts input'))e.disabled=!!v;if(v)$('#pf-cres').textContent=''},
  conRub(_,el){$('#pf-brub').hidden=!el.checked;$('#pf-bmax').hidden=el.checked;sumaRub()},
  guardaRub(_,el){$('#pf-bnr').hidden=!el.checked},
  rubGuardada(v){const r=S.rubs.find(r=>r.id===v);if(!r)return;$('#pf-cris').innerHTML=r.cr.map(c=>filaCri(c)).join('');sumaRub()},
  catTarea(v,el){const g=propio(el.form.elements.g.value);if(g)$('#pf-vale').textContent=valeNueva(g,v)},
  grupoTarea(v){const g=propio(v);if(!g)return;const c=admiten(g)[0];$('#pf-ncatg').innerHTML=opcionesCat(g,c.id);$('#pf-vale').textContent=valeNueva(g,c.id)},
  conRepo(_,el){$('#pf-brep').hidden=!el.checked;pintaRepo()},
  repo(){if($('#pf-rf'))pintaRepo()},
  grupoCancela(v){const g=propio(v);if(g)$('#pf-cc').innerHTML=cuerpoCancelar(abiertas().filter(o=>cancelables(o).length),g,false);$('#pf-dg')?.focus()},
  grupoAula(v){const g=propio(v);if(g)$('#pf-ca').innerHTML=cuerpoAula(abiertas().filter(o=>porVenir(o).length),g,false);$('#pf-dg')?.focus()},
  fechaAula(v,el){const g=propio(el.form.elements.g.value);if(g)$('#pf-aa').innerHTML=opcionesAula(g,v)},
  grupoModo(v,el){const t=tarea(el.dataset.t),i=$('#pf-gv');i.value='';$('#pf-gl').textContent=v==='sumar'?'Puntos a sumar':'Total nuevo de puntos';$('#pf-gp').innerHTML=vistaGrupo(grp(t.g),t,v,'')}
 },
 luego(){const g=V==='materia'||V==='calificar'?actual():null;
  /* En el teléfono no se ve el menú: la barra dice la materia y la sección */
  if(g)$('#per').innerHTML=`<small>${esc(mat(g).n)}</small><span>${NOMBRE_SEC[seccion()]}</span>`;
  pintaMenu();aLaVista();
  const w=$('#main .pf-tw');if(w)w.scrollLeft=U.prof.sx?.[ID]??0;
  /* Si la tira de clases no cabe, se ven las más recientes */
  for(const e of $$('#main .pf-tira'))e.scrollLeft=e.scrollWidth;
  const f=U.prof.foco;if(f){U.prof.foco=null;requestAnimationFrame(()=>{const e=document.getElementById(f);e?.focus({preventScroll:true});e?.scrollIntoView({block:'nearest',inline:'nearest'})})}}
};
const sumaRub=()=>{const tot=$$('#dlg [name=cp]').reduce((a,e)=>a+(numero(e.value,1000)??0),0),p=$('#pf-rubt');if(p)p.innerHTML=`Total <b class="n">${f1(tot)}</b> puntos`};

/* Cajón del teléfono. Elegir algo en él lo cierra, también si es la página en la que ya se está */
new MutationObserver(sincroniza).observe(document.body,{attributeFilter:['class']});
document.addEventListener('keydown',e=>{if(R==='prof'&&e.key==='Escape'&&TEL.matches&&cajon()&&!$('dialog[open]'))cierraCajon()},true);
document.addEventListener('click',e=>{if(R==='prof'&&TEL.matches&&cajon()&&e.target.closest?.('#side a'))cierraCajon()});
TEL.addEventListener('change',()=>{if(R!=='prof')return;document.body.classList.remove('open');sincroniza();pintaMenu()});
/* En el menú el detalle sale a un lado, para no tapar los demás iconos */
const ubicaTip=m=>{if(R!=='prof'||!m?.dataset?.tip||!m.closest('#side'))return;const q=$('#tip'),r=m.getBoundingClientRect();q.style.left=r.right+12+'px';q.style.top=Math.max(8,Math.min(innerHeight-q.offsetHeight-8,r.top+(r.height-q.offsetHeight)/2))+'px'};
for(const t of['pointerover','focusin'])document.addEventListener(t,e=>ubicaTip(e.target.closest?.('[data-tip]')));
document.addEventListener('scroll',()=>ubicaTip(document.activeElement),true);
/* Teclado y foco de los campos propios. Enter baja a la fila siguiente en la misma columna */
/* Campos de notas, puntos y pesos: solo entran números, con un decimal como máximo. Lo demás no se escribe y queda el valor anterior.
   Va en captura para limpiar el campo antes de que se guarde. La coma se convierte en punto */
const NUMERICO='input[inputmode=decimal],input[inputmode=numeric]',valido=new WeakMap();
document.addEventListener('focusin',e=>{if(e.target.matches?.(NUMERICO))valido.set(e.target,e.target.value)});
document.addEventListener('input',e=>{const el=e.target;if(R!=='prof'||!el.matches?.(NUMERICO))return;
 const decimal=el.inputMode==='decimal',v=el.value.replace(',','.'),pos=el.selectionStart;
 if((decimal?/^(\d+(\.\d?)?)?$/:/^\d*$/).test(v)){if(v!==el.value){el.value=v;el.setSelectionRange(pos,pos)}valido.set(el,v);return}
 const antes=valido.get(el)??'',p=Math.max(0,Math.min(antes.length,pos-(el.value.length-antes.length)));
 el.value=antes;el.setSelectionRange(p,p);
 di(!decimal?'Aquí solo van números enteros':/[^\d.]/.test(v)?'Aquí solo van números':'Escribe un número con un decimal como máximo')},true);
document.addEventListener('keydown',e=>{if(R!=='prof'||e.key!=='Enter'||!e.target.matches?.('.pf-cls input[data-col]'))return;e.preventDefault();
 const c=$$(`#main .pf-cls input[data-col="${e.target.dataset.col}"]`),x=c[c.indexOf(e.target)+(e.shiftKey?-1:1)];x?.focus()});
document.addEventListener('focusin',e=>{if(e.target.matches?.('.pf-cls input[data-col]:not([data-col=co])'))e.target.select()});
/* Al corregir un campo del diálogo se quita su marca de error */
document.addEventListener('input',e=>{if(R!=='prof'||!e.target.closest?.('#dlg'))return;e.target.removeAttribute('aria-invalid');const p=$('#er');if(p)p.hidden=true});
document.addEventListener('scroll',e=>{if(R==='prof'&&e.target.classList?.contains('pf-tw'))(U.prof.sx??={})[ID]=e.target.scrollLeft},true);
}
