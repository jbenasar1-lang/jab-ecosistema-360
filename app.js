'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const brand=document.body.className, root=brand==='jab'?'':'../';
const paths={
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx=".7"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 wa:'<path d="M3 21l1.45-5A9.4 9.4 0 1 1 8 19.5Z"/><path stroke="none" fill="currentColor" d="M8.6 6.8c-.6 0-1.7 1-1.7 2.5 0 2.6 4.2 7.7 7.7 7.7 1.3 0 2.7-1 2.7-2.2 0-.4-.1-.6-.4-.7l-2.3-1.2c-.3-.1-.5-.1-.7.2l-.9 1c-.2.2-.5.1-.8 0-1.2-.6-2.3-1.6-3-2.9-.1-.3 0-.4.2-.7l.7-.9c.1-.2.1-.4 0-.7L9.3 7c-.1-.2-.4-.2-.7-.2Z"/>',
 bag:'<path d="M4 7h16l1 14H3L4 7Zm5 2V6a3 3 0 1 1 6 0v3"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',menu:'<path d="M3 7h18M3 16h18"/>',
 tool:'<path d="M14 3a6 6 0 0 0-3.8 7.8l-7 7a2 2 0 1 0 3 3l7-7A6 6 0 0 0 21 6l-4 4-3-3 4-4a6 6 0 0 0-4 0Z"/>',
 pc:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
 wifi:'<path d="M2 8q10-9 20 0M5 12q7-6 14 0m-11 4q4-3 8 0m-4 4h.1"/>',
 printer:'<path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zm11-3h1"/>',
};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=s=>'https://wa.me/5493413828196?text='+encodeURIComponent(s);
const sites={jab:['JAB','index.html','jab'],print:['3D360','3d360/index.html','3d360'],tech:['Tecnología 360','tecnologia360/index.html','tecnologia']};
const items=Object.entries(sites).map(([id,[name,path]])=>'<a href="'+root+path+'" '+(id===brand?'aria-current="page"':'')+'>'+(id==='jab'&&brand==='jab'?'Inicio':name)+'</a>').join('');
const current=sites[brand],modal=$('dialog');
const logoSize={jab:'width="350" height="350"',print:'width="544" height="166"',tech:'width="384" height="112"'};
let reset=()=>{};
function show(title,html){
 reset();reset=()=>{};
 $('.inside').innerHTML='<div class="modalTop"><h2 id="dialogTitle">'+safe(title)+'</h2><button class="close" aria-label="Cerrar" data-action="close">'+icon('close')+'</button></div>'+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('.close').focus({preventScroll:true});
}
modal.addEventListener('close',()=>{reset();reset=()=>{}});
modal.addEventListener('click',e=>{if(e.target===modal&&!modal.dataset.sending)modal.close()});
$('header').innerHTML='<div class="wrap bar"><a class="mark" href="'+root+current[1]+'"><img src="'+root+'assets/'+current[2]+'.svg" '+logoSize[brand]+' alt="'+current[0]+'"></a><nav class="links" id="links" aria-label="Principal">'+items+
 (brand==='jab'?'<a href="#sobre-mi">Sobre mí</a>':brand==='print'?'<a href="#catalogo">Catálogo</a>':'<a href="#servicios">Servicios</a>')+'<button class="statusLink" data-action="track">Seguimiento</button></nav>'+
 (brand==='print'?'<button class="btn solid" data-action="cart">'+icon('bag')+' Pedido <span data-count>0</span></button>':'<button aria-label="Contacto por WhatsApp" class="btn outline" data-action="contact">'+icon('wa')+'Contacto</button>')+
 '<button class="menu" aria-label="Menú" aria-controls="links" aria-expanded="false" data-action="menu">'+icon('menu')+'</button></div>';
