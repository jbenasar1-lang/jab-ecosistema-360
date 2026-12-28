'use strict';
const host='https://hifnsltwjocqhsvteugu.supabase.co',apiKey='sb_publishable_LLbKlFGLUfVZ_ggHI4bnBg_Sv4nrsl6';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4M12 15v3',
 eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 layout:'M3 4h18v16H3z M3 9h18M9 9v11',
 x:'M6 6l12 12M6 18 18 6',plus:'M5 12h14M12 5v14',menu:'M3 6h18M3 12h18M3 18h18',
 inbox:'M3 12 6 4h12l3 8v8H3zM3 12h5l2 3h4l2-3h5',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m-7 3h2',
 users:'M15 21v-2a6 6 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M17 4a3 3 0 0 1 0 6m1 4q4 1 3 7',
 cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 exit:'M10 4H4v16h6m0-8h11m-5-5 5 5-5 5',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 refresh:'M20 10A8 8 0 0 0 6 6L4 9m0-6v6h6m-6 5a8 8 0 0 0 14 4l2-3m0 6v-6h-6',
 download:'M12 3v11M7 9l5 5 5-5M4 15v5h16v-5',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
 more:'M5 12h.7m6.1 0h.7m6 0h.7',copy:'M8 8h12v13H8zM4 15H3V3h12v1'
};
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
$$('[data-icon]').forEach(n=>n.innerHTML=svg(n.dataset.icon));
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const fold=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const zone='America/Argentina/Buenos_Aires',dayKey=(n=0)=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone}).format(new Date(Date.now()+n*86400000));
const date=(d,time=false)=>d?new Date(d.length===10?d+'T12:00:00-03:00':d).toLocaleString('es-AR',{timeZone:zone,day:'numeric',month:'short',...(d.slice(0,4)!==dayKey().slice(0,4)?{year:'numeric'}:{}),...(time?{hour:'2-digit',minute:'2-digit'}:{})}):'Sin fecha';
const money=v=>v==null?'Sin cotizar':new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',minimumFractionDigits:0,maximumFractionDigits:2}).format(v);
const names={p:'3D360',t:'Tecnología 360'},tables={p:'jab_pedidos',t:'jab_consultas'};
const steps={p:['Recibido','En cotización','Esperando confirmación','En producción','Listo para retirar','Entregado','Cancelado'],t:['Recibido','En revisión','Esperando confirmación','En reparación','Listo para retirar','Entregado','Cerrado']};
const sections={all:['Solicitudes','Pedidos y consultas de los dos emprendimientos.'],p:['3D360','Pedidos de impresión y piezas personalizadas.'],t:['Tecnología 360','Consultas de servicio técnico y reparaciones.'],agenda:['Agenda','Trabajos abiertos con una fecha prevista.'],clients:['Clientes','Historial de solicitudes agrupado por teléfono.']};
const stateClass=r=>['ocean','violet','amber','violet','teal','gray','gray'][steps[r.area].indexOf(r.estado)]||'gray';
const closed=r=>steps[r.area].indexOf(r.estado)>=5;
const late=r=>r.fecha_objetivo&&r.fecha_objetivo<dayKey()&&!closed(r);
const categories=[['Activas','inbox','teal',r=>!closed(r)],['Recibidas','clock','ocean',r=>r.estado==='Recibido'],['En curso','refresh','violet',r=>!closed(r)&&r.estado!=='Recibido'&&r.estado!=='Listo para retirar'],['Para retirar','check','amber',r=>r.estado==='Listo para retirar']];
const statuses=(a)=>steps[a]||Array.from(new Set([...steps.p,...steps.t]));
const options=(arr,selected)=>arr.map(t=>'<option '+(t===selected?'selected':'')+'>'+esc(t)+'</option>').join('');
const uid=()=>crypto.randomUUID();
let session=null, demo=false, section='all',active=-1,rows=[],filtered=[],page=0,cycle=0,loading=false,idle=0,editing=false,saving=false,toastTimer,seq=0;
const dlg=$('#detail'),pageLen=10;
function say(s){clearTimeout(toastTimer);$('#toast').textContent=s;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,3400)}
function notice(id,msg,ok=false){let n=$(id);if(!n)return;n.hidden=!msg;n.textContent=msg;n.classList.toggle('good',ok)}
async function request(path,{method='GET',body,token,prefer}={}){
 const control=new AbortController(),timeout=setTimeout(()=>control.abort(),15000);
 try{
  const r=await fetch(host+path,{method,signal:control.signal,headers:{apikey:apiKey,...(body?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{}),...(prefer?{Prefer:prefer}:{})},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',body:body?JSON.stringify(body):undefined});
  let v=await r.json().catch(()=>null);
  if(!r.ok)throw Object.assign(new Error('Solicitud rechazada'),{code:v?.error_code||v?.code,status:r.status});
  return v
 }finally{clearTimeout(timeout)}
}
function explain(e){
 if(e.code==='denied')return 'Esta cuenta no está autorizada para administrar JAB.';
 if(e.code==='email_not_confirmed')return 'Confirmá el correo en Supabase antes de ingresar.';
 if(e.code==='stale')return 'El trabajo cambió en otra sesión. Cerrá esta ficha, actualizá la lista y revisá los cambios.';
 if(e.status===429)return 'Se alcanzó el límite temporal. Esperá unos minutos antes de repetir la operación.';
 if(e.status===401||e.status===403)return 'El acceso no está autorizado o caducó. Volvé a ingresar.';
 if(e.status===409)return 'Ya existe una solicitud con ese código. Actualizá la lista.';
 if(e.status===400)return 'Revisá los datos de acceso o del formulario.';
 if(!e.status)return 'No se pudo confirmar la operación. Revisá la conexión y actualizá los datos antes de reintentar.';
 return 'No se pudo completar la operación. Intentá nuevamente.';
}
function invalidate(msg=''){
 const prev=session;session=null;demo=false;cycle++;seq++;loading=false;editing=false;saving=false;
 if(prev?.access_token)request('/auth/v1/logout?scope=local',{method:'POST',token:prev.access_token}).catch(()=>{});
 rows=[];filtered=[];if(dlg.open)dlg.close();dlg.innerHTML='';$('#results').innerHTML='';$('#stats').innerHTML='';$('#find').value='';$('#login').reset();$('#pass').type='password';$('#reveal').setAttribute('aria-label','Mostrar contraseña');$('#desk').hidden=true;$('#entry').hidden=false;$('#toast').hidden=true;$('#refresh').disabled=false;$('#new').disabled=false;closeNav();notice('#loadMsg','');notice('#loginMsg',msg);window.scrollTo(0,0)
}
async function api(path,params={}){
 if(!session)throw {status:401};
 const c=cycle;
 try{
  const data=await request('/rest/v1/'+path,{...params,token:session.access_token});
  if(c!==cycle)throw {code:'expired'};return data
 }catch(e){if(e.status===401&&c===cycle)invalidate('La sesión venció. Volvé a ingresar.');throw e}
}
function examples(){
 return [
 ['p','Valentina Ríos','24 llaveros para fin de curso',0,1,null],
 ['t','Matías Costa','Notebook con pantalla negra',1,0,36000],
 ['p','Camila Ferrer','Organizadores de escritorio',3,3,25500],
 ['t','Lucas Sosa','Migración a SSD',4,0,62000],
 ['p','Luz Ramos','Pedido de 10 soportes de celular',2,5,45000],
 ['t','Abril Luna','La PC pierde conexión a internet',0,null,null],
 ['t','Santiago Vega','Limpieza de notebook',3,-1,30000],
 ['p','Rocío Vidal','Florero Espiral color aqua',4,2,18000],
 ['p','Valentina Ríos','Cartel de escritorio',5,-6,15800],
 ['t','Emilia Núñez','Impresora por Wi-Fi',5,-7,24500],
 ['t','Martín Valle','Diagnóstico de encendido',6,-8,null],
 ['p','Pedro Paz','Llaveros personalizados',5,-8,26000]
 ].map(([area,nombre,detalle,s,d,presupuesto_ars],i)=>{const ts=new Date(Date.now()-(i+1)*10800000).toISOString();return {area,nombre,detalle,presupuesto_ars,estado:steps[area][s],fecha_objetivo:d===null?null:dayKey(d),telefono:'00000000'+String(i===8?0:i).padStart(2,'0'),codigo:uid(),creado:ts,actualizado:ts,notas_internas:i===2?'Confirmar color antes de imprimir.':'',origen:['Web','Taller','WhatsApp'][i%3]}})
}
function start(isDemo){
 cycle++;demo=isDemo;rows=isDemo?examples():[];idle=Date.now();$('#entry').hidden=true;$('#desk').hidden=false;$('#login').reset();$('#mode').textContent=demo?'Demostración':'Sesión privada';$('#mode').classList.toggle('live',!demo);
 $('#changePassword').hidden=demo;$('#exit span').textContent=demo?'Salir de la demo':'Cerrar sesión';$('#refresh').hidden=demo;$('#today').textContent=new Date().toLocaleDateString('es-AR',{timeZone:zone,weekday:'long',day:'numeric',month:'long'});
 choose('all');if(!demo)sync();window.scrollTo(0,0)
}
$('#try').onclick=()=>start(true);
$('#reveal').onclick=()=>{const f=$('#pass');f.type=f.type==='password'?'text':'password';$('#reveal').setAttribute('aria-label',f.type==='password'?'Mostrar contraseña':'Ocultar contraseña')};
$('#login').onsubmit=async e=>{
 e.preventDefault();notice('#loginMsg','');$('#enter').disabled=true;$('#try').disabled=true;$('#activate').disabled=true;$('#recover').disabled=true;$('#enter').textContent='Verificando…';
 try{
  const result=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email:$('#mail').value.trim(),password:$('#pass').value}});
  $('#pass').value='';if(!result?.access_token)throw {code:'denied'};
  session={access_token:result.access_token,expires:Date.now()+1000*(result.expires_in||3600)};
  const ok=await api('rpc/jab_acceso',{method:'POST',body:{}});if(ok!==true)throw {code:'denied'};
  start(false)
 }catch(e){const msg=e.status===400&&e.code!=='email_not_confirmed'?'Revisá el correo y la contraseña. Si es tu primera vez, elegí Configurar el primer acceso.':explain(e);if(session)invalidate(msg);else notice('#loginMsg',msg)}
 finally{$('#enter').disabled=false;$('#try').disabled=false;$('#activate').disabled=false;$('#recover').disabled=false;$('#enter').textContent='Ingresar'}
};
$('#activate').onclick=()=>{
 openDialog('Primer acceso','<p>La cuenta del taller se gestiona en Supabase Auth. Es independiente de la contraseña de tu cuenta de Supabase.</p><p>Desde el proyecto <b>tecnologia360</b>, abrí <b>Authentication › Users › Add user › Create new user</b>. Ingresá tu correo autorizado y elegí una contraseña exclusiva.</p><p>Si sos el titular y el correo es tuyo, confirmalo en ese panel. Después volvé acá para ingresar. Solo se acepta la cuenta autorizada en la base.</p><a class="primary" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/hifnsltwjocqhsvteugu/auth/users">Abrir usuarios de Supabase</a><p class="small">Si ya tenés cuenta, no crees otra. Elegí Olvidé mi contraseña para usar el enlace de restablecimiento.</p>')
};
const loopbackOrigins=new Set(['http://localhost:3000','http://127.0.0.1:3000','http://[::1]:3000']);
const deployedOrigins=new Set(['https://jab-ecosistema-360.pages.dev','https://benasar.com.ar','https://www.benasar.com.ar']);
const deployedPanelURL=(deployedOrigins.has(location.origin)?location.origin:'https://jab-ecosistema-360.pages.dev')+'/panel/';
 const isRecoveryURL=url=>loopbackOrigins.has(url.origin)||(deployedOrigins.has(url.origin)&&['/panel','/panel/','/panel/index.html'].includes(url.pathname));
 const isJwt=t=>typeof t==='string'&&t.length<=8192&&/^[-_A-Za-z0-9]+\.[-_A-Za-z0-9]+\.[-_A-Za-z0-9]+$/.test(t);
