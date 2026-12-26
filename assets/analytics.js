(() => {
  'use strict';
  const id = 'G-CX8RDQW6KH';
  const brands = {jab:'JAB', print:'3D360', tech:'Tecnología 360'};
  const brand = brands[document.body.className];
  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  if (!brand || !canonical || location.protocol !== 'https:') return;

  const preference = 'jab_analytics_consent_v1';
  const disable = 'ga-disable-' + id;
  let allowed = false, started = false;
  window[disable] = true;
  const read = () => { try { return localStorage.getItem(preference); } catch { return null; } };
  const save = value => { try { localStorage.setItem(preference, value); } catch {} };
  const referrer = (() => { try { return document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch { return ''; } })();
  const base = {page_location: canonical, page_title: document.title, page_referrer: referrer, content_group: brand};
  function event(name, extra = {}) {
    if (allowed && started) window.gtag('event', name, {...base, ...extra});
  }
  function enable() {
    allowed = true;
    window[disable] = false;
    if (started) {
      window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      event('page_view');
      return;
    }
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js',new Date());
    window.gtag('config',id,{...base,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
    event('page_view');
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function revoke() {
    allowed = false;
    window[disable] = true;
    if(started) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    document.cookie.split(';').map(x=>x.split('=')[0].trim()).filter(x=>/^_ga(?:_|$)/.test(x)).forEach(name=>{
      document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax';
    });
  }
  const css = document.createElement('style');
  css.textContent = '.jab-analytics{background:#f4f7f6;color:#182426;border:1px solid #cddad7;padding:16px 20px;position:fixed;inset:auto 0 0;z-index:7;max-height:50dvh;overflow:auto;box-shadow:0 -5px 24px #0002;font:14px/1.5 system-ui,sans-serif}.jab-analytics-inner{max-width:1200px;margin:auto;display:flex;align-items:center;gap:16px;justify-content:space-between;flex-wrap:wrap}.jab-analytics-copy{flex:1 1 290px}.jab-analytics strong{display:block;font-size:15px}.jab-analytics-actions{display:flex;gap:8px;flex-wrap:wrap}.jab-analytics button,.jab-analytics-footer button{font:inherit;cursor:pointer;border-radius:8px;padding:9px 14px;min-height:44px;border:1px solid #176862;background:white;color:#174743;font-weight:600}.jab-analytics button:hover,.jab-analytics-footer button:hover{outline:2px solid #00afa5;outline-offset:2px}.jab-analytics button:focus-visible,.jab-analytics-footer button:focus-visible{outline:3px solid #007c73;outline-offset:2px}.jab-analytics-footer{max-width:1200px;margin:auto;padding:10px 20px 24px;font:14px/1.6 system-ui,sans-serif}.jab-analytics-footer summary{cursor:pointer;font-weight:600}.jab-analytics-footer p{max-width:720px;margin:8px 0}.jab-analytics-footer a{text-decoration:underline}.jab-analytics[hidden]{display:none}';
  document.head.append(css);

  const banner = document.createElement('aside');
  banner.className = 'jab-analytics';
  banner.setAttribute('aria-label','Preferencias de analítica');
  banner.innerHTML = '<div class="jab-analytics-inner"><div class="jab-analytics-copy"><strong>Tu privacidad importa</strong>Podés permitir estadísticas opcionales para ayudarnos a mejorar las tres webs. Podés navegar y consultar sin aceptarlas.</div><div class="jab-analytics-actions"><button type="button" data-jab-choice="no">Rechazar</button><button type="button" data-jab-choice="yes">Aceptar estadísticas</button></div></div>';
  document.body.append(banner);
  const section = document.createElement('section');
  section.className='jab-analytics-footer';
  section.setAttribute('aria-label','Privacidad y preferencias');
  section.innerHTML='<details><summary>Privacidad y estadísticas</summary><p>Si nos enviás un pedido o consulta por la web, guardamos los datos que proporcionás y el código de seguimiento en nuestra base de datos (Supabase) para responder y gestionar tu solicitud. Si elegís WhatsApp, se abre el servicio de WhatsApp y vos decidís si enviás el mensaje.</p><p>Con tu permiso usamos Google Analytics 4 y sus cookies para medir vistas, clics hacia WhatsApp y consultas confirmadas. No enviamos los nombres, teléfonos, mensajes ni códigos de seguimiento a Analytics. Podés cambiar tu preferencia en cualquier momento. <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener noreferrer">Cómo usa Google la información</a>.</p><p>Para consultas sobre tus datos, contactá a Juan mediante los canales de contacto de la web.</p></details><button type="button" data-jab-settings>Preferencias de analítica</button>';
  document.querySelector('footer').append(section);
  function apply(choice) {
    banner.hidden = true;
    save(choice);
    if(choice==='yes') { if(!allowed) enable(); }
    else revoke();
  }
  banner.addEventListener('click',e=>{
    const choice=e.target.closest('[data-jab-choice]')?.dataset.jabChoice;
    if(choice==='yes' || choice==='no') apply(choice);
  });
  section.querySelector('[data-jab-settings]').addEventListener('click',()=>{
    banner.hidden=false;
    banner.querySelector('button').focus({preventScroll:true});
  });
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href]');
    if(!link) return;
    if(link.protocol==='tel:'){event('phone_click');return;}
    try { const url=new URL(link.href); if(url.hostname==='wa.me'||url.hostname==='api.whatsapp.com') event('whatsapp_click'); } catch {}
  },true);
  window.addEventListener('jab:lead-complete',()=>event('generate_lead',{lead_source:'web_form'}));
  window.addEventListener('storage',e=>{ if(e.key===preference && e.newValue==='no'){revoke();banner.hidden=true;} });
  const choice=read();
  if(choice==='yes'||choice==='no') apply(choice);
})();