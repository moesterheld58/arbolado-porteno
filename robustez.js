// El mismo motor y la misma geometría sirven a ambas páginas. Cada una conserva su estado.
let homeState, labState;
const toggles=['ash','hyb','only','base51','omit'];
function snapshotMap(){
 return {sample,current,scale,tx,ty,mode,view,species:scope(),plane:$('plane').value,lime:$('lime').value,checks:toggles.map(k=>$(k).checked)}
}
function switchMap(next){
 if(next===advanced)return;
 if(next)homeState=snapshotMap();else labState=snapshotMap();
 const old=next?labState:homeState;
 advanced=next;
 $(next?'labMap':'homeMap').append($('mapFrame'));
 $('options').hidden=$('compare').hidden=$('viewbar').hidden=!next;
 document.querySelector('#mapFrame .maphead>div').hidden=next;
 document.querySelector('#mapFrame .maplead').hidden=next;
 $('pop').style.display='none';
 if(!old){
  reset();sample=homeState.sample;$('scope').value=homeState.species;
  $('ash').checked=!scope();calc();select(homeState.current);
 }else{
  sample=old.sample;$('scope').value=old.species;
  $('plane').value=old.plane;$('lime').value=old.lime;
  toggles.forEach((k,i)=>$(k).checked=old.checks[i]);
  scale=old.scale;tx=old.tx;ty=old.ty;draw();
  set(old.mode);view=old.view;calc();select(old.current);
 }
}
function pairLabel(i){
 const c=comparison[i],f=mode===3?signed:pct;
 return '<span>Referencia <b>'+f(c.base.v)+'</b></span><span>Escenario <b>'+f(c.scenario.v)+'</b></span><span>Cambio <b>'+signed(c.diff.v)+'</b></span>'
}
const modeHelp={
 0:'Usá los filtros para retirar especies, cambiar el peso de los progenitores o restringir la evidencia. Restablecer recupera los criterios del mapa principal.',
 1:'¿Cuánto se amplía el mapa si aceptamos también las asignaciones dudosas? Las descartadas y las no resueltas quedan fuera.',
 3:'¿Dónde difieren más los inventarios? Restamos el porcentaje de veredas al de espacios verdes. Los relevamientos corresponden a fechas distintas. La vista Diferencia muestra cuánto cambia esa resta al aplicar los filtros.',
 4:'¿Qué regiones aparecen por la ascendencia de los híbridos? Solo se suman sus progenitores. Se mantiene como denominador el inventario completo.',
 5:'¿Qué cambia si exigimos evidencia adicional para el ficus, el ligustro y el paraíso? Los requisitos se detallan debajo del mapa.'
};
function showComparison(q){
 $('modeHelp').textContent=modeHelp[mode];
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 const changed=all.filter(i=>comparison[i].diff.v!==0).sort((a,b)=>Math.abs(comparison[b].diff.v)-Math.abs(comparison[a].diff.v));
 const n=k=>all.filter(i=>comparison[i][k].v!==0).length;
 const lead=changed[0],c=lead?comparison[lead].diff.v:0;
 $('summary').innerHTML='<span>Ecorregiones con cambios <b>'+changed.length+' de '+all.length+'</b></span> <span>'+(mode===3?'Con diferencia entre inventarios':'Con aporte')+' <b>'+n('base')+' → '+n('scenario')+'</b></span>'+
 (lead?'<span>Mayor cambio absoluto · <button type="button" class="correct" id="maxChange">'+D[lead][0]+' ('+signed(c)+')</button></span>':'<span>Ambas vistas coinciden para esta selección.</span>');
 if(mode!==3){
  const peak=k=>all.reduce((best,i)=>comparison[i][k].v>comparison[best][k].v?i:best,all[0]);
  const ref=peak('base'),alt=peak('scenario');
  const peakRow=node($('summary'),'span','Máximo regional ');node(peakRow,'b','').innerHTML=pct(comparison[ref].base.v)+' → '+pct(comparison[alt].scenario.v);
  if(comparison[alt].scenario.v>0){
   const count=all.filter(i=>comparison[i].scenario.v===comparison[alt].scenario.v).length;
   const spot=node(peakRow,'button',count>1?'Ver una de las '+count+' regiones con el máximo':D[alt][0]);
   spot.className='correct';spot.onclick=()=>{view='scenario';calc();select(alt);$('stage').scrollIntoView({block:'center'})};
  }
 }
 if(lead)$('maxChange').onclick=()=>{select(lead);$('stage').scrollIntoView({block:'center'})};
 if(view==='base')q.splice(0,q.length,mode===3?'Referencia · Espacios verdes menos veredas, sin filtros adicionales.':'Referencia · Criterios del mapa principal para esta selección.');
 else q.unshift(view==='diff'?'Diferencia · Escenario menos referencia.':'Escenario ·');
 if(mode===3&&view==='diff')$('key').firstElementChild.textContent='Cambio en la diferencia entre inventarios (pp)';
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;calc()});
document.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>{
 reset();let i='329';
 if(b.dataset.test==='ash')$('ash').checked=true;
 if(b.dataset.test==='plane')$('plane').value='75';
 if(b.dataset.test==='ev'){sample='ev';$('omit').checked=true;i='168'}
 view='diff';calc();select(i);$('compare').scrollIntoView({block:'start'});
});
$('showPampa').onclick=()=>go('pampa');
function commentOn(subject){
 feedback('Métodos');
 const box=$('entry').elements.argumento;
 box.value=subject+'\n';box.focus();box.setSelectionRange(box.value.length,box.value.length);
}
$('scenarioNote').onclick=()=>commentOn('Robustez · '+names[mode]+' · '+$('universe').textContent+' · '+$('scope').selectedOptions[0].text+(current?' · '+D[current][0]:'')+' · '+toggles.filter(k=>k==='hyb'?!$(k).checked:$(k).checked).map(k=>$(k).parentElement.textContent.trim().replace('Incluir','Excluir')).join(', ')+' · Plátano y tilo (% norteamericano) '+$('plane').value+' / '+$('lime').value);

