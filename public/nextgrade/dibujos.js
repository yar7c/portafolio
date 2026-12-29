/* Dibujos de cada función. Un mismo dibujo identifica la función en el menú de accesos, en su encabezado y en su estado vacío.
   Solo usan los colores de la marca (nunca el de una materia): v esmeralda, a ámbar, p papel, s suave; t y f son trazos fuerte y fino. */
const DB=(()=>{const r=(x,y,w,h,q,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" class="${c}"/>`,o=(x,y,q,c)=>`<circle cx="${x}" cy="${y}" r="${q}" class="${c}"/>`,l=(d,c='t')=>`<path d="${d}" class="${c}"/>`;
 const hoja=r(14,9,36,46,6,'p'),cal=r(10,13,44,41,7,'p')+l('M10 25V20a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v5z','v')+l('M21 9v8M43 9v8'),per=(x,y,c,k=1)=>o(x,y,6*k,c)+l(`M${x-10*k} ${y+20*k}c0-14 ${20*k}-14 ${20*k} 0z`,c),lapiz=l('M36 47l3-9 13-13 6 6-13 13z','a')+l('M36 47l3-9 13-13 6 6-13 13z');
 return{
 tareas:hoja+[19,31,43].map((y,i)=>r(19,y-4,8,8,2.5,i<2?'v':'s')+l(`M31 ${y}h13`,'f')).join('')+l('M21 19l2 2 3-4M21 31l2 2 3-4'),
 recordatorios:l('M17 43V29a15 15 0 0 1 30 0v14l4 5H13z','v')+l('M17 43V29a15 15 0 0 1 30 0v14l4 5H13zM27 53a5 5 0 0 0 10 0')+o(46,17,8,'a'),
 pasos:r(8,42,15,13,3,'s')+r(24,31,15,24,3,'v')+r(40,20,15,35,3,'v')+l('M47 20V7')+l('M47 7l11 4-11 5z','a'),
 estudio:o(32,35,21,'p')+l('M32 35V14a21 21 0 0 1 18.200 31.500z','v')+l('M32 35V23M32 35l9 5M27 7h10M32 7v7')+o(32,35,2.500,'a'),
 horario:cal+r(16,30,9,8,2.5,'v')+r(28,30,9,16,2.5,'a')+r(40,38,9,10,2.5,'v')+r(16,41,9,7,2.5,'s'),
 calendario:cal+[17,28,39].map((x,i)=>r(x,29,8,8,2.5,i===2?'a':'s')).join('')+r(17,40,8,8,2.5,'s')+r(28,40,8,8,2.5,'v')+r(39,40,8,8,2.5,'s'),
 simulador:r(8,12,48,40,8,'p')+l('M15 25h34M15 39h34','f')+l('M15 25h20M15 39h10')+o(36,25,6,'v')+o(25,39,6,'a'),
 plan:l('M18 16h12a8 8 0 0 1 8 8v0a8 8 0 0 0 8 8M18 16v30h14')+r(8,8,18,15,5,'v')+r(40,25,18,15,5,'a')+r(28,40,18,15,5,'p'),
 historial:r(8,10,48,44,8,'p')+l('M15 47h34','f')+l('M17 39l10-9 9 4 12-15')+o(17,39,3.500,'v')+o(27,30,3.500,'v')+o(36,34,3.500,'v')+o(48,19,4.500,'a'),
 apuntes:r(12,9,34,46,6,'p')+l('M12 15a6 6 0 0 1 6-6h2v46h-2a6 6 0 0 1-6-6z','v')+l('M26 20h13M26 28h9','f')+lapiz,
 avisos:l('M14 11h36a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H32L20 54V43h-6a6 6 0 0 1-6-6V17a6 6 0 0 1 6-6z','p')+l('M17 22h22M17 31h14','f')+o(50,14,8,'a'),
 asistencia:per(24,18,'v',1.250)+o(45,41,12,'p')+l('M39 41l4 5 8-9'),
 revision:hoja+l('M21 19h18M21 27h10','f')+o(38,37,10,'a')+o(38,37,10,'n')+l('M45 45l10 10'),
 notas:hoja+l('M21 34h20M21 42h13','f')+r(20,15,14,13,4,'v')+l('M24 21.500l2.500 3 4-5')+o(47,47,10,'a')+l('M43 47l3 3 5-6'),
 ponderacion:o(32,32,22,'p')+l('M32 32V10a22 22 0 0 1 22 22z','a')+l('M32 32h22A22 22 0 0 1 21 51z','v')+l('M32 10v22h22M32 32L21 51'),
 correccion:hoja+l('M21 19h20M21 27h20M21 35h9','f')+l('M20 27h22','a2')+lapiz,
 cierre:r(14,28,36,27,7,'v')+l('M21 28v-7a11 11 0 0 1 22 0v7')+o(32,39,4,'a')+l('M32 43v5'),
 acta:hoja+l('M21 18h22M21 26h22M21 34h11','f')+l('M39 45l-3 13 6-3 6 3-3-13z','v')+o(42,42,8,'a'),
 ayuda:o(32,32,23,'v')+o(32,32,10,'p')+l('M16 16l9 9M48 16l-9 9M16 48l9-9M48 48l-9-9','a3')+o(32,32,23,'n')+o(32,32,10,'n'),
 estudiantes:per(15,25,'s',.900)+per(49,25,'s',.900)+per(32,20,'v',1.300)+o(49,45,8,'a')+l('M45 45h8M49 41v8'),
 oferta:l('M32 17c-6-5-15-6-24-5v36c9-1 18 0 24 5 6-5 15-6 24-5V12c-9-1-18 0-24 5z','p')+l('M32 17c6-5 15-6 24-5v36c-9-1-18 0-24 5z','v')+l('M32 17v36')+l('M14 22c4 0 8 1 11 2M14 31c4 0 8 1 11 2','f')+l('M41 11v14l4-3 4 3V11z','a'),
 cuentas:r(7,14,50,37,7,'p')+per(22,26,'v',.850)+l('M37 26h13M37 34h9','f')+r(26,9,12,8,3,'a'),
 sistema:r(9,12,46,17,8.500,'v')+o(46,20.500,5.500,'p')+r(9,35,46,17,8.500,'s')+o(18,43.500,5.500,'a'),
 actividad:l('M17 12v40','f')+[14,32,50].map((y,i)=>o(17,y,6,['a','v','v'][i])+r(29,y-6,[26,20,24][i],12,4,'p')).join(''),
 avance:[13,29,45].map((y,i)=>r(8,y,48,9,4.500,'p')+r(8,y,[36,24,48][i],9,4.500,['v','a','v'][i])).join(''),
 aulas:r(16,8,32,47,4,'v')+l('M22 14l19-5v46H22z','p')+o(36,33,2.500,'a')+l('M10 55h44'),
 color:l('M32 9a23 23 0 0 0 0 46c5 0 5-4 4-7-2-5 1-8 6-8h6c4 0 7-3 7-8C55 18 45 9 32 9z','p')+o(21,30,4.500,'v')+o(28,20,4.500,'a')+o(40,21,4.500,'v')+o(23,41,4.500,'s'),
 buscar:o(28,28,18,'p')+l('M41 41l14 14')+l('M20 28h16M20 21h9','f')+o(28,28,18,'n')}})();
/* db(función, tamaño): el dibujo sobre su ficha suave */
const db=(n,t=56)=>`<span class="db" style="--t:${t}px" aria-hidden="true"><svg viewBox="0 0 64 64">${DB[n]??DB.tareas}</svg></span>`;
/* accesos([[función, nombre, detalle, destino]]): destino es una ruta o {a:acción, id} */
const accesos=l=>`<ul class="acs">${l.map(([n,t,d,go])=>`<li>${typeof go==='string'?`<a href="#${go}">`:`<button data-a="${go.a}" ${go.id?`data-id="${go.id}"`:''}>`}${db(n,60)}<b>${t}</b><small>${d}</small>${typeof go==='string'?'</a>':'</button>'}</li>`).join('')}</ul>`;
