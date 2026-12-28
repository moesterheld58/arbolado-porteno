const links=['inicio','mapa','especies','metodos','robustez','escala','ia','datos']
const chapter={resultados:'inicio',pampa:'robustez',hipotesis:'escala',fuentesLocales:'escala',universo:'metodos',calculo:'metodos',evidencia:'metodos',hibridos:'metodos',sensibilidad:'metodos',motivacion:'ia',dialogo:'ia',egeo:'robustez',eucaliptos:'metodos',responsabilidad:'ia',limites:'ia',reflexiones:'ia',creditos:'datos',versiones:'datos',descargas:'datos'}
function go(link){if(location.hash.slice(1)===link)route();else location.hash=link}
function route(){
 let x;try{x=decodeURIComponent(location.hash.slice(1))}catch{x='inicio'}
 // Conservamos los enlaces compartidos antes de la revisión del cuaderno.
 if(x==='inventarios-ia'||x==='edicion-ia')x='dialogo'
 let ficha=Number((/^ficha-(\d+)$/.exec(x)||[])[1])
 const section=S[ficha]?'ficha':(Object.hasOwn(chapter,x)?chapter[x]:links.includes(x)?x:'inicio')
 let page=['mapa','inicio'].includes(section)?'home':section
 document.querySelectorAll('.screen').forEach(a=>a.hidden=a.id!==page)
 if(page==='home'||page==='robustez')switchMap(page==='robustez')
 if(page==='ficha')detail(ficha,false)
 const activeSection=page==='ficha'?'especies':section
 document.querySelectorAll('.links a').forEach(a=>{
  const active=a.hash==='#'+activeSection
  a.classList.toggle('active',active)
  if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 })
 $('menu').classList.remove('open');$('menuToggle').setAttribute('aria-expanded','false')
 if(x==='egeo'){
  reset();$('plane').value='75';view='scenario';calc();select('785');
  $('compare').scrollIntoView({block:'start'});return
 }
 if(x==='pampa'){reset();set(1);select('576');$('compare').scrollIntoView({block:'start'});return}
 if(x==='mapa'||Object.hasOwn(chapter,x))$(x).scrollIntoView();else window.scrollTo(0,0)
}
$('menuToggle').onclick=()=>{let on=$('menu').classList.toggle('open');$('menuToggle').setAttribute('aria-expanded',String(on))}
const common=['','Fresno americano verde','Plátano de sombra','Ficus','Ligustro','Tilo híbrido','Paraíso','Jacarandá','Crespón','Fresno blanco americano','Tipa','Fresno europeo','Liquidámbar','Arce negundo','Pindó','Acacia blanca','Sófora','Tilo de hoja pequeña','Palta','Palo borracho','Limonero','Árbol del cielo','Arce tridente','Pezuña de vaca','Arce plateado','Lapacho rosado','Níspero japonés','Álamo de Carolina','Limpiatubos','Acacia de Constantinopla','Viscote','Morera blanca','Rosa de Siria','Casuarina','Álamo blanco','Ceibo','Álamo negro','Palmera canaria','Ciprés mediterráneo','Lapachito amarillo · Guarán','Laurel de jardín · Adelfa','Ginkgo','Rosa china','Gomero','Ciruelo de jardín','Ibirapitá','Limpiatubos rígido','Fotinia','Ombú','Sauce llorón','Álamo híbrido','Tilo de hoja grande','Eucalipto sin identificar','Eucalipto limón',...Array(10).fill('Eucalipto')]
const strip=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const taxaRows=[...$('t32').tBodies[0].rows]
taxaRows.forEach((r,i)=>{const hint=document.createElement('div');hint.className='fine';hint.textContent=common[ns[i]];r.cells[0].append(hint)})
$('findTax').oninput=()=>{let n=0;taxaRows.forEach((r,i)=>{r.hidden=!strip(S[ns[i]].name+' '+S[ns[i]].original+' '+common[ns[i]]).includes(strip($('findTax').value.trim()));if(!r.hidden)n++});$('matches').textContent=n+' de '+ns.length}
$('findTax').oninput()
// Ambos inventarios se calculan siempre con los supuestos de referencia.
function drawFindings(){
 for(const el of document.querySelectorAll('.pairPlot')){
  const {area,label}=el.dataset;
  const {sums}=evaluate(area,0,true);
  el.setAttribute('role','group');el.setAttribute('aria-label',label);
  const name=node(el,'div',label);name.className='plotName';
  for(const [code,title] of [['v','Veredas'],['ev','Espacios verdes']]){
   const share=100*sums[code]/counts[code];
   const value=fmt(share,2)+' %';
   const b=node(el,'button','');b.type='button';b.className='barLink '+code;
   b.setAttribute('aria-label',label+' · '+title+' · '+value+'. Ver en el mapa');
   node(b,'span',title);
   const track=node(b,'span','');track.className='track';
   node(track,'i','').style.width=(share*2)+'%';
   node(b,'b',value);node(b,'span','↗').setAttribute('aria-hidden','true');
   b.onclick=()=>{
    switchMap(false);reset();sampleChange(code);select(area);go('mapa');
    $('region').focus({preventScroll:true});
   }
  }
  const axis=node(el,'div','');axis.className='plotAxis';axis.setAttribute('aria-hidden','true');
  for(const x of [0,25,50])node(axis,'span',x+' %');
 }
}
drawFindings();
window.addEventListener('hashchange',route)
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)route()}))
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('tax').innerHTML='<option value="">Elegir taxón</option>'+opts
$('eco').innerHTML=$('region').innerHTML
function verdict(){
 const j=+$('tax').value,k=+$('lin').value,i=+$('eco').value
 const row=(taxa[j]||[]).find(q=>q[0]===k&&q[1]===i)
 $('verdict').textContent=!(i&&j)?'Elegí un taxón y una región para consultar el dictamen.':row?labels[row[2]]+' · '+row[4]:'Sin dictamen registrado para esta combinación. Podés proponer su incorporación.'
}
function lineages(){
 const pieces=S[+$('tax').value]?.parts||[]
 $('lin').innerHTML=pieces.map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')
 $('lineage').hidden=pieces.length<2;verdict()
}
function kind(){
 let dist=$('kind').value==='Distribución'
 $('detailFields').hidden=!dist&&$('kind').value!=='Taxonomía y censo'
 $('pairs').hidden=!dist;$('tax').required=$('eco').required=dist
}
$('kind').onchange=kind;$('tax').onchange=lineages;$('lin').onchange=$('eco').onchange=verdict
function feedback(type,j=0,i=0,k=0,context=''){
 commentContext=context;
 $('localDraft').open=!acceptingFeedback;
 $('entry').reset();$('thanks').hidden=true;$('entry').hidden=false;$('problem').textContent=''
 $('kind').value=type;$('tax').value=j||'';$('eco').value=i||'';kind();lineages();if(k)$('lin').value=k;verdict()
 refreshFeedback();$('contribute').showModal();$('contribute').scrollTop=0
}
document.querySelectorAll('[data-contrib]').forEach(b=>b.onclick=()=>{
 let type=b.dataset.contrib;
 if(type==='Comentario general'){
  const page=document.querySelector('.screen:not([hidden])')?.id;
  type=({ia:'Investigación con IA',metodos:'Métodos',escala:'Escala local',robustez:'Robustez',ficha:'Taxonomía y censo'})[page]||type;
  if(page==='ficha')return feedback(type,+$('focus').value);
  if(page==='robustez')return $('scenarioNote').click();
  if(page==='escala')return $('localNote').click();
 }
 feedback(type);
})
$('regNote').onclick=()=>feedback('Distribución',scope(),current,0,'Inventario · '+$('universe').textContent)
$('taxNote').onclick=()=>feedback('Distribución',+$('focus').value)