$('footer').innerHTML='<div class="wrap foot"><div><strong>'+(brand==='jab'?'Juan Alberto Benasar':current[0])+'</strong>Rosario, Santa Fe · Argentina</div><nav aria-label="Otras páginas">'+items+(brand==='print'||brand==='tech'?'<a href="https://www.instagram.com/'+(brand==='print'?'3d360rosario':'tecnologia360rosario')+'/" target="_blank" rel="noopener noreferrer">Instagram</a>':'')+(location.protocol==='file:'&&!location.pathname.toLowerCase().endsWith('/index.html')?'':'<a href="'+root+'panel/index.html">Administración</a>')+'<a href="mailto:'+(brand==='print'?'3d360':brand==='tech'?'tecnologia360':'contacto')+'@benasar.com.ar">'+(brand==='print'?'3d360':brand==='tech'?'tecnologia360':'contacto')+'@benasar.com.ar</a></nav><button class="plain" data-action="contact">'+icon('wa')+'341 382 8196</button></div>';
$$('[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i));
function menu(open){$('.menu').setAttribute('aria-expanded',String(open));$('.menu').innerHTML=icon(open?'close':'menu');$('.links').classList.toggle('open',open)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open)menu(false)});
const intakeUrl='https://hifnsltwjocqhsvteugu.supabase.co/rest/v1/';
const publicKey='sb_publishable_LLbKlFGLUfVZ_ggHI4bnBg_Sv4nrsl6';
const codeFormat=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
function receiptId(){
 const v=crypto.getRandomValues(new Uint8Array(16));v[6]=v[6]&15|64;v[8]=v[8]&63|128;
 return Array.from(v,(x,i)=>([4,6,8,10].includes(i)?'-':'')+x.toString(16).padStart(2,'0')).join('');
}
async function dbSend(path,payload,insert=false){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),12000);
 try{
  const response=await fetch(intakeUrl+path,{method:'POST',signal:abort.signal,credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:publicKey,'Content-Type':'application/json',...(insert?{Prefer:'return=minimal'}:{})},body:JSON.stringify(payload)});
  if(!response.ok)throw Object.assign(new Error('Solicitud incompleta'),{status:response.status});
  if(insert)return true;
  return await response.json();
 }finally{clearTimeout(timer)}
}
function review(message,back,canSave=true){
 const wa='<a class="btn '+(canSave?'alt':'solid')+'" target="_blank" rel="noopener noreferrer" href="'+link(message)+'">'+icon('wa')+(canSave?'Solo por WhatsApp':'Abrir WhatsApp')+'</a>';
 show('Revisá tu consulta','<div class="stack"><div class="previewText">'+safe(message)+'</div>'+(canSave?'<p class="note">Si la enviás por la web, vas a recibir un código para consultar el estado. También podés escribirle directamente a Juan.</p><button class="btn solid" id="web">Enviar por la web</button>':'')+wa+'<button id="back">Volver</button></div>');
 $('#back').onclick=back;
 if(canSave)$('#web').onclick=()=>identify(message,back);
}
function identify(message,back){
 const print=brand==='print',codigo=receiptId();
 if(message.length>5000){show('Pedido extenso','<div class="stack"><p>Dividí el pedido en partes de hasta 5.000 caracteres para registrarlo.</p><button class="btn solid" id="shorten">Editar pedido</button></div>');$('#shorten').onclick=back;return}
 show('Tus datos de contacto','<form id="register"><label>Nombre<input name="nombre" autocomplete="given-name" maxlength="80" minlength="2" required></label><label>WhatsApp con código de área<input type="tel" inputmode="tel" name="telefono" autocomplete="tel" placeholder="Ej. 341 555 0123" maxlength="24" required></label><p class="note">Al confirmar, '+(print?'3D360':'Tecnología 360')+' guardará tus datos y la consulta para responderte y actualizar el estado. No se realiza ningún cobro.</p><div role="alert" hidden></div><button class="btn solid" type="submit">Confirmar y enviar</button><button type="button" id="back">Volver</button></form>');
 const f=$('#register'),submit=f.querySelector('[type=submit]'),alert=f.querySelector('[role=alert]');
 $('#back').onclick=()=>review(message,back);
 let running=false,abandoned=false;
 reset=()=>{abandoned=true};
 f.onsubmit=async e=>{
  e.preventDefault();if(running)return;
  const nombre=f.nombre.value.trim(),telefono=f.telefono.value.replace(/[\s()+.-]/g,'');
  function fail(s){alert.hidden=false;alert.textContent=s}
  if(nombre.length<2)return fail('Ingresá tu nombre.');
  if(!/^[0-9]{8,15}$/.test(telefono))return fail('Revisá el WhatsApp. Ingresá entre 8 y 15 dígitos, con código de área.');
  running=true;alert.hidden=true;submit.textContent='Enviando…';
  for(const input of f.elements)input.disabled=true;
  const prevent=e=>e.preventDefault();modal.addEventListener('cancel',prevent);
  $('.close').disabled=true;modal.dataset.sending='1';
  try{
   try{
    await dbSend(print?'jab_pedidos':'jab_consultas',{codigo,nombre,telefono,detalle:message},true);
   }catch(err){
    if(err.status===429){fail('Ya hubo varias consultas con ese número. Esperá 15 minutos o escribinos por WhatsApp.');return}
    if(!err.status||err.status===409||err.status>=500){
     const rows=await dbSend('rpc/jab_estado',{p_codigo:codigo}).catch(()=>[]);
     if(!rows.length)throw err;
    }else throw err;
   }
   if(abandoned)return;
   if(print){order=[];sync()}
   receipt(codigo);
   window.dispatchEvent(new Event('jab:lead-complete'));
  }catch{fail('No pudimos confirmar la recepción. Conservá este código para verificar el estado antes de reenviar o volvé a WhatsApp. '+codigo)}
  finally{
   running=false;delete modal.dataset.sending;modal.removeEventListener('cancel',prevent);
   if($('.close'))$('.close').disabled=false;
   for(const input of f.elements)input.disabled=false;
   submit.textContent='Confirmar y enviar';
  }
 };
}
function receipt(code){
 show('Consulta recibida','<div class="stack"><p>Juan va a contactarte por WhatsApp. Guardá este código privado para consultar el estado.</p><input id="ticketCode" aria-label="Código de seguimiento" readonly value="'+safe(code)+'"><button class="btn solid" id="copyCode">Copiar código</button><button class="btn alt" id="checkNow">Ver estado</button><button data-action="close">Cerrar</button></div>');
 $('#copyCode').onclick=async e=>{const btn=e.currentTarget;$('#ticketCode').select();try{await navigator.clipboard.writeText(code);btn.textContent='Código copiado'}catch{btn.textContent='Seleccionado para copiar'}};
 $('#checkNow').onclick=()=>tracking(code);
}
function tracking(initial=''){
 show('Seguimiento','<form id="track"><label>Código de la consulta<input name="codigo" required value="'+safe(initial)+'" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Pegá el código que recibiste"></label><button class="btn solid">Ver estado</button><div hidden role="status" id="result"></div><p class="note">Para consultas hechas solo por WhatsApp, escribile directamente a Juan.</p><button class="btn alt" type="button" data-action="follow">'+icon('wa')+'Consultar por WhatsApp</button></form>');
 const f=$('#track'),result=$('#result'),button=f.querySelector('button');
 f.onsubmit=async e=>{
  e.preventDefault();const id=f.codigo.value.trim();
  result.hidden=false;result.textContent='Buscando…';
  if(!codeFormat.test(id)){result.textContent='Revisá el código completo, incluidos los guiones.';return}
  button.disabled=true;f.codigo.readOnly=true;
  try{
   const [row]=await dbSend('rpc/jab_estado',{p_codigo:id});
   if(!row){result.textContent='No encontramos una consulta con ese código.';return}
   result.innerHTML='<strong>'+safe(row.area)+' · '+safe(row.estado)+'</strong><br>Actualizado el '+safe(new Date(row.actualizado).toLocaleString('es-AR',{timeZone:'America/Argentina/Buenos_Aires',dateStyle:'short',timeStyle:'short'}))+' (Argentina)';
  }catch{result.textContent='No hay conexión con el seguimiento. Probá de nuevo o consultá por WhatsApp.'}
  finally{button.disabled=false;f.codigo.readOnly=false}
 };
 if(initial)f.requestSubmit();
}