function recoveryCredential(raw){
 let url;
 try{
  const clean=raw.trim();
  url=new URL(clean.startsWith('#')?'http://localhost:3000/'+clean:clean);
  if(url.username||url.password)throw Error();
 }catch{throw {code:'recovery_link'}}
 if(isRecoveryURL(url)){
  const values=new URLSearchParams(url.hash.slice(1));
  if(values.has('error_code')||values.has('error')||url.searchParams.has('error_code')||url.searchParams.has('error'))throw {code:'otp_expired'};
  const token=values.get('access_token');
  if(values.get('type')==='recovery'&&values.getAll('type').length===1&&values.getAll('access_token').length===1&&isJwt(token))return {token};
  if(url.searchParams.has('code'))throw {code:'recovery_pkce'};
 }
 if(url.origin===host&&url.pathname==='/auth/v1/verify'&&url.searchParams.get('type')==='recovery'&&url.searchParams.getAll('type').length===1){
  const inputs=[...url.searchParams.getAll('token'),...url.searchParams.getAll('token_hash')];
  if(inputs.length===1&&/^[A-Za-z0-9_-]{16,256}$/.test(inputs[0]))return {hash:inputs[0]};
 }
 throw {code:'recovery_link'};
}
function recoveryError(e){
 if(e.code==='recovery_link')return 'El enlace no está completo o pertenece a otro sitio. Copiá el enlace original del botón del correo (clic derecho > Copiar dirección del enlace), sin abrirlo. También podés abrir el panel publicado y hacer clic en el correo directamente.';
 if(e.code==='recovery_pkce')return 'El correo contiene un código de otro método de acceso. Solicitá el restablecimiento desde Usuarios de Supabase.';
 if(e.code==='denied')return 'Este enlace no pertenece al administrador autorizado de JAB.';
 if(e.code==='weak_password')return 'Elegí una contraseña más segura y distinta de las anteriores.';
 if(e.code==='same_password')return 'Elegí una contraseña diferente de la anterior.';
 if(e.code==='reauthentication_needed'||e.code==='reauthentication_not_valid')return 'Supabase requiere una nueva verificación. Pedí un correo de recuperación nuevo.';
 if(e.status===401||e.status===403||['session_not_found','bad_jwt','otp_expired','otp_disabled','flow_state_expired'].includes(e.code))return 'El enlace venció o ya fue utilizado. Solicitá otro correo de recuperación.';
 if(!e.status)return 'No pudimos confirmar la operación. Revisá tu conexión. Si ya intentaste guardar el cambio, probá ingresar con la contraseña elegida antes de solicitar otro correo.';
 return explain(e)
}
const terminalRecoveryError=e=>e.code==='denied'||e.status===401||e.status===403||['session_not_found','bad_jwt','otp_expired','flow_state_expired','recovery_pkce'].includes(e.code);
function openRecovery(credential=null,initialError=''){
 let pending=credential;
 openDialog('Restablecer contraseña',
  (credential?'<p class="error good" id="linkState">Enlace recibido. Elegí tu nueva contraseña; Supabase verificará que la sesión pertenezca al administrador.</p>':
  '<p>Abrí el correo de recuperación y hacé clic en su enlace. Si estás viendo el archivo HTML, podés pegar el enlace original del correo sin abrirlo.</p><p><button type="button" class="secondary" id="requestRecovery">Solicitar correo de recuperación</button></p><p id="requestRecoveryMsg" class="small" role="status" hidden></p>')+
  '<form class="record" id="recovery" autocomplete="off">'+
  '<label id="recoveryLinkLabel"'+(credential?' hidden':'')+'>Enlace de recuperación<input type="password" id="recoveryLink" autocomplete="off" spellcheck="false" maxlength="16384" placeholder="Clic derecho en el correo > Copiar enlace"'+(credential?' disabled':' required')+'></label>'+
  '<label>Nueva contraseña<input type="password" id="newPassword" autocomplete="new-password" required minlength="12" maxlength="72" placeholder="Al menos 12 caracteres"></label>'+
  '<label>Repetí la nueva contraseña<input type="password" id="repeatPassword" autocomplete="new-password" required minlength="12" maxlength="72"></label>'+
  '<p class="small">No compartas el enlace ni tu contraseña. Solo se usan para la verificación y el cambio de clave en Supabase. No se guardan en el panel.</p>'+
  '<div class="error" id="recoveryMsg" role="alert" hidden></div><button class="primary full" id="resetPassword" type="submit">Guardar nueva contraseña</button></form>'+
  '<p class="small">¿Necesitás un correo nuevo? Abrí <a target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/hifnsltwjocqhsvteugu/auth/users">Usuarios de Supabase</a>, seleccioná tu cuenta y usá Send password recovery.</p>');
 const form=$('#recovery'),link=$('#recoveryLink'),label=$('#recoveryLinkLabel'),password=$('#newPassword'),repeat=$('#repeatPassword');
 const ask=$('#requestRecovery');
 if(ask)ask.onclick=async()=>{const email=$('#mail').value.trim();const output=$('#requestRecoveryMsg');output.hidden=false;if(!email||!/^\S+@\S+\.\S+$/.test(email)){output.textContent='Cerrá esta ventana, ingresá tu correo en el campo de acceso y volvé a abrir Olvidé mi contraseña.';return;}ask.disabled=true;output.textContent='Solicitando correo…';try{await request('/auth/v1/recover?redirect_to='+encodeURIComponent(deployedPanelURL),{method:'POST',body:{email}});output.textContent='Si la cuenta está registrada, recibirás un correo de recuperación. Revisá tu bandeja de entrada y spam.';}catch(e){output.textContent=explain(e);}finally{ask.disabled=false;}};
 const hideLink=()=>{link.value='';link.disabled=true;link.required=false;label.hidden=true};
 const showLink=()=>{link.value='';link.disabled=false;link.required=true;label.hidden=false;$('#linkState')?.remove()};
 if(initialError)notice('#recoveryMsg',initialError);
 form.onsubmit=async e=>{
  e.preventDefault();if(saving)return;notice('#recoveryMsg','');
  if(password.value!==repeat.value){notice('#recoveryMsg','Las contraseñas no coinciden.');return}
  if(password.value.length<12||new TextEncoder().encode(password.value).length>72){notice('#recoveryMsg','Usá una contraseña de al menos 12 caracteres y que ocupe como máximo 72 bytes.');return}
  if(!pending)try{pending=recoveryCredential(link.value)}catch(e){notice('#recoveryMsg',recoveryError(e));return}
  hideLink();
  saving=true;const btn=$('#resetPassword');for(const el of form.elements)el.disabled=true;btn.textContent='Verificando…';
  try{
   if(pending.hash){
    const verified=await request('/auth/v1/verify',{method:'POST',body:{type:'recovery',token_hash:pending.hash}});
    if(!isJwt(verified?.access_token))throw {code:'otp_expired'};
    pending={token:verified.access_token};
   }
   const token=pending.token;
   const user=await request('/auth/v1/user',{token});
   if(!user?.id||!user.email||!user.email_confirmed_at)throw {code:'denied'};
   const allowed=await request('/rest/v1/rpc/jab_acceso',{method:'POST',body:{},token});
   if(allowed!==true)throw {code:'denied'};
   btn.textContent='Guardando…';
   const changed=await request('/auth/v1/user',{method:'PUT',body:{password:password.value},token});
   if(changed?.id!==user.id)throw Error();
   let revoked=true;
   try{await request('/auth/v1/logout?scope=global',{method:'POST',token})}catch{revoked=false}
   form.reset();pending=null;saving=false;closeDialog();$('#mail').value=user.email;
   $('#pass').value='';notice('#loginMsg','Contraseña actualizada. Ingresá con la nueva.'+(revoked?'':' No pudimos confirmar el cierre de todas las sesiones anteriores.'),true);$('#pass').focus()
  }catch(e){
   notice('#recoveryMsg',recoveryError(e));password.value='';repeat.value='';
   if(terminalRecoveryError(e)||pending?.hash){pending=null;showLink()}
  }finally{
   saving=false;
   if(dlg.contains(form)){for(const el of form.elements)el.disabled=false;btn.textContent='Guardar nueva contraseña';if(pending)hideLink()}
  }
 };
}
$('#recover').onclick=()=>openRecovery();
function handleRecoveryCallback(){
 if(!isRecoveryURL(new URL(location.href)))return;
 const u=new URL(location.href),h=new URLSearchParams(u.hash.slice(1));
 if(!['access_token','type','error','error_code','code'].some(k=>h.has(k)||u.searchParams.has(k)))return;
 // Read and remove the recovery fragment before making any requests.
 let credential=null,error='';
 try{credential=recoveryCredential(location.href)}catch(e){error=recoveryError(e)}
 history.replaceState(null,'',location.pathname);
 openRecovery(credential,error)
}
window.addEventListener('hashchange',handleRecoveryCallback);
$('#changePassword').onclick=()=>{
 if(!session||demo)return;
 closeNav();
 openDialog('Cambiar contraseña',
  '<p>Elegí una clave nueva y exclusiva. No necesitás recibir ningún correo.</p>'+
  '<form class="record" id="changeForm" autocomplete="off">'+
  '<label>Contraseña actual<input type="password" id="currentPassword" autocomplete="current-password" required maxlength="256"></label>'+
  '<label>Nueva contraseña<input type="password" id="chosenPassword" autocomplete="new-password" required minlength="12" maxlength="72"></label>'+
  '<label>Repetí la nueva contraseña<input type="password" id="confirmPassword" autocomplete="new-password" required minlength="12" maxlength="72"></label>'+
  '<p class="small">Al completar el cambio, volverás al inicio de sesión. Se intentarán cerrar las sesiones anteriores por seguridad.</p>'+
  '<div class="error" id="changeMsg" role="alert" hidden></div><button class="primary full" type="submit" id="changeSubmit">Guardar contraseña</button></form>');
 const form=$('#changeForm'), current=$('#currentPassword'),next=$('#chosenPassword'),confirm=$('#confirmPassword'),button=$('#changeSubmit');
 form.onsubmit=async e=>{
  e.preventDefault();if(saving||!session)return;notice('#changeMsg','');
  if(next.value!==confirm.value)return notice('#changeMsg','Las contraseñas no coinciden.');
  if(next.value===current.value)return notice('#changeMsg','Elegí una contraseña diferente.');
  if(next.value.length<12||new TextEncoder().encode(next.value).length>72)return notice('#changeMsg','Usá 12 caracteres como mínimo y 72 bytes como máximo.');
  const activeSession=session,token=activeSession.access_token;
  saving=true;for(const field of form.elements)field.disabled=true;button.textContent='Guardando…';
  try{
   if(await api('rpc/jab_acceso',{method:'POST',body:{}})!==true)throw {code:'denied'};
   const user=await request('/auth/v1/user',{token});
   if(!user?.id||!user.email)throw {code:'denied'};
   // Verifica la clave anterior mediante Auth, y usa esa sesión reciente para el cambio.
   const fresh=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email:user.email,password:current.value}});
   if(!fresh?.access_token)throw {code:'invalid_credentials'};
   let changed;
   try{
    if((await request('/rest/v1/rpc/jab_acceso',{method:'POST',body:{},token:fresh.access_token}))!==true)throw {code:'denied'};
    changed=await request('/auth/v1/user',{method:'PUT',body:{password:next.value},token:fresh.access_token});
    if(changed?.id!==user.id)throw Error();
   }catch(err){
    await request('/auth/v1/logout?scope=local',{method:'POST',token:fresh.access_token}).catch(()=>{});
    throw err;
   }
   let revoked=true;
   try{await request('/auth/v1/logout?scope=global',{method:'POST',token:fresh.access_token})}catch{revoked=false}
   form.reset();saving=false;invalidate();$('#mail').value=user.email;notice('#loginMsg','Contraseña actualizada. Ingresá nuevamente.'+(revoked?'':' No se pudo confirmar el cierre de todas las sesiones.'),true);
  }catch(err){
   if(session===activeSession&&dlg.contains(form)){
    notice('#changeMsg',err.code==='invalid_credentials'?'La contraseña actual no coincide.':recoveryError(err));current.value='';next.value='';confirm.value='';
   }
  }finally{saving=false;if(dlg.contains(form)){for(const field of form.elements)field.disabled=false;button.textContent='Guardar contraseña'}}
 };
};
$('#exit').onclick=()=>invalidate();
['pointerdown','keydown','input'].forEach(ev=>document.addEventListener(ev,()=>{idle=Date.now()},{passive:true}));
function expiry(){if(session&&(Date.now()>session.expires-8000||Date.now()-idle>30*60000))invalidate('Sesión cerrada por seguridad. Ingresá de nuevo.')}
setInterval(expiry,15000);document.addEventListener('visibilitychange',expiry);window.addEventListener('pagehide',()=>{if(session)invalidate()});
async function loadArea(area){
 const out=[];let offset=0;
 while(true){
  const batch=await api(tables[area]+'?select=codigo,creado,nombre,telefono,detalle,estado,notas_internas,actualizado,fecha_objetivo,presupuesto_ars,origen,email_cliente,avisos_email&order=creado.desc,codigo.asc&limit=500&offset='+offset);
  if(!Array.isArray(batch))throw Error();
  out.push(...batch.map(r=>({...r,area})));offset+=batch.length;if(batch.length<500)break;
 }return out
}
async function sync(){
 if(demo||!session||saving||loading)return;const id=++seq;loading=true;$('#refresh').disabled=true;$('#new').disabled=true;
 $('#mode').textContent='Actualizando…';if(!rows.length)$('#results').innerHTML='<div class="empty">Cargando solicitudes…</div>';
 try{
  if((await api('rpc/jab_acceso',{method:'POST',body:{}}))!==true){invalidate('El acceso ya no está autorizado.');return}
  const data=await Promise.all(['p','t'].map(loadArea));if(id!==seq)return;
  rows=data.flat();notice('#loadMsg','');$('#mode').textContent='Actualizado '+new Date().toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit'});render()
 }catch(e){if(id===seq){$('#mode').textContent='Sin actualizar';notice('#loadMsg',explain(e));render()}}
 finally{if(id===seq){loading=false;$('#refresh').disabled=false;$('#new').disabled=false}}
}
$('#refresh').onclick=sync;
setInterval(()=>{if(session&&!document.hidden&&!dlg.open)sync()},60000);