function node(parent,tag,content){const el=document.createElement(tag);el.textContent=content;parent.append(el);return el}
// Activar solamente después de abrir la recepción del formulario en Google.
const acceptingFeedback=false;
const responseForm='https://docs.google.com/forms/d/e/1FAIpQLScO_p4ynNiK8IYp7vC9uCb8rZkyMcPnvZyMzSDeDTxjadFiyA/viewform';
const fields={"topic":617332054,"taxon":818106608,"lineage":844960609,"region":1341987181,"decision":1122329060,"proposal":1137666521,"context":200955151};
let commentContext='';
function contextText(){
 const tax=$('kind').value==='Taxonomía y censo'?S[+$('tax').value]?.name:'';
 return ['Arbolado porteño · Mapa 4',tax,commentContext].filter(Boolean).join(' · ');
}
function feedbackURL(){
 const url=new URL(responseForm),topic=$('kind').value;
 const put=(key,v)=>{if(v)url.searchParams.set('entry.'+fields[key],v)};
 url.searchParams.set('usp','pp_url');
 put('topic',topic);
 if(topic==='Distribución'){
  const j=+$('tax').value,i=+$('eco').value;
  put('taxon',S[j]?.name);
  if(S[j]?.parts.length>1)put('lineage',$('lin').selectedOptions[0]?.text);
  if(i)put('region',$('eco').selectedOptions[0].text);
  if(i&&j)put('decision',$('verdict').textContent);
  put('proposal',$('proposal').value);
 }
 put('context',contextText());
 // Solo se transmiten datos científicos públicos. El comentario y los
 // datos de contacto se escriben en Forms, nunca en los parámetros del enlace.
 if(topic==='Distribución'&&url.href.length>1850)put('decision',$('verdict').textContent.split(' · ').slice(0,2).join(' · '));
 if(url.href.length>1850)put('context',contextText().slice(0,230)+'…');
 return url.href;
}
function refreshFeedback(){
 $('originInfo').hidden=!commentContext;
 $('originInfo').textContent=commentContext;
 $('toForms').hidden=!acceptingFeedback;
 if(acceptingFeedback)$('toForms').href=feedbackURL();
}
for(const id of ['kind','tax','eco','lin','proposal'])$(id).addEventListener('change',refreshFeedback);
$('guidance').textContent=acceptingFeedback?
 'Revisá los datos y continuá en Google Forms para escribir y enviar tu comentario. Tu nombre y correo son opcionales. Las respuestas son privadas.':
 'El formulario todavía no recibe respuestas. Podés preparar una observación y descargarla para compartirla más adelante.';