function contact(){
 const hello=brand==='jab'?'Hola Juan, quería hacerte una consulta.':brand==='print'?'Hola Juan, quisiera consultar por una impresión en 3D.':'Hola Juan, quisiera consultar por un servicio técnico.';
 show('Hablemos','<div class="stack"><p>Juan Alberto Benasar<br>Rosario, Santa Fe<br><strong>+54 9 341 382 8196</strong></p><a class="btn solid" target="_blank" rel="noopener noreferrer" href="'+link(hello)+'">'+icon('wa')+'Escribir por WhatsApp</a><a class="btn '+(brand==='print'?'':'outline')+'" href="tel:+5493413828196">Llamar por teléfono</a></div>')
}
let products=[
 ['Florero Espiral','florero','Decoración','Relieve helicoidal para flores secas.'],
 ['Soporte de celular','soporte','Escritorio','Para apoyar el teléfono y pasar el cable de carga.'],
 ['Llavero Flor','llavero','Souvenirs','Para regalar en eventos o armar un pedido por cantidad.'],
 ['Organizador','organizador','Escritorio','Compartimentos para útiles y accesorios.'],
 ['Pieza a medida',null,'Personalizado','']
];
const colors={'Aqua':'#00afa8','Blanco':'#fff','Negro':'#1b1d20','Rosa':'#ee8eac','Amarillo':'#ffce27','Naranja':'#eb6927','Violeta':'#9a7fc5','Verde':'#78ac89'};
let order=[];
try{const old=JSON.parse(localStorage.getItem('jab.cart.v1'));if(Array.isArray(old))order=old.filter(p=>p&&Number.isInteger(p.id)&&p.id>=0&&p.id<=9999&&Number.isInteger(p.qty)&&p.qty>0&&p.qty<=999&&Object.hasOwn(colors,p.color)&&typeof p.detail==='string')}catch{}
function sync(){try{localStorage.setItem('jab.cart.v1',JSON.stringify(order))}catch{}$$('[data-count]').forEach(n=>n.textContent=order.reduce((sum,p)=>sum+p.qty,0))}
let selectedCategory='Todos', catalogQuery='';
const catalogPrice=v=>new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:2}).format(v);
const photoUrl=(img,path)=>typeof path==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$/.test(path)?'https://hifnsltwjocqhsvteugu.supabase.co/storage/v1/object/public/jab-catalogo/'+path:img?'../assets/'+img+'.webp':'';
function listing(cat){
 selectedCategory=cat;
 $('.filters').innerHTML=['Todos',...new Set(['Decoración','Escritorio','Souvenirs','Personalizado',...products.filter(Boolean).map(p=>p[2])])].map(c=>'<button aria-pressed="'+(cat===c)+'" data-cat="'+safe(c)+'">'+safe(c)+'</button>').join('');
 $('.cards').innerHTML=products.map(([name,img,group,desc,price,photo],id)=>id===4||(cat!=='Todos'&&cat!==group)||!(name+' '+desc+' '+group).toLowerCase().includes(catalogQuery)?'':'<button class="product" data-product="'+id+'"><figure>'+(photoUrl(img,photo)?'<img src="'+safe(photoUrl(img,photo))+'" width="612" height="612" loading="lazy" decoding="async" alt="">':'<span>3D360 · A pedido</span>')+'</figure><h3>'+safe(name)+'</h3><p>'+safe(desc)+'</p>'+(price==null?'':'<p>Desde '+safe(catalogPrice(price))+'</p>')+'<span>Personalizar</span></button>').join('')||'<p>No hay productos publicados en esta categoría.</p>';
}
async function refreshCatalog(){
 try{
  const response=await fetch(intakeUrl+'jab_catalogo?select=id,nombre,imagen,categoria,descripcion,precio_ars,foto_path&activo=eq.true&order=id.asc',{credentials:'omit',headers:{apikey:publicKey},signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error();
  const rows=await response.json();if(!Array.isArray(rows))throw Error();
  const next=[];next[4]=products[4];
  for(const r of rows){if(Number.isInteger(r.id)&&r.id>=0&&r.id<=9999&&r.id!==4)next[r.id]=[r.nombre,['florero','soporte','llavero','organizador'].includes(r.imagen)?r.imagen:null,r.categoria,r.descripcion,r.precio_ars,r.foto_path];}
  products=next;listing(selectedCategory);sync();
 }catch{const n=document.createElement('p');n.className='note';n.textContent='No pudimos actualizar el catálogo. Confirmá disponibilidad y precio por WhatsApp.';$('.cards').before(n)}
}
function configure(id,index=-1){
 const product=products[id];if(!product){show('Consultar disponibilidad','<p>Esta pieza ya no figura en el catálogo. Podés quitarla del pedido o consultar por WhatsApp.</p><button class="btn" data-action="cart">Volver al pedido</button>');return}const data=order[index]||{qty:1,detail:'',color:['Aqua','Verde','Amarillo','Naranja','Aqua'][id]||'Aqua'};
 show(product[0],'<form id="configure">'+(product[4]==null?'':'<p class="note">Precio base: '+safe(catalogPrice(product[4]))+' por unidad. Se confirma según la personalización.</p>')+(photoUrl(product[1],product[5])?'<img class="preview" src="'+safe(photoUrl(product[1],product[5]))+'" alt="'+safe(product[0])+'">':'')+
 '<fieldset><legend>Color preferido · <span id="chosen">'+data.color+'</span></legend><div class="choice">'+Object.entries(colors).map(([name,col])=>'<label title="'+name+'" class="swatch"><input type="radio" name="color" aria-label="'+name+'" value="'+name+'" '+(name===data.color?'checked':'')+'><span style="--c:'+col+'"></span></label>').join('')+'</div></fieldset>'+
 '<label>Cantidad<input name="qty" type="number" required min="1" max="999" step="1" value="'+data.qty+'"></label><label>'+(id===4?'Describí la pieza y sus medidas':'Personalización (opcional)')+'<textarea name="detail" maxlength="300" '+(id===4?'required':'')+' placeholder="Nombre, medidas, fecha de entrega…">'+safe(data.detail)+'</textarea></label><button class="btn solid">'+(index>=0?'Guardar cambios':'Agregar a mi pedido')+'</button></form>');
 const f=$('#configure');f.onchange=()=>{$('#chosen').textContent=f.color.value};f.detail.oninput=()=>f.detail.setCustomValidity('');
 f.onsubmit=e=>{e.preventDefault();if(id===4&&!f.detail.value.trim()){f.detail.setCustomValidity('Describí tu idea.');f.reportValidity();return}
 const p={id,qty:Number(f.qty.value),detail:f.detail.value.trim(),color:f.color.value};if(index<0)order.push(p);else order[index]=p;sync();cart()};
}
function lineText(p){return p.qty+' × '+(products[p.id]?.[0]||'Producto #'+p.id+' (consultar disponibilidad)')+' · '+p.color+(p.detail?' — '+p.detail:'')}
function cart(){
 show('Mi pedido','<div class="stack">'+(!order.length?'<p>Todavía no agregaste piezas.</p>':'<div>'+order.map((p,i)=>'<div class="line"><div>'+safe(lineText(p))+'<small><button data-edit="'+i+'">Editar</button> · <button data-remove="'+i+'">Quitar</button></small></div></div>').join('')+'</div><p class="note">El precio se confirma por WhatsApp. El borrador se conserva en este dispositivo.</p><button class="btn solid" data-action="quote">Revisar pedido</button>')+'<a class="btn" data-action="close" href="#catalogo">Volver al catálogo</a></div>');
}
const services=[
 ['pc','PC y notebooks','Diagnóstico de fallas de encendido, limpieza interna, problemas de temperatura y mejoras de memoria o disco SSD.','PC de escritorio'],
 ['chip','Windows y datos','Instalación de Windows, controladores, migración de archivos y clonación de discos.','Notebook'],
 ['phone','Celulares','Cambio de módulo, configuración y transferencia de datos a un teléfono nuevo.','Celular'],
 ['printer','Impresoras','Instalación, configuración por Wi-Fi y problemas con la cola de impresión.','Impresora'],
 ['wifi','Redes y Wi-Fi','Configuración del router, análisis de cobertura y problemas de conexión en casa.','Router o red Wi-Fi']
];
function repair(index=-1,prev={}){
 const service=services[index],select=prev.device||service?.[3]||'';
 show('Consultar una falla','<form id="diagnosis">'+(service?'<strong>'+service[1]+'</strong>':'')+'<label>Equipo<select name="device" required><option value="">Elegí el equipo</option>'+['PC de escritorio','Notebook','Celular','Impresora','Router o red Wi-Fi','Otro'].map(d=>'<option '+(d===select?'selected':'')+'>'+d+'</option>').join('')+'</select></label><label>Marca y modelo (opcional)<input name="model" maxlength="80" value="'+safe(prev.model||'')+'"></label><label>¿Qué pasa con el equipo?<textarea name="issue" required maxlength="550" placeholder="Por ejemplo, enciende pero no muestra imagen.">'+safe(prev.issue||'')+'</textarea></label><p class="note">No incluyas contraseñas ni datos sensibles. Podés adjuntar fotos cuando abras WhatsApp.</p><button class="btn solid">Revisar consulta</button></form>');
 const f=$('#diagnosis');f.issue.oninput=()=>f.issue.setCustomValidity('');f.onsubmit=e=>{e.preventDefault();const p=Object.fromEntries(new FormData(f));if(!p.issue.trim()){f.issue.setCustomValidity('Contame qué falla.');f.reportValidity();return}
 review('Hola Juan, quisiera consultar por '+(service?service[1]:'un servicio técnico')+'.\nEquipo: '+p.device+' '+p.model.trim()+'\nProblema: '+p.issue.trim(),()=>repair(index,p))}
}
function follow(value=''){
 show('Consultar por WhatsApp','<form id="follow"><label>Orden o modelo de equipo<input name="ticket" required maxlength="90" pattern=".*\\S.*" value="'+safe(value)+'"></label><button class="btn solid">Revisar consulta</button></form>');
 $('#follow').onsubmit=e=>{e.preventDefault();const v=e.target.ticket.value.trim();review('Hola Juan, ¿me dirías en qué estado está la reparación? Mi referencia es '+v+'.',()=>follow(v),false)}
}
if(brand==='print'){listing('Todos');sync();refreshCatalog();$('#catalogSearch').addEventListener('input',e=>{catalogQuery=e.target.value.trim().toLowerCase();listing(selectedCategory)});}
if(brand==='tech')$('#options').innerHTML=services.map(([symbol,name,desc],i)=>'<details name="servicios" '+(i===0?'open':'')+'><summary>'+icon(symbol)+name+'</summary><p>'+desc+'</p><button class="textLink" data-service="'+i+'">Consultar por este servicio</button></details>').join('');
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 const d=el.dataset;
 if(d.action!=='menu'&&$('.links').classList.contains('open'))menu(false);
 if(d.cat)listing(d.cat);
 if(d.product!==undefined)configure(+d.product);
 if(d.edit!==undefined)configure(order[+d.edit].id,+d.edit);
 if(d.remove!==undefined){order.splice(+d.remove,1);sync();cart()}
 if(d.service!==undefined)repair(+d.service);
 switch(d.action){
 case 'menu':menu(!$('.links').classList.contains('open'));break;
 case 'close':modal.close();break;
 case 'cart':cart();break;
 case 'quote':review('Hola Juan, quisiera cotizar este pedido de 3D360:\n'+order.map(lineText).join('\n')+'\n¿Me confirmás precio y fecha de entrega?',cart);break;
 case 'custom':configure(4);break;
 case 'repair':repair();break;
 case 'track':tracking();break;
 case 'follow':follow();break;
 case 'contact':contact();break;
 case 'view':openModel();break;
 }
});

// Analítica opcional, únicamente en las tres páginas públicas.
if(location.protocol==='https:'&&['jab','print','tech'].includes(brand)){
 const analyticsScript=document.createElement('script');
 analyticsScript.src=root+'assets/analytics.js?v=20261226-2';
 document.head.append(analyticsScript);
}