const localSets=[
 ['Carbones del sur','Tala, sauce criollo, ceibo y coronillo. Suponemos que estas cuatro especies encontradas en los carbones de Punta Indio también crecían en CABA.'],
 ['Siete hipótesis','Agregamos al grupo anterior el espinillo, el chañar y el algarrobo blanco. Su inclusión requiere aceptar inferencias sobre distribución e identidad.'],
 ['Lista regional','Veinte coincidencias con una lista rioplatense. Este criterio amplía el área y prescinde de la exigencia de una población prehispánica local.']
];
const chosen=new Set();
const linkTo=(a,n)=>{
 const [url,who]=localRefs[n];a.href=url;a.target='_blank';a.rel='noopener';a.textContent='['+n+']';a.title=who;a.setAttribute('aria-label','Fuente '+n+' · '+who)
};
document.querySelectorAll('[data-ref]').forEach(a=>linkTo(a,a.dataset.ref));
for(const [id,[url,who,what]] of Object.entries(localRefs)){
 const li=node($('bibliografia'),'li',''),a=node(li,'a',who+' ↗');
 a.href=url;a.target='_blank';a.rel='noopener';li.append(' '+what);
}
for(const [name,n] of [['Molle',31],['Tala',25],['Coronillo',9],['Sauce criollo',6],['Ceibo',4],['Sombra de toro',3],['Sin identificar',22]]){
 const el=node($('charcoal'),'div','');node(el,'span',name);const bar=node(el,'i','');bar.style.width=n/31*100+'%';node(el,'b',String(n));
}
function totalLocal(items,k){return items.reduce((s,r)=>s+(k==='n'?r[2]+r[3]:r[k==='v'?2:3]),0)}
const localPct=(n,k)=>fmt(100*n/counts[k],3)+' %';
const rowsByName=new Map();
function updateLocal(){
 const selected=localRows.filter(r=>chosen.has(r[0]));
 let active=-1;
 [...$('presets').children].forEach((b,i)=>{
  const match=localRows.every(r=>Boolean(r[i+4])===chosen.has(r[0]));
  if(match)active=i;b.setAttribute('aria-pressed',String(match));
 });
 $('localSelection').textContent=(active<0?'Selección propia':localSets[active][0])+' · '+chosen.size+(chosen.size===1?' etiqueta':' etiquetas');
 $('localSummary').innerHTML=['n','v','ev'].map((k,j)=>{
  const n=totalLocal(selected,k);
  return '<div><span>'+['Todo','Veredas','Espacios verdes'][j]+'</span><strong>'+localPct(n,k)+'</strong><span>'+fmt(n)+' de '+fmt(counts[k])+'</span></div>';
 }).join('');
 for(const [name,input] of rowsByName)input.checked=chosen.has(name);
}
function preset(i){
 chosen.clear();for(const r of localRows)if(i>=0&&r[i+4])chosen.add(r[0]);
 $('localSearch').value='';filterLocal();updateLocal()
}
localSets.forEach(([title,why],i)=>{
 const b=node($('presets'),'button','');node(b,'b',title);
 node(b,'strong',localPct(totalLocal(localRows.filter(r=>r[i+4]),'n'),'n'));node(b,'span','del total censado');
 node(b,'p',why);b.onclick=()=>preset(i);
});
for(const r of [...localRows].sort((a,b)=>b[2]+b[3]-a[2]-a[3])){
 const [name,common,v,ev,,,,env,why,links]=r;
 const el=node($('candidates'),'div',''),label=node(el,'label',''),box=node(label,'input','');
 box.type='checkbox';rowsByName.set(name,box);
 box.onchange=()=>{if(box.checked)chosen.add(name);else chosen.delete(name);updateLocal()};
 const info=node(label,'span','');node(info,'b',common);node(info,'i',name);
 const countsEl=node(el,'div','');node(countsEl,'b',fmt(v+ev)+' en total');node(countsEl,'span',fmt(v)+' en veredas');node(countsEl,'span',fmt(ev)+' en espacios verdes');
 const body=node(el,'div','');node(body,'b',env+' · ');body.append(why+' ');
 for(const url of links.split(' | ')){
  const id=Object.keys(localRefs).find(k=>localRefs[k][0]===url);
  if(id){linkTo(node(body,'a',''),id);body.append(' ')}
 }
 const b=node(body,'button','Aportar una fuente');b.className='correct';b.onclick=()=>commentOn('Antes de las veredas · '+name+' ('+common+')');
}
function filterLocal(){
 let visible=0;const query=strip($('localSearch').value.trim());
 for(const [name,box] of rowsByName){
  const el=box.closest('label').parentElement;el.hidden=!strip(el.firstElementChild.textContent).includes(query);
  if(!el.hidden)visible++;
 }
 $('localFound').textContent=visible+' de '+localRows.length+' etiquetas'+(query?' · El filtro conserva la selección':'');
}
$('localSearch').oninput=filterLocal;
$('clearLocal').onclick=()=>preset(-1);
$('localNote').onclick=()=>commentOn('Antes de las veredas · '+$('localSelection').textContent+' · '+[...chosen].join(', '));
$('exportLocal').onclick=()=>{
 const table=[['etiqueta','nombre_comun','incluida','veredas','espacios_verdes','todo','denominador_V','denominador_EV','denominador_total','fuentes'],...localRows.map(r=>[r[0],r[1],+chosen.has(r[0]),r[2],r[3],r[2]+r[3],counts.v,counts.ev,counts.n,r[9]])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+table.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Hipotesis_CABA_seleccion.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
preset(0);$('viewbar').hidden=true;set(0);route();