$('localDraft').querySelector('p').hidden=!acceptingFeedback;
function buildComment(){
 const form=$('entry'),f=new FormData(form),type=$('kind').value;
 const dist=type==='Distribución';
 const tax=$('detailFields').hidden?'':S[+$('tax').value]?.name||'';
 const heading=[type,tax,dist?$('eco').selectedOptions[0]?.text:''].filter(Boolean).join(' · ');
 const body=['Arbolado porteño · Mapa 4',heading];if(commentContext)body.push(commentContext);
 if(dist)body.push('Linaje · '+$('lin').selectedOptions[0].text,'Dictamen · '+$('verdict').textContent,'Propuesta · '+$('proposal').value);
 body.push('',f.get('argumento').trim());
 if(f.get('fuente').trim())body.push('','Fuente · '+f.get('fuente').trim());
 if(location.protocol==='https:')body.push('',location.origin+location.pathname+(tax?'#ficha-'+$('tax').value:location.hash));
 return {heading,body:body.join('\n')};
}
$('entry').onsubmit=e=>{
 e.preventDefault();
 const {heading,body}=buildComment();
 $('entry').hidden=true;$('thanks').hidden=false;$('copyStatus').textContent='';
 $('summaryText').value=body;
 $('nextStep').textContent='Tu comentario está listo para copiar. No se envió ni se guardó en el sitio.';
 $('contribute').scrollTop=0;
};
$('backText').onclick=()=>{$('entry').hidden=false;$('thanks').hidden=true;$('entry').elements.argumento.focus()};
$('copyText').onclick=async()=>{
 const box=$('summaryText');box.select();
 try{await navigator.clipboard.writeText(box.value);$('copyStatus').textContent='Texto copiado.'}
 catch{$('copyStatus').textContent='Texto seleccionado. Copialo con ⌘ C o Ctrl C.'}
};
$('saveText').onclick=()=>{
 if(!$('entry').reportValidity())return;
 const a=document.createElement('a');
 a.download='aporte-arbolado.txt';a.href=URL.createObjectURL(new Blob([buildComment().body],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