function closeNav(){$('#desk').classList.remove('navOpen');$('.shade').hidden=true}
$('#menu').onclick=()=>{$('#desk').classList.add('navOpen');$('.shade').hidden=false};
$('#hideNav').onclick=$('.shade').onclick=closeNav;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
function choose(s){
 section=s;active=-1;page=0;$('#find').value='';$('#status').innerHTML='<option value="">'+(window.innerWidth<781?'Estados':'Todos los estados')+'</option>'+options(statuses(s).filter(v=>s!=='agenda'||!['Entregado','Cerrado','Cancelado'].includes(v)));
 $('#status').hidden=s==='clients';$('#sort').value=s==='agenda'?'due':s==='clients'?'name':'last';
 $('#sort').querySelector('option[value=due]').disabled=s==='clients';$('#stats').hidden=s==='clients';$('#sectionTitle').textContent=sections[s][0];$('#subtitle').textContent=sections[s][1];
 $$('[data-section]').forEach(el=>el.setAttribute('aria-current',String(el.dataset.section===s)));
 closeNav();render()
}
$$('[data-section]').forEach(n=>n.onclick=()=>choose(n.dataset.section));
function tag(r){return '<span class="brand '+(r.area==='t'?'tech':'')+'">'+svg(r.area==='t'?'chip':'cube')+names[r.area]+'</span>'}
function badge(r){return '<span class="status '+stateClass(r)+'">'+esc(r.estado)+'</span>'}
function sortRows(a,b){
 const n=$('#sort').value;
 if(n==='name')return a.nombre.localeCompare(b.nombre,'es');
 if(n==='due'&&a.fecha_objetivo!==b.fecha_objetivo)return (a.fecha_objetivo||'9999').localeCompare(b.fecha_objetivo||'9999');
 return (n==='first'?1:-1)*a.creado.localeCompare(b.creado)
}
function displayCode(r){return r.codigo.slice(0,8).toUpperCase()}
function person(r,info){return '<button class="person"><span aria-hidden="true" class="avatar '+(r.area==='t'?'ocean':'')+'">'+esc(r.nombre.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase())+'</span><span>'+esc(r.nombre)+'<small>'+esc(info)+'</small></span></button>'}
function render(){
 const clients=section==='clients';
 const scope=rows.filter(r=>section==='agenda'?!closed(r)&&r.fecha_objetivo:!names[section]||section===r.area);
 $('#activeNum').textContent=rows.filter(r=>!closed(r)).length;
 if($('#alertNum')){const count=rows.filter(r=>!closed(r)&&(['Recibido','Esperando confirmación','Listo para retirar'].includes(r.estado)||(r.fecha_objetivo&&r.fecha_objetivo<=dayKey(2)))).length;$('#alertNum').textContent=count||'';}
 $('#stats').innerHTML=categories.map(([title,ico,style,fn],i)=>'<button data-stat="'+i+'" aria-pressed="'+(active===i)+'"><span>'+title+'</span><i class="'+style+'">'+svg(ico)+'</i><b>'+scope.filter(fn).length+'</b></button>').join('');
 const q=fold($('#find').value.trim()),digits=q.replace(/[^\d]/g,'');
 const matching=scope.filter(r=>(active===-1||categories[active][3](r))&&(!$('#status').value||r.estado===$('#status').value)&&(!q||fold([r.telefono,r.nombre,r.detalle,r.codigo,r.origen,r.estado,names[r.area]].join(' ')).includes(q)||(digits.length>=5&&r.telefono.includes(digits))));
 if(clients){
  const byPhone=new Map();matching.sort((a,b)=>b.creado.localeCompare(a.creado)).forEach(r=>{if(!byPhone.has(r.telefono))byPhone.set(r.telefono,{...r,total:0,abiertas:0});const c=byPhone.get(r.telefono);c.total++;if(!closed(r))c.abiertas++});filtered=Array.from(byPhone.values())
 }else filtered=matching;
 filtered.sort(sortRows);page=Math.max(0,Math.min(page,Math.ceil(filtered.length/pageLen)-1));const start=page*pageLen;
 const displayed=filtered.slice(start,start+pageLen);
 const titles=clients?['Cliente','Última marca','Trabajos','Activos','Último ingreso','']:['Cliente','Marca','Estado','Fecha prevista','Presupuesto',''];
 const body=displayed.map((r,i)=>'<tr data-row="'+(start+i)+'"><td>'+person(r,clients?r.telefono:'#'+displayCode(r)+' · '+date(r.creado))+'</td><td>'+tag(r)+'</td>'+
 (clients?'<td>'+r.total+' en total</td><td>'+r.abiertas+' activos</td><td>'+date(r.creado)+'</td>':'<td>'+badge(r)+'</td><td class="due '+(late(r)?'late':'')+'">'+(r.fecha_objetivo===dayKey()?'Hoy':date(r.fecha_objetivo))+(late(r)?'<small class="late">Vencida</small>':'')+'</td><td class="amount">'+money(r.presupuesto_ars)+'</td>')+'<td class="more">'+svg('more')+'</td></tr>').join('');
 const empty=q||active>=0||$('#status').value;
 $('#results').innerHTML=body?'<table><thead><tr>'+titles.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>':'<div class="empty">'+svg('inbox')+'<h3>'+(empty?'Sin resultados':section==='agenda'?'No hay fechas pendientes':!$('#loadMsg').hidden?'Datos no disponibles':'Todavía no hay registros')+'</h3><p>'+(empty?'Probá otro término o quitá los filtros.':section==='agenda'?'Asigná una fecha prevista a un trabajo para verlo en la agenda.':!$('#loadMsg').hidden?'Comprobá tu conexión y usá Actualizar.':'Los envíos web aparecerán acá. También podés registrar trabajos del taller.')+'</p>'+(empty?'<button class="link" id="clear">Limpiar filtros</button>':'')+'</div>';
 $('#range').textContent=filtered.length?(start+1)+'–'+(start+displayed.length)+' de '+filtered.length:'0 resultados';
 $('#prev').disabled=!page;$('#next').disabled=start+pageLen>=filtered.length;$('#export').disabled=!filtered.length;
 if($('#clear'))$('#clear').onclick=()=>choose(section);
}
$('#stats').onclick=e=>{const n=e.target.closest('[data-stat]');if(n){active=active===+n.dataset.stat?-1:+n.dataset.stat;$('#status').value='';page=0;render()}};
$('#find').oninput=$('#sort').onchange=()=>{page=0;render()};$('#status').onchange=()=>{active=-1;page=0;render()};
$('#prev').onclick=()=>{page--;render()};$('#next').onclick=()=>{page++;render()};
$('#results').onclick=e=>{const el=e.target.closest('[data-row]');if(el){const r=filtered[+el.dataset.row];section==='clients'?historyOf(r):edit(r)}};
function openDialog(title,html,actions=''){
 editing=false;dlg.innerHTML='<div class="dialogTop"><h2 id="detailTitle">'+esc(title)+'</h2><button class="square" id="cancel" aria-label="Cerrar ficha">'+svg('x')+'</button></div><div class="dialogBody">'+html+'</div>'+actions;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#cancel').onclick=closeDialog
}
function closeDialog(){if(saving)return;if(editing&&!confirm('¿Descartar los cambios sin guardar?'))return;editing=false;dlg.close();dlg.innerHTML=''}
dlg.oncancel=e=>{e.preventDefault();closeDialog()};
function historyOf(c){
 const items=rows.filter(r=>r.telefono===c.telefono).sort((a,b)=>b.creado.localeCompare(a.creado));
 openDialog('Historial del cliente','<div><h3>'+esc(c.nombre)+'</h3><p class="muted">'+esc(c.telefono)+'</p></div><button class="primary" id="again">'+svg('plus')+'Nueva solicitud</button>'+items.map((r,i)=>'<button class="ticket" data-ticket="'+i+'">'+tag(r)+'<small class="small">'+date(r.creado,true)+' · #'+displayCode(r)+'</small><p>'+esc(r.detalle.slice(0,125))+(r.detalle.length>125?'…':'')+'</p>'+badge(r)+'</button>').join(''));
 $('#again').onclick=()=>edit(null,c);
 $$('[data-ticket]').forEach(el=>el.onclick=()=>edit(items[+el.dataset.ticket],c));
}
function waNumber(phone){return phone.length===10?'549'+phone:phone}
function edit(original,client){
 const area=original?.area||(section==='t'?'t':'p'),code=original?.codigo||uid(),r=original||{nombre:client?.nombre||'',telefono:client?.telefono||'',detalle:'',estado:'Recibido',origen:'Taller'};
 const head=original?'<div>'+tag(r)+'<small class="small">Ingreso por '+esc(r.origen)+' · '+date(r.creado,true)+'</small><small class="small smallcode">'+esc(code)+'</small></div><div class="btnRow"><button class="border" id="copy">'+svg('copy')+'Copiar código</button>'+(demo?'<span class="small">Contacto desactivado en la demo</span>':'<a class="border" rel="noopener noreferrer" target="_blank" href="https://wa.me/'+waNumber(r.telefono)+'">WhatsApp</a>')+'</div>':'<div class="row"><label>Marca<select name="area"><option value="p" '+(area==='p'?'selected':'')+'>3D360</option><option value="t" '+(area==='t'?'selected':'')+'>Tecnología 360</option></select></label><label>Canal<select name="origen">'+options(['Taller','WhatsApp','Instagram','Teléfono'],'Taller')+'</select></label></div>';
 const fields='<div class="row"><label>Cliente<input name="nombre" required minlength="2" maxlength="80" autocomplete="off" value="'+esc(r.nombre)+'"></label><label>Teléfono<input name="telefono" required inputmode="tel" maxlength="24" autocomplete="off" value="'+esc(r.telefono)+'"></label></div>'+
 '<label>Correo del cliente (opcional)<input name="email_cliente" type="email" maxlength="254" autocomplete="off" value="'+esc(r.email_cliente||'')+'"></label><label><span><input name="avisos_email" type="checkbox" '+(r.avisos_email?'checked':'')+'> El cliente confirmó este correo y acepta recibir avisos de este trabajo</span><small class="small">Solo se envían cambios de estado y presupuestos; no se incluyen notas internas.</small></label>'+
 '<label>Detalle de la solicitud<textarea name="detalle" required minlength="4" maxlength="5000" rows="5">'+esc(r.detalle)+'</textarea></label>'+
 '<label>Estado<select name="estado">'+options(steps[area],r.estado)+'</select><small class="small">El cliente puede consultar este estado con su código.</small></label>'+
 '<div class="row"><label>Fecha prevista<input name="fecha" type="date" value="'+esc(r.fecha_objetivo)+'"></label><label>Presupuesto en ARS<input name="importe" type="number" min="0" max="9999999999.99" step=".01" placeholder="Sin cotizar" value="'+esc(r.presupuesto_ars)+'"></label></div>'+
 '<label>Notas internas<textarea name="notas" maxlength="5000" placeholder="Pendientes, insumos o próximas acciones…">'+esc(r.notas_internas)+'</textarea><small class="small">Solo visibles para administración. No guardes contraseñas.</small></label><div hidden class="error" id="saveMsg" role="alert"></div>';
 openDialog(original?'Solicitud #'+displayCode(r):'Nueva solicitud',(original?head:'')+'<form id="record" class="record">'+(!original?head:'')+fields+'</form>',
 '<div class="dialogFoot"><button class="border" id="dismiss">'+(client?'Historial':'Cancelar')+'</button><button class="primary" id="save" type="submit" form="record">'+(original?'Guardar cambios':'Crear solicitud')+'</button></div>');
 const form=$('#record'),f=form.elements;
 if(!original)f.area.onchange=()=>{f.estado.innerHTML=options(steps[f.area.value],'Recibido')};
 form.oninput=()=>editing=true;form.onchange=()=>editing=true;
 $('#dismiss').onclick=()=>{if(saving)return;if(client){if(!editing||confirm('¿Volver sin guardar los cambios?'))historyOf(client)}else closeDialog()};
 if($('#copy'))$('#copy').onclick=async e=>{const el=e.currentTarget;try{await navigator.clipboard.writeText(code);el.textContent='Código copiado'}catch{el.textContent='Seleccioná el código de arriba'}};
 if(original){const b=document.createElement('button');b.type='button';b.className='border';b.textContent='Finanzas del trabajo';b.onclick=()=>{if(!editing||confirm('¿Descartar cambios sin guardar?'))window.jabFinance.work(original)};$('#copy').parentElement.append(b)}
 if(original&&original.presupuesto_ars!=null){const b=document.createElement('button');b.type='button';b.className='border';b.textContent='Presupuesto PDF';b.onclick=()=>{if(!editing||confirm('¿Descartar los cambios sin guardar?'))quotePrint(original)};$('#copy').parentElement.append(b)}
 form.onsubmit=async e=>{
  e.preventDefault();if(saving)return;
  const a=original?.area||f.area.value,doc={nombre:f.nombre.value.trim(),telefono:f.telefono.value.replace(/[\s()+.-]/g,''),estado:f.estado.value,detalle:f.detalle.value.trim(),presupuesto_ars:f.importe.value===''?null:Number(f.importe.value),fecha_objetivo:f.fecha.value||null,notas_internas:f.notas.value.trim()||null};
  doc.email_cliente=f.email_cliente.value.trim().toLowerCase()||null;doc.avisos_email=!!f.avisos_email.checked;
  const err=msg=>{notice('#saveMsg',msg);$('#saveMsg')?.scrollIntoView({block:'center'})};
  if(doc.avisos_email&&!doc.email_cliente)return err('Ingresá el correo confirmado por el cliente o desactivá los avisos.');
  if(!/^[0-9]{8,15}$/.test(doc.telefono))return err('Ingresá un teléfono con código de área, de 8 a 15 dígitos.');
  if(doc.nombre.length<2||doc.detalle.length<4)return err('Revisá el nombre y el detalle.');
  if(!original)Object.assign(doc,{codigo:code,origen:f.origen.value});
  const current=cycle;saving=true;seq++;loading=false;$('#refresh').disabled=false;$('#new').disabled=false;$('#save').disabled=true;$('#save').textContent='Guardando…';for(const el of f)el.disabled=true;
  try{
   let result;
   if(demo){const now=new Date().toISOString();result={creado:now,...original,...doc,actualizado:now,area:a}}
   else{
    const path=tables[a]+(original?'?codigo=eq.'+encodeURIComponent(code)+'&actualizado=eq.'+encodeURIComponent(original.actualizado):'');
    const saved=await api(path,{method:original?'PATCH':'POST',body:doc,prefer:'return=representation'});
    if(saved?.length!==1)throw {code:'stale'};
    result={...saved[0],area:a}
   }
   if(current!==cycle)return;
   rows=[result,...rows.filter(x=>x.area!==a||x.codigo!==code)];editing=false;dlg.close();dlg.innerHTML='';
   if(original)render();else choose(a);
   say((original?'Cambios guardados':'Solicitud creada')+(demo?' · solo en la demo':'')+' · #'+displayCode(result));
  }catch(ex){if(current===cycle&&$('#save')){err(explain(ex));$('#save').disabled=false;$('#save').textContent='Reintentar';for(const el of f)el.disabled=false}}
  finally{if(current===cycle)saving=false}
 };
}
$('#new').onclick=()=>edit(null);
function csvCell(v){
 let x=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(x))x="'"+x;
 return '"'+x.replaceAll('"','""')+'"';
}
$('#export').onclick=()=>{
 const clients=section==='clients';
 const head=clients?['Cliente','Teléfono','Trabajos','Activos','Último ingreso']:['Código','Fecha de ingreso','Marca','Origen','Cliente','Teléfono','Detalle','Estado','Fecha prevista','Presupuesto ARS'];
 const data=filtered.map(r=>clients?[r.nombre,r.telefono,r.total,r.abiertas,date(r.creado,true)]:[r.codigo,date(r.creado,true),names[r.area],r.origen,r.nombre,r.telefono,r.detalle,r.estado,r.fecha_objetivo,r.presupuesto_ars?.toString().replace('.',',')]);
 const csv=[head,...data].map(row=>row.map(csvCell).join(';')).join('\r\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8;'}));link.download='JAB_'+(demo?'DEMO_':'')+(clients?'Clientes':'Solicitudes')+'_'+dayKey()+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
};


const catalogPhotoBase=host+'/storage/v1/object/public/jab-catalogo/';
const validPhoto=p=>typeof p==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.jpg$/.test(p);
async function uploadCatalogPhoto(file){
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024)throw Error('Elegí JPG, PNG o WebP de hasta 20 MB.');
 const bitmap=await createImageBitmap(file);let blob;
 try{
  const scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.85));
 }finally{bitmap.close()}
 if(!blob||blob.size>2097152)throw Error('La foto supera 2 MB después de reducirla.');
 const path=uid()+'.jpg',c=cycle;
 const response=await fetch(host+'/storage/v1/object/jab-catalogo/'+path,{method:'POST',headers:{apikey:apiKey,Authorization:'Bearer '+session.access_token,'Content-Type':'image/jpeg','x-upsert':'false'},body:blob,signal:AbortSignal.timeout(30000),credentials:'omit'});
 if(!response.ok||cycle!==c)throw Error('No se pudo subir la foto. Comprobá la conexión y la sesión.');
 return path;
}
const catalogFields='id,nombre,descripcion,categoria,imagen,foto_path,precio_ars,activo';
async function loadCatalog(){const result=[];for(let offset=0;;offset+=500){const batch=await api('jab_catalogo?select='+catalogFields+'&order=id.asc&limit=500&offset='+offset);if(!Array.isArray(batch))throw Error();result.push(...batch);if(batch.length<500)return result}}
async function catalogManage(){
 if(demo){openDialog('Catálogo 3D360','<p>El catálogo real se administra iniciando sesión. En la demostración no se modifica información.</p>');return}
 try{
  const items=await loadCatalog();
  openDialog('Catálogo 3D360','<button class="primary" id="catalogNew">Agregar producto</button><p class="small">Editá textos, fotos reales, precio base y visibilidad. Los precios son opcionales.</p>'+items.map((v,i)=>'<button class="ticket" data-catalog-row="'+i+'"><strong>'+esc(v.nombre)+'</strong><p>'+esc(v.categoria)+' · '+esc(money(v.precio_ars))+' · '+(v.activo?'Publicado':'Oculto')+'</p></button>').join(''));
  $('#catalogNew').onclick=()=>catalogEdit();dlg.querySelectorAll('[data-catalog-row]').forEach(b=>b.onclick=()=>catalogEdit(items[+b.dataset.catalogRow]));
 }catch{openDialog('Catálogo 3D360','<p>No pudimos cargar el catálogo. Reintentá.</p>')}
}
function catalogEdit(v){
 const r=v||{nombre:'',descripcion:'',categoria:'Personalizado',imagen:null,precio_ars:null,activo:true};
 openDialog(v?'Editar producto':'Nuevo producto','<form id="catalogForm" class="record"><label>Nombre<input required minlength="2" maxlength="90" name="nombre" value="'+esc(r.nombre)+'"></label><label>Descripción<textarea maxlength="350" name="descripcion">'+esc(r.descripcion)+'</textarea></label><label>Categoría<select name="categoria">'+options(['Decoración','Escritorio','Souvenirs','Personalizado'],r.categoria)+'</select></label><label>Imagen ilustrativa (opcional)<select name="imagen"><option value="">Sin imagen</option>'+options(['florero','soporte','llavero','organizador'],r.imagen)+'</select></label>'+(validPhoto(r.foto_path)?'<img src="'+esc(catalogPhotoBase+r.foto_path)+'" alt="Foto actual" width="180" loading="lazy"><label><input type="checkbox" name="quitarFoto"> Quitar foto actual</label>':'')+'<label>Subir foto real<input name="foto" type="file" accept="image/jpeg,image/png,image/webp"></label><p class="small">JPG, PNG o WebP. Se reduce a 1600 px y se publica con la ficha. No subas información privada.</p><label>Precio base (ARS)<input type="number" min="0" max="9999999999.99" step=".01" name="precio" value="'+esc(r.precio_ars)+'"></label><label><input type="checkbox" name="activo" '+(r.activo?'checked':'')+'> Publicado</label><p class="small">Solo elegí una imagen existente si corresponde al producto. Ocultar conserva la ficha.</p><div class="error" id="catalogError" hidden></div><button class="primary" id="catalogSave">Guardar producto</button></form>');
 const form=$('#catalogForm'),f=form.elements;let uploadedFile=null,uploadedPath=null;
 form.oninput=()=>editing=true;
 form.onsubmit=async e=>{
  e.preventDefault();if(saving||demo||!session)return;
  const doc={nombre:f.nombre.value.trim(),descripcion:f.descripcion.value.trim(),categoria:f.categoria.value,imagen:f.imagen.value||null,precio_ars:f.precio.value===''?null:Number(f.precio.value),activo:f.activo.checked};
  saving=true;$('#catalogSave').disabled=true;
  try{doc.foto_path=f.quitarFoto?.checked?null:(r.foto_path||null);const file=f.foto.files[0];if(file){if(uploadedFile!==file){uploadedPath=await uploadCatalogPhoto(file);uploadedFile=file}doc.foto_path=uploadedPath}const result=await api('jab_catalogo'+(v?'?id=eq.'+v.id:''),{method:v?'PATCH':'POST',body:doc,prefer:'return=representation'});if(!Array.isArray(result)||result.length!==1)throw Error();editing=false;await catalogManage()}
  catch(e){notice('#catalogError',e instanceof Error&&e.message!=='Solicitud rechazada'&&e.message!=='Failed to fetch'&&e.message?e.message:'No se pudo guardar. Revisá los datos y reintentá.')}
  finally{saving=false;if($('#catalogSave'))$('#catalogSave').disabled=false}
 };
}
function quotePrint(r){
 openDialog('Presupuesto','<section class="quote-paper"><h2>'+esc(r.area==='p'?'3D360':'Tecnología 360')+'</h2><p>Rosario, Santa Fe · Argentina</p><p>Referencia: '+esc(r.codigo)+'</p><p>Emitido: '+esc(new Date().toLocaleDateString('es-AR'))+'</p><h3>Cliente: '+esc(r.nombre)+'</h3><p style="white-space:pre-wrap">'+esc(r.detalle)+'</p><h2>Total: '+esc(money(r.presupuesto_ars))+'</h2><p>Importe sujeto a confirmación. No es factura.</p></section><button class="primary" id="quotePrint">Imprimir / Guardar PDF</button>');
 $('#quotePrint').onclick=()=>{document.body.classList.add('printing-quote');window.print()};
}
window.addEventListener('afterprint',()=>document.body.classList.remove('printing-quote'));
async function loadNotificationHistory(){
 const out=[];let offset=0;
 for(;;){
  const batch=await api('jab_notificaciones?select=id,evento,referencia,remitente,destinatario,asunto,estado,creado,intento,resultado&order=creado.desc,id.asc&limit=500&offset='+offset);
  if(!Array.isArray(batch))throw Error();
  out.push(...batch);offset+=batch.length;if(batch.length<500)return out;
 }
}
async function integrationStatus(){
 if(demo||!session){openDialog('Estado del ecosistema','<p>Iniciá sesión para revisar el estado real de las automatizaciones. La demostración no consulta datos privados.</p>');return}
 const c=cycle;
 openDialog('Estado del ecosistema','<p id="integrationWait" role="status">Consultando Supabase…</p>');
 try{
  const x=await api('rpc/jab_estado_integraciones',{method:'POST',body:{}});
  if(c!==cycle||!$('#integrationWait'))return;
  const stamp=v=>v?new Date(v).toLocaleString('es-AR',{timeZone:'America/Argentina/Buenos_Aires'}):'Aún sin ejecución registrada';
  const names={'jab-correo-procesar':'Envío de avisos (cada minuto)','jab-correo-resumen':'Resumen diario (9:00)'};
  const jobs=(x.procesos||[]).map(j=>{const limit=j.nombre==='jab-correo-procesar'?5*60000:26*3600000;const age=j.ultimo_exito?Date.now()-Date.parse(j.ultimo_exito):null;const status=!j.activo?'Desactivado':j.ultimo_estado==='failed'?'Última ejecución fallida':age===null?'Programado; sin ejecución registrada':age>limit?'Revisar: ejecución atrasada':'Activo';return '<p><strong>'+esc(names[j.nombre]||j.nombre)+'</strong><br>'+esc(status)+' · Último éxito: '+esc(stamp(j.ultimo_exito))+'</p>'}).join('');
  const counts=Object.entries(x.notificaciones||{}).map(([k,v])=>'<p>'+esc(k)+': <strong>'+esc(String(v))+'</strong></p>').join('');
  openDialog('Estado del ecosistema','<p><strong>Conexión con Supabase:</strong> disponible</p><p><strong>Correo:</strong> '+(x.correo_configurado?'configurado':'requiere configuración')+'</p><h3>Automatizaciones</h3>'+(jobs||'<p>No hay procesos registrados.</p>')+'<h3>Registro de avisos</h3>'+(counts||'<p>Sin avisos registrados.</p>')+'<h3>Respaldos</h3><p>Podés descargar una copia privada de los datos del panel. La copia automática de Servidor360 es externa y no se verifica desde este sitio.</p><div class="btnRow"><button class="border" id="integrationRefresh">Actualizar</button><button class="primary" id="integrationBackup">Exportar copia</button></div><p class="small">Última consulta: '+esc(stamp(x.consultado))+'</p>');
  $('#integrationRefresh').onclick=integrationStatus;$('#integrationBackup').onclick=backupAll;
 }catch{if(c===cycle&&$('#integrationWait'))openDialog('Estado del ecosistema','<p>No se pudo consultar el estado real. Reintentá desde el menú.</p>')}
}
if($('#integrationStatus'))$('#integrationStatus').onclick=integrationStatus;
async function backupAll(){
 if(demo||!session){openDialog('Copia de seguridad','<p>Ingresá con tu cuenta para exportar tus datos reales.</p>');return}
 openDialog('Copia de seguridad','<p>Descargá un archivo JSON con solicitudes, datos de clientes, notas internas, catálogo (incluye referencias a fotos), caja, costos, inventario, consumos, historial de stock y registro de notificaciones (sin claves ni cuerpos de mensajes). No incluye los archivos de fotos. Guardalo en un lugar privado. No es una copia automática del servidor.</p><button class="primary" id="backupDownload">Descargar respaldo privado</button><div id="backupMsg" class="error" hidden></div>');
 $('#backupDownload').onclick=async()=>{const b=$('#backupDownload');b.disabled=true;try{const [p,t,catalogo,gestion,notificaciones]=await Promise.all([loadArea('p'),loadArea('t'),loadCatalog(),window.jabExportManagement(),loadNotificationHistory()]);const url=URL.createObjectURL(new Blob([JSON.stringify({version:5,fecha:new Date().toISOString(),pedidos:p,consultas:t,catalogo,...gestion,notificaciones},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='JAB-respaldo-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);notice('#backupMsg','Archivo generado.',true)}catch{notice('#backupMsg','No se pudo completar la descarga.')}finally{b.disabled=false}};
}
function costTool(){
 openDialog('Calculadora 3D360','<form id="costForm" class="record"><label>Gramos totales de filamento<input type="number" min="0" step=".01" name="g" required></label><label>Precio por kg (ARS)<input type="number" min="0" step=".01" name="kg" required></label><label>Horas de impresión (totales)<input type="number" min="0" step=".01" name="h" required></label><label>Costo por hora (máquina y energía)<input type="number" min="0" step=".01" name="hr" required></label><label>Mano de obra, empaque y otros costos (total)<input type="number" min="0" step=".01" name="other" value="0" required></label><label>Unidades<input type="number" min="1" step="1" name="qty" value="1" required></label><label>Margen bruto deseado (%)<input type="number" min="0" max="95" step=".1" name="margin" value="30" required></label><button class="primary">Calcular</button><div id="costResult" aria-live="polite"></div></form>');
 $('#costForm').onsubmit=e=>{e.preventDefault();const f=e.target.elements;const cost=+f.g.value/1000*+f.kg.value + +f.h.value*+f.hr.value + +f.other.value;const total=cost/(1-+f.margin.value/100);$('#costResult').innerHTML='<p>Costo total: '+esc(money(cost))+'</p><p>Venta sugerida total: <strong>'+esc(money(total))+'</strong></p><p>Precio por unidad: '+esc(money(total/+f.qty.value))+'</p><p class="small">No incluye comisiones o impuestos salvo que los hayas sumado a los costos.</p>'};
}
$('#catalogManage').onclick=catalogManage;$('#backupAll').onclick=backupAll;$('#costTool').onclick=costTool;

handleRecoveryCallback();

/* JAB: caja real e inventario privado. Sin datos personales en almacenamiento local. */
(() => {
 const areas={p:'3D360',t:'Tecnología 360'};
 const tables={cash:'jab_caja',stock:'jab_inventario'};
 const titles={cash:'Caja y movimientos',stock:'Inventario de insumos'};
 const fields={cash:'id,fecha,area,tipo,concepto,importe,referencia,pedido_codigo,consulta_codigo',stock:'id,area,nombre,unidad,stock,minimo,costo_unitario,activo,actualizado'};
 const records={cash:[],stock:[]};
 const fmt=n=>new Intl.NumberFormat('es-AR',{maximumFractionDigits:3}).format(n);
 const opts=(obj,val)=>Object.entries(obj).map(([k,v])=>'<option value="'+esc(k)+'"'+(k===val?' selected':'')+'>'+esc(v)+'</option>').join('');
 async function all(kind){
  const arr=[];
  for(let offset=0;;offset+=500){
   const result=await api(tables[kind]+'?select='+fields[kind]+'&order='+(kind==='cash'?'fecha.desc,id.asc':'nombre.asc,id.asc')+'&limit=500&offset='+offset);
   if(!Array.isArray(result))throw Error('Respuesta inválida');arr.push(...result);if(result.length<500)return arr;
  }
 }
 window.jabExportManagement=async()=>{const [caja,inventario,extra]=await Promise.all([all('cash'),all('stock'),window.jabFinance.export()]);return {caja,inventario,...extra}};
 async function open(kind){
  if(demo){openDialog(titles[kind],'<p>Ingresá con tu cuenta de administrador para gestionar los datos reales. La demo no guarda información.</p>');return}
  const c=cycle;
  openDialog(titles[kind],'<p id="jabWait" role="status">Cargando datos privados…</p>');
  try{const result=await all(kind);if(c!==cycle||!$('#jabWait'))return;records[kind]=result;renderList(kind)}
  catch{if(c===cycle&&$('#jabWait'))openDialog(titles[kind],'<p>No pudimos cargar los datos. Reintentá desde el menú.</p>')}
 }
 function renderList(kind){
  const cash=kind==='cash', items=records[kind];
  openDialog(titles[kind],'<div class="managementTools"><button class="primary" id="jabAdd">'+(cash?'Registrar movimiento':'Agregar insumo')+'</button><label>Emprendimiento<select id="jabArea">'+opts({'':'Todos',...areas},'')+'</select></label>'+(cash?'<label>Mes<input id="jabMonth" type="month" value="'+dayKey().slice(0,7)+'"></label>':'<label>Buscar insumo<input id="jabSearch" type="search" placeholder="Nombre"></label><label><input id="jabArchived" type="checkbox"> Mostrar archivados</label>')+'</div><div id="jabMetrics" class="managementMetrics"></div><div id="jabRows" class="managementRows"></div><p class="small">'+(cash?'Caja real: anotá cobros y pagos efectivos. No cuenta presupuestos ni mide por sí sola la ganancia contable.':'Registrá reposiciones desde cada insumo y consumos desde Finanzas del trabajo. El stock y el costo se actualizan juntos. Usá la edición manual solo para ajustes de inventario.')+'</p>');
  const refresh=()=>{
   const area=$('#jabArea').value;
   const shown=items.filter(r=>(!area||r.area===area)&&(cash?(!$('#jabMonth').value||r.fecha.startsWith($('#jabMonth').value)):($('#jabArchived').checked||r.activo)&&r.nombre.toLowerCase().includes($('#jabSearch').value.trim().toLowerCase())));
   if(cash){
    const inc=shown.reduce((s,r)=>s+(r.tipo==='ingreso'?Math.round(Number(r.importe)*100):0),0),out=shown.reduce((s,r)=>s+(r.tipo==='egreso'?Math.round(Number(r.importe)*100):0),0);
    $('#jabMetrics').innerHTML=[['Cobrado',money(inc/100)],['Pagado',money(out/100)],['Saldo de caja',money((inc-out)/100)]].map(([l,v])=>'<div><small>'+l+'</small><strong>'+esc(v)+'</strong></div>').join('');
   }else{
    const active=shown.filter(r=>r.activo),low=active.filter(r=>Number(r.stock)<=Number(r.minimo));$('#jabMetrics').innerHTML=[['Insumos activos',active.length],['En mínimo o por debajo',low.length]].map(([l,v])=>'<div><small>'+l+'</small><strong>'+v+'</strong></div>').join('');
   }
   $('#jabRows').innerHTML=shown.map((r,i)=>'<button class="ticket managementTicket" data-jab-row="'+i+'"><strong>'+esc(cash?r.concepto:r.nombre)+'</strong><p>'+esc(areas[r.area])+' · '+esc(cash?r.fecha:r.activo?'Activo':'Archivado')+'</p><span>'+esc(cash?(r.tipo==='ingreso'?'+ ':'− ')+money(r.importe):fmt(r.stock)+' '+r.unidad+' · mín. '+fmt(r.minimo))+'</span>'+(cash?'':Number(r.stock)<=Number(r.minimo)&&r.activo?'<small class="warningStock">Reponer</small>':'')+'</button>').join('')||'<p>No hay registros para esta selección.</p>';
   dlg.querySelectorAll('[data-jab-row]').forEach(b=>b.onclick=()=>editRecord(kind,shown[+b.dataset.jabRow]));
  };
  $('#jabAdd').onclick=()=>editRecord(kind);$('#jabArea').onchange=refresh;
  if(cash)$('#jabMonth').onchange=refresh;else{$('#jabSearch').oninput=refresh;$('#jabArchived').onchange=refresh}refresh();
 }
 function editRecord(kind,r){
  const cash=kind==='cash';r=r||{};
  const input=(name,label,type,value,extra='')=>'<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value??'')+'" '+extra+'></label>';
  openDialog((r.id?'Editar ':'Nuevo ')+(cash?'movimiento':'insumo'),'<form id="jabRecord" class="record"><label>Emprendimiento<select name="area" required>'+opts(areas,r.area||'p')+'</select></label>'+
  (cash?input('fecha','Fecha del movimiento','date',r.fecha||dayKey(),'required')+'<label>Tipo<select name="tipo">'+opts({ingreso:'Cobro',egreso:'Pago'},r.tipo||'ingreso')+'</select></label>'+input('concepto','Concepto','text',r.concepto,'required maxlength="180"')+input('importe','Importe efectivo (ARS)','number',r.importe,'required min="0.01" max="999999999999" step="0.01"')+input('referencia','Referencia libre (opcional)','text',r.referencia,'maxlength="100"')+'<label>Vincular trabajo (opcional)<select name="job" id="jabLinked"></select></label>':
  input('nombre','Nombre del insumo / repuesto','text',r.nombre,'required maxlength="180"')+'<label>Unidad<select name="unidad">'+opts({unidad:'Unidades',gramo:'Gramos',metro:'Metros',ml:'Mililitros'},r.unidad||'unidad')+'</select></label>'+input('stock','Existencias actuales','number',r.stock??0,'required min="0" max="99999999999" step="0.001"')+input('minimo','Stock mínimo','number',r.minimo??0,'required min="0" max="99999999999" step="0.001"')+input('costo_unitario','Costo por unidad de medida (ARS)','number',r.costo_unitario??0,'required min="0" max="999999999999" step="0.01"')+'<label>Estado<select name="activo">'+opts({true:'Activo',false:'Archivado'},String(r.activo!==false))+'</select></label>')+
  '<div id="jabSaveError" class="error" hidden></div><button class="primary" id="jabSave">Guardar</button><button type="button" class="border" id="jabBack">Volver al listado</button></form>');
  const f=$('#jabRecord');
  if(cash){
   let current=r.pedido_codigo||r.consulta_codigo||'';
   const renderLinks=()=>{const area=f.elements.area.value, choices={'':'Sin vincular'};for(const job of rows.filter(x=>x.area===area)){choices[job.codigo]=job.nombre+' · #'+displayCode(job)+' · '+job.estado;}
    if(current&&!choices[current]&&area===r.area)choices[current]='Trabajo vinculado · '+current.slice(0,8);
    $('#jabLinked').innerHTML=opts(choices,current);};
   renderLinks();f.elements.area.onchange=()=>{current='';renderLinks();editing=true};
  }else if(r.id){const b=document.createElement('button');b.type='button';b.className='border';b.textContent='Historial de existencias';b.onclick=()=>{if(!editing||confirm('¿Descartar cambios?'))window.jabFinance.history(r)};f.append(b);if(r.activo){const add=document.createElement('button');add.type='button';add.className='primary';add.textContent='Registrar reposición de stock';add.onclick=()=>{if(!editing||confirm('¿Descartar cambios?'))window.jabFinance.replenish(r,()=>open('stock'))};f.append(add)}}
  f.oninput=()=>editing=true;$('#jabBack').onclick=()=>{if(!editing||confirm('¿Descartar cambios?')){editing=false;renderList(kind)}};
  f.onsubmit=async e=>{
   e.preventDefault();if(saving)return;
   const data=Object.fromEntries(new FormData(f));const body=cash?{...data,concepto:data.concepto.trim(),referencia:data.referencia.trim(),importe:Number(data.importe)}:{...data,nombre:data.nombre.trim(),stock:Number(data.stock),minimo:Number(data.minimo),costo_unitario:Number(data.costo_unitario),activo:data.activo==='true',actualizado:new Date().toISOString()};
   if(cash){body.pedido_codigo=body.area==='p'&&data.job?data.job:null;body.consulta_codigo=body.area==='t'&&data.job?data.job:null;delete body.job;}
   if(!(cash?body.concepto:body.nombre)){notice('#jabSaveError','Completá el nombre o concepto.');return}
   const c=cycle; saving=true;$('#jabSave').disabled=true;
   try{
    if(!cash&&r.id&&Number(r.stock)===body.stock)delete body.stock;
    const guard=!cash&&r.id&&'stock' in body?'&stock=eq.'+encodeURIComponent(r.stock):'';
    const result=await api(tables[kind]+(r.id?'?id=eq.'+encodeURIComponent(r.id)+guard:''),{method:r.id?'PATCH':'POST',body,prefer:'return=representation'});
    if(!Array.isArray(result)||result.length!==1)throw Error();if(c!==cycle)return;
    if(r.id)records[kind]=records[kind].map(v=>v.id===r.id?result[0]:v);else records[kind]=[result[0],...records[kind]];
    editing=false;renderList(kind);say('Guardado correctamente')
   }catch{if(c===cycle)notice('#jabSaveError','No se pudo guardar. Actualizá la lista antes de reintentar.')}
   finally{if(c===cycle){saving=false;if($('#jabSave'))$('#jabSave').disabled=false}}
  };
 }
 $('#cashManage').onclick=()=>open('cash');$('#stockManage').onclick=()=>open('stock');
})();

/* JAB finanzas y alertas: solo sesión del titular; demostración aislada. */
(() => {
const getAll=async (table,fields,order)=>{const out=[];for(let offset=0;;offset+=500){const v=await api(table+'?select='+fields+'&order='+order+'&limit=500&offset='+offset);if(!Array.isArray(v))throw Error();out.push(...v);if(v.length<500)return out}};
const cashFields='id,area,fecha,tipo,concepto,importe,referencia,pedido_codigo,consulta_codigo';
const costFields='id,pedido_codigo,consulta_codigo,fecha,concepto,importe';
const stockFields='id,area,nombre,unidad,stock,minimo,activo,costo_unitario';
const readCash=()=>getAll('jab_caja',cashFields,'fecha.desc,id.asc');
const readCosts=()=>getAll('jab_costos',costFields,'fecha.desc,id.asc');
const readStock=()=>getAll('jab_inventario',stockFields,'nombre.asc,id.asc');
const readOperations=()=>getAll('jab_stock_operaciones','id,insumo_id,tipo,cantidad,costo_unitario,nombre,unidad,pedido_codigo,consulta_codigo,costo_id,creado','creado.desc,id.asc');
const readHistory=()=>getAll('jab_stock_historial','id,insumo_id,fecha,anterior,nuevo','fecha.desc,id.asc');
const brands={p:'3D360',t:'Tecnología 360'};
const select=(choices,value='')=>Object.entries(choices).map(([k,v])=>'<option value="'+esc(k)+'"'+(k===value?' selected':'')+'>'+esc(v)+'</option>').join('');
const cents=v=>Math.round(Number(v||0)*100);
const sum=(items,fn)=>items.reduce((n,r)=>n+fn(r),0);
const m=n=>esc(money(n/100));
const match=(entry,r)=>entry[r.area==='p'?'pedido_codigo':'consulta_codigo']===r.codigo;
const linked=(r)=>({pedido_codigo:r.area==='p'?r.codigo:null,consulta_codigo:r.area==='t'?r.codigo:null});
const badgeText=(value)=>'<span>'+esc(value)+'</span>';
function metrics(items){return '<div class="managementMetrics">'+items.map(([label,value])=>'<div><small>'+esc(label)+'</small><strong>'+value+'</strong></div>').join('')+'</div>'}
function demoData(){
 const j=rows.find(r=>r.area==='p'&&r.presupuesto_ars!=null),t=rows.find(r=>r.area==='t'&&r.presupuesto_ars!=null),fecha=dayKey();
 const caja=[{area:'p',fecha,tipo:'ingreso',importe:15000,...(j?linked(j):{})},{area:'t',fecha,tipo:'ingreso',importe:32000,...(t?linked(t):{})},{area:'p',fecha,tipo:'egreso',importe:8500},{area:'t',fecha,tipo:'egreso',importe:12000}];
 const costos=j?[{...linked(j),fecha,concepto:'Material ilustrativo',importe:6000}]:[];
 return {jobs:rows,caja,costos,stock:[{area:'p',nombre:'PLA de ejemplo',unidad:'gramo',stock:50,minimo:100,activo:true}]};
}
let taskSeq=0;
async function dataDialog(title, fn){
 const c=cycle,seq=++taskSeq;
 openDialog(title,'<p id="financeWait" role="status">Cargando información…</p>');
 try{
  let data;
  if(demo)data=demoData();else{const [p,t,caja,costos,stock,operaciones]=await Promise.all([loadArea('p'),loadArea('t'),readCash(),readCosts(),readStock(),readOperations()]);data={jobs:[...p,...t],caja,costos,stock,operaciones}}
  if(c===cycle&&seq===taskSeq&&$('#financeWait'))fn(data);
 }catch{if(c===cycle&&seq===taskSeq&&$('#financeWait'))openDialog(title,'<p>No se pudieron cargar todos los datos. Reintentá desde el menú.</p>')}
}
function jobTotals(r,data){
 const cash=data.caja.filter(v=>match(v,r)),costs=data.costos.filter(v=>match(v,r));
 const collected=sum(cash,v=>v.tipo==='ingreso'?cents(v.importe):0), paid=sum(cash,v=>v.tipo==='egreso'?cents(v.importe):0);
 const cost=sum(costs,v=>cents(v.importe)), quoted=r.presupuesto_ars==null?null:cents(r.presupuesto_ars);
 return {cash,costs,collected,paid,cost,quoted,balance:quoted===null?null:quoted-collected,margin:quoted===null||!costs.length?null:quoted-cost};
}
function dashboard(data){
 openDialog('Dashboard financiero','<div class="managementTools"><label>Marca<select id="finArea">'+select({'':'Ambas marcas',...brands})+'</select></label><label>Mes de caja<input id="finMonth" type="month" value="'+dayKey().slice(0,7)+'"></label></div>'+(demo?'<p class="small">Datos ilustrativos: no representan tus resultados reales.</p>':'')+'<div id="finStats"></div><h3>Flujo de caja por marca</h3><div id="finBars"></div><h3>Rentabilidad por trabajo</h3><label class="finFilter">Buscar cliente o código<input id="finSearch" type="search" placeholder="Nombre, código o detalle"></label><div id="finJobs"></div><p class="small">Caja mensual: cobros y pagos efectivos. Trabajos: acumulado histórico por solicitud; margen estimado = presupuesto menos costos imputados, no ganancia definitiva. Incluye presupuestos no confirmados; no equivale a deuda exigible. No incorpora costos que todavía no cargaste.</p>');
 function render(){
  const area=$('#finArea').value,month=$('#finMonth').value,q=fold($('#finSearch').value.trim());
  const current=data.caja.filter(r=>(!area||r.area===area)&&(!month||r.fecha.startsWith(month)));
  const inc=sum(current,r=>r.tipo==='ingreso'?cents(r.importe):0),out=sum(current,r=>r.tipo==='egreso'?cents(r.importe):0);
  const jobs=data.jobs.filter(r=>!area||r.area===area);
  const pending=jobs.filter(r=>r.estado!=='Cancelado').reduce((v,r)=>v+Math.max(0,jobTotals(r,data).balance||0),0);
  const noCosts=jobs.filter(r=>r.presupuesto_ars!=null&&r.estado!=='Cancelado'&&!jobTotals(r,data).costs.length).length;
  $('#finStats').innerHTML=metrics([['Cobros del período',m(inc)],['Pagos del período',m(out)],['Flujo neto',m(inc-out)],['Presupuesto menos cobros (histórico)',m(pending)],['Cotizados sin costos registrados',esc(noCosts)]]);
  const chart=Object.keys(brands).filter(a=>!area||a===area).map(a=>({a,inc:sum(current,r=>r.area===a&&r.tipo==='ingreso'?cents(r.importe):0),out:sum(current,r=>r.area===a&&r.tipo==='egreso'?cents(r.importe):0)}));
  const max=Math.max(1,...chart.flatMap(x=>[x.inc,x.out]));
  $('#finBars').innerHTML=chart.map(v=>'<div class="finBarGroup"><strong>'+esc(brands[v.a])+'</strong><div><span>Cobros '+m(v.inc)+'</span><div class="finTrack"><i style="width:'+100*v.inc/max+'%"></i></div></div><div><span>Pagos '+m(v.out)+'</span><div class="finTrack finOut"><i style="width:'+100*v.out/max+'%"></i></div></div></div>').join('');
  const shown=jobs.filter(r=>!q||fold([r.nombre,r.codigo,r.detalle].join(' ')).includes(q));
  $('#finJobs').innerHTML=shown.map((r,i)=>{const t=jobTotals(r,data);return '<button class="ticket managementTicket" data-fin-job="'+i+'"><strong>'+esc(r.nombre)+' · #'+esc(displayCode(r))+'</strong><p>'+esc(brands[r.area])+' · '+esc(r.estado)+'</p><span>Cobrado '+m(t.collected)+' · '+(t.margin===null?'Margen sin calcular':'Margen estimado '+m(t.margin))+'</span></button>'}).join('')||'<p>No hay solicitudes para esta selección.</p>';
  dlg.querySelectorAll('[data-fin-job]').forEach(b=>b.onclick=()=>workView(shown[+b.dataset.finJob],data));
 }
 $('#finArea').onchange=render;$('#finMonth').onchange=render;$('#finSearch').oninput=render;render();
}
function workView(r,data){
 const t=jobTotals(r,data);
 const title='Finanzas · #'+displayCode(r);
 const rate=t.margin!==null&&t.quoted>0?' · '+(100*t.margin/t.quoted).toFixed(1)+'%':'';
 openDialog(title,'<p><strong>'+esc(r.nombre)+'</strong> · '+esc(brands[r.area])+' · '+esc(r.estado)+'</p>'+metrics([['Presupuesto',t.quoted===null?'Sin cotizar':m(t.quoted)],['Cobrado',m(t.collected)],['Saldo presupuesto',t.balance===null?'Sin cotizar':m(t.balance)],['Pagos asociados',m(t.paid)],['Costos imputados',t.costs.length?m(t.cost):'Sin cargar'],['Margen estimado',t.margin===null?'Sin calcular':m(t.margin)+esc(rate)]])+
 (demo?'<p class="small">Demostración: no se guardan movimientos.</p>':'<div class="finActions"><button class="primary" id="finCollect">Registrar cobro / anticipo</button><button class="border" id="finPay">Registrar pago</button><button class="border" id="finCost">Imputar costo</button><button class="primary" id="finConsume">Registrar consumo de insumo</button></div>')+'<h3>Movimientos vinculados</h3><div class="managementRows">'+(t.cash.map((v,i)=>'<button class="ticket managementTicket" data-fin-cash="'+i+'"><strong>'+esc(v.concepto||v.tipo)+'</strong><span>'+esc(v.fecha)+' · '+(v.tipo==='ingreso'?'+ ':'− ')+m(cents(v.importe))+'</span></button>').join('')||'<p>Sin movimientos vinculados.</p>')+'</div><h3>Costos imputados</h3><div class="managementRows">'+(t.costs.map((v,i)=>'<button class="ticket managementTicket" data-fin-cost="'+i+'"><strong>'+esc(v.concepto)+'</strong><span>'+esc(v.fecha)+' · '+m(cents(v.importe))+'</span></button>').join('')||'<p>Sin costos cargados.</p>')+'</div><h3>Consumos de inventario</h3>'+((data.operaciones||[]).filter(v=>match(v,r)).map(v=>'<p>'+esc(v.nombre)+' · '+esc(v.cantidad)+' '+esc(v.unidad)+' · '+esc(money(Number(v.cantidad)*Number(v.costo_unitario)))+'</p>').join('')||'<p class="small">Sin consumos registrados.</p>')+'<p class="small">Registrá el pago en caja cuando salga dinero. Imputá el costo del trabajo una sola vez (material, mano de obra, repuesto, etc.). No se suman pagos y costos entre sí para calcular el margen.</p><button class="border" id="finReturn">Volver al dashboard</button><button class="border" id="finJobDetail">Abrir solicitud</button>');
 $('#finReturn').onclick=()=>dashboard(data);$('#finJobDetail').onclick=()=>edit(r);
 if(!demo){$('#finCollect').onclick=()=>record(r,data,'ingreso');$('#finPay').onclick=()=>record(r,data,'egreso');$('#finCost').onclick=()=>record(r,data,'cost');$('#finConsume').onclick=()=>stockMovement(r,data.stock.filter(v=>v.activo&&v.area===r.area),()=>window.jabFinance.work(r));
 dlg.querySelectorAll('[data-fin-cash]').forEach(b=>b.onclick=()=>record(r,data,t.cash[+b.dataset.finCash].tipo,t.cash[+b.dataset.finCash]));
 dlg.querySelectorAll('[data-fin-cost]').forEach(b=>{const item=t.costs[+b.dataset.finCost];if((data.operaciones||[]).some(v=>v.costo_id===item.id)){b.disabled=true;b.title='Costo generado por consumo de stock'}else b.onclick=()=>record(r,data,'cost',item)});}
}
function stockMovement(job,items,back){
 const operationId=uid(),type=job?'consumo':'reposicion';
 if(!items.length){openDialog('Registrar consumo','<p>No hay insumos activos para esta marca. Agregalos primero en Inventario.</p><button class="border" id="moveBack">Volver</button>');$('#moveBack').onclick=back;return}
 openDialog(job?'Registrar consumo de insumo':'Registrar reposición','<form id="moveForm" class="record"><label>Insumo<select name="insumo">'+items.map(v=>'<option value="'+esc(v.id)+'">'+esc(v.nombre)+' · '+esc(v.stock)+' '+esc(v.unidad)+'</option>').join('')+'</select></label><label>Cantidad<input name="cantidad" type="number" required min=".001" max="99999999999" step=".001"></label><p id="moveInfo" class="small"></p><p class="small">'+(job?'Se descuenta el stock y se imputa el costo en este trabajo. No vuelvas a cargar el mismo material manualmente.':'Se suman las existencias. El pago de la compra se registra aparte en Caja.')+'</p><div class="error" id="moveError" hidden></div><button class="primary" id="moveSave">Confirmar '+type+'</button><button class="border" type="button" id="moveBack">Volver</button></form>');
 const f=$('#moveForm');const show=()=>{const v=items.find(x=>x.id===f.elements.insumo.value);$('#moveInfo').textContent='Stock: '+v.stock+' '+v.unidad+' · '+money(v.costo_unitario)+' por '+v.unidad+' · '+(job?'Costo estimado: '+money(Number(f.elements.cantidad.value||0)*Number(v.costo_unitario)):'Entrada de stock')};
 f.oninput=()=>{editing=true;show()};show();$('#moveBack').onclick=()=>{if(!editing||confirm('¿Descartar cambios?'))back()};
 let pending=null;
 f.onsubmit=async e=>{e.preventDefault();if(saving||demo)return;const selected=items.find(x=>x.id===f.elements.insumo.value),qty=Number(f.elements.cantidad.value);if(!pending&&job&&qty>Number(selected.stock)){notice('#moveError','Stock insuficiente. Revisá existencias.');return}
  const body={p_id:operationId,p_insumo:selected.id,p_tipo:type,p_cantidad:qty,p_pedido:job?.area==='p'?job.codigo:null,p_consulta:job?.area==='t'?job.codigo:null};
  if(pending&&JSON.stringify(pending)!==JSON.stringify(body)){notice('#moveError','Reintentá con los mismos datos para evitar un duplicado.');return}
  pending=body;saving=true;$('#moveSave').disabled=true;const c=cycle;
  try{const id=await api('rpc/jab_movimiento_stock',{method:'POST',body});if(id!==operationId)throw Error();if(c!==cycle)return;editing=false;say('Inventario actualizado');back()}
  catch(e){if(c===cycle){if(e.status&&e.status<500){pending=null;notice('#moveError','No se registró. Revisá stock, cantidad y permisos.')}else notice('#moveError','No se confirmó. Reintentá con los mismos datos sin cerrar esta ficha: no se duplica.')}}
  finally{if(c===cycle){saving=false;if($('#moveSave'))$('#moveSave').disabled=false}}
 };
}
function record(r,data,kind,old={}){
 const cost=kind==='cost';
 openDialog((old.id?'Editar ':'Registrar ')+(cost?'costo':kind==='ingreso'?'cobro':'pago'),'<p>Trabajo #'+esc(displayCode(r))+' · '+esc(r.nombre)+'</p><form class="record" id="finForm"><label>Fecha<input name="fecha" type="date" required value="'+esc(old.fecha||dayKey())+'"></label><label>Concepto<input name="concepto" required maxlength="180" value="'+esc(old.concepto||'')+'" placeholder="'+(cost?'Filamento, repuesto, mano de obra':'Anticipo, saldo, compra')+'"></label><label>Importe (ARS)<input name="importe" type="number" min="0.01" max="999999999999" step="0.01" required value="'+esc(old.importe??'')+'"></label><div id="finErr" class="error" hidden></div><button class="primary" id="finSave">Guardar</button><button class="border" type="button" id="finCancel">Volver</button></form>');
 const f=$('#finForm');f.oninput=()=>editing=true;$('#finCancel').onclick=()=>{if(!editing||confirm('¿Descartar cambios?')){editing=false;workView(r,data)}};
 f.onsubmit=async e=>{
  e.preventDefault();if(saving||demo)return;const v=Object.fromEntries(new FormData(f));const body={...v,concepto:v.concepto.trim(),importe:Number(v.importe),...linked(r),...(cost?{}:{area:r.area,tipo:kind,referencia:displayCode(r)})};if(!body.concepto){notice('#finErr','Completá el concepto');return}
  const c=cycle; saving=true;$('#finSave').disabled=true;
  try{const res=await api((cost?'jab_costos':'jab_caja')+(old.id?'?id=eq.'+encodeURIComponent(old.id):''),{method:old.id?'PATCH':'POST',body,prefer:'return=representation'});if(!Array.isArray(res)||res.length!==1)throw Error();if(c!==cycle)return;
  const key=cost?'costos':'caja';data[key]=[res[0],...data[key].filter(v=>v.id!==res[0].id)];editing=false;workView(r,data);say('Movimiento guardado');
  }catch{if(c===cycle)notice('#finErr','No se pudo guardar. Actualizá antes de reintentar.')}
  finally{if(c===cycle){saving=false;if($('#finSave'))$('#finSave').disabled=false}}
 };
}
function alerts(data){
 const today=dayKey(),soon=dayKey(2);
 const open=data.jobs.filter(r=>!closed(r)),lateJobs=open.filter(r=>r.fecha_objetivo&&r.fecha_objetivo<today),due=open.filter(r=>r.fecha_objetivo&&r.fecha_objetivo>=today&&r.fecha_objetivo<=soon),newJobs=open.filter(r=>r.estado==='Recibido'),quotes=open.filter(r=>r.estado==='Esperando confirmación'),ready=open.filter(r=>r.estado==='Listo para retirar'),low=data.stock.filter(r=>r.activo&&Number(r.stock)<=Number(r.minimo));
 const groups=[['Vencidos',lateJobs],['Entregas hasta pasado mañana',due],['Solicitudes nuevas',newJobs],['Presupuestos por confirmar',quotes],['Listos para retirar',ready]];
 openDialog('Alertas y seguimiento',(demo?'<p class="small">Ejemplo de funcionamiento. No envía mensajes.</p>':'')+metrics(groups.map(([n,v])=>[n,esc(v.length)]).concat([['Insumos para reponer',esc(low.length)]]))+
 groups.map(([label,list],idx)=>'<section class="finAlertGroup"><h3>'+esc(label)+'</h3>'+(list.map((r,i)=>'<div class="finAlert"><button class="ticket managementTicket" data-alert-group="'+idx+'" data-alert-job="'+i+'"><strong>'+esc(r.nombre)+' · #'+esc(displayCode(r))+'</strong><span>'+esc(brands[r.area])+' · '+esc(r.fecha_objetivo||r.estado)+'</span></button>'+(!demo&&/^[0-9]{8,15}$/.test(r.telefono)?'<a class="border" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+esc(waNumber(r.telefono))+'?text='+encodeURIComponent('Hola '+r.nombre.split(' ')[0]+', te escribo desde '+brands[r.area]+'. '+(idx===4?'Tu trabajo está listo para coordinar la entrega.':idx===3?'¿Pudiste revisar el presupuesto?':idx===2?'Recibimos tu solicitud, vamos a revisarla.':'Quería coordinar el seguimiento de tu trabajo.')+' Referencia #'+displayCode(r))+ '">Preparar WhatsApp</a>':'')+'</div>').join('')||'<p class="small">Sin pendientes.</p>')+'</section>').join('')+'<h3>Stock mínimo</h3>'+ (low.map(r=>'<p>'+esc(r.nombre)+' · '+esc(brands[r.area])+' · '+esc(r.stock)+' '+esc(r.unidad)+'</p>').join('')||'<p class="small">Sin alertas de stock.</p>')+'<p class="small">Se recalculan al abrir o actualizar el panel. WhatsApp abre un borrador para que lo revises y envíes vos; no se envía nada automáticamente.</p>');
 dlg.querySelectorAll('[data-alert-job]').forEach(b=>b.onclick=()=>edit(groups[+b.dataset.alertGroup][1][+b.dataset.alertJob]));
}
window.jabFinance={
 dashboard:()=>dataDialog('Dashboard financiero',dashboard),
 work:r=>dataDialog('Finanzas del trabajo',d=>workView(d.jobs.find(v=>v.codigo===r.codigo&&v.area===r.area)||r,d)),
 alerts:()=>dataDialog('Alertas y seguimiento',alerts),
 export:async()=>({costos:await readCosts(),historial_stock:await readHistory(),operaciones_stock:await readOperations()}),
 replenish:(r,back)=>stockMovement(null,[r],back),
 history:async r=>{
  if(demo)return;
  const c=cycle;openDialog('Historial · '+r.nombre,'<p id="stockWait">Cargando historial…</p>');try{const list=(await readHistory()).filter(v=>v.insumo_id===r.id);if(c!==cycle||!$('#stockWait'))return;openDialog('Historial · '+r.nombre,list.map(v=>'<p>'+esc(new Date(v.fecha).toLocaleString('es-AR',{timeZone:zone}))+' · '+esc(v.anterior)+' → '+esc(v.nuevo)+' '+esc(r.unidad)+'</p>').join('')||'<p>Sin cambios registrados desde la activación del historial.</p>')}catch{if(c===cycle&&$('#stockWait'))openDialog('Historial','<p>No pudimos cargar el historial.</p>')}
 }
};
$('#financeManage').onclick=window.jabFinance.dashboard;$('#alertManage').onclick=window.jabFinance.alerts;
})();

/* JAB · correo corporativo, cola y estado de entrega privados */
async function correoJAB(){
 if(demo||!session){openDialog('Correo y notificaciones','<p>Los avisos reales están disponibles solo en el panel privado. En la demo no se envían correos.</p>');return;}
 const c=cycle;
 openDialog('Correo y notificaciones','<p id="mailWait" role="status">Consultando la cola privada…</p>');
 try{
 const [configured, logs]=await Promise.all([api('rpc/jab_correo_configurado',{method:'POST',body:{}}),api('jab_notificaciones?select=id,evento,remitente,destinatario,asunto,estado,creado,intento,resultado&order=creado.desc&limit=100')]);
 if(c!==cycle||!$('#mailWait'))return;
 const state={pendiente:'Pendiente',aceptado:'Aceptado por Mailjet',error:'Error',incierto:'Revisar entrega',vencido:'Vencido/cancelado'};
 const all=['juan','contacto','3d360','tecnologia360','administracion','renova'];
 const info= configured===true?'Credenciales instaladas. El estado “Aceptado” indica aceptación por Mailjet, no necesariamente entrega final.':'Mailjet todavía no está conectado. Los avisos se registran pero no se despachan.';
 openDialog('Correo y notificaciones','<p><strong>'+esc(info)+'</strong></p><p class="small">Los avisos se procesan cada minuto; la agenda y el resumen de caja/inventario se generan diariamente a las 9:00 (Argentina) cuando hay novedades.</p><div class="btnRow"><button class="border" id="mailRefresh">Actualizar</button><button class="primary" id="mailTest" '+(configured===true?'':'disabled')+'>Probar seis remitentes</button></div><div id="mailMsg" class="small" role="status" hidden></div><h3>Remitentes</h3><p class="small">'+all.map(x=>esc(x+'@benasar.com.ar')).join(' · ')+'</p><h3>Últimos avisos</h3>'+((logs||[]).length?logs.map(x=>'<div class="ticket"><strong>'+esc(x.asunto)+'</strong><p>'+esc(x.remitente+'@benasar.com.ar → '+x.destinatario)+'</p><span>'+esc(state[x.estado]||x.estado)+' · '+esc(date(x.creado,true))+'</span>'+(x.resultado?'<small class="small">'+esc(x.resultado)+'</small>':'')+'</div>').join(''):'<p>No hay notificaciones registradas.</p>'));
 $('#mailRefresh').onclick=correoJAB;
 $('#mailTest').onclick=async()=>{if(!confirm('¿Encolar seis pruebas internas para tu propia bandeja Gmail? Una tanda por día, sin contactar clientes.'))return;const b=$('#mailTest');b.disabled=true;try{await api('rpc/jab_correo_prueba',{method:'POST',body:{}});notice('#mailMsg','Pruebas registradas (sin duplicar las del mismo día). Actualizá en unos minutos.',true);}catch(e){notice('#mailMsg',explain(e));}finally{b.disabled=false;}};
 }catch(e){if(c===cycle&&$('#mailWait'))$('#mailWait').textContent=explain(e);}
}
if($('#mailManage'))$('#mailManage').onclick=correoJAB;
