/* Lectura de datos: funciones sin acceso a servidores externos */
const DEFINICION = [
  ['resumen','📊','Resumen'],['navegador','🌐','Navegador'],['sistema','💻','Sistema'],
  ['pantalla','🖥️','Pantalla'],['red','📡','Red e Internet'],['ubicacion','📍','Ubicación'],
  ['bateria','🔋','Batería y energía'],['graficos','🎮','Gráficos y multimedia'],
  ['seguridad','🔐','Seguridad y privacidad'],['fecha','🕒','Fecha e idioma'],
  ['almacenamiento','💾','Almacenamiento'],['pruebas','🧪','Diagnósticos'],['url','🔗','URL actual']
];
const noDisponible = v => v === undefined || v === null || v === '' ? 'No disponible' : String(v);
const siNo = v => typeof v === 'boolean' ? (v ? 'Sí' : 'No') : 'No disponible';
const soporta = v => siNo(Boolean(v));
const lista = a => Array.isArray(a) ? a.join(', ') : noDisponible(a);
const memoriaMB = v => Number.isFinite(v) ? (v/1048576).toLocaleString('es-ES',{maximumFractionDigits:1})+' MB' : 'No disponible';
function probarAlmacenamiento(tipo) {
  try { const s=window[tipo], clave='__prueba_info__';s.setItem(clave,'1');const bien=s.getItem(clave)==='1';s.removeItem(clave);return siNo(bien); }
  catch { return 'No disponible / bloqueado'; }
}
function obtenerGL(tipo) { try { return document.createElement('canvas').getContext(tipo); } catch { return null; } }
function reproduce(el,tipo) { return el.canPlayType(tipo) || 'No compatible'; }
function detectarNavegador(ua) {
  if(ua.includes('Edg/'))return 'Microsoft Edge (estimación)';
  if(ua.includes('OPR/'))return 'Opera (estimación)';
  if(ua.includes('Firefox/'))return 'Firefox (estimación)';
  if(ua.includes('Chrome/'))return 'Chrome / Chromium (estimación)';
  if(ua.includes('Safari/'))return 'Safari (estimación)';
  return 'Desconocido';
}
function obtenerDatos() {
  const n=navigator, c=n.connection || n.mozConnection || n.webkitConnection;
  const now=new Date(), idioma=n.language || 'es', zona=Intl.DateTimeFormat().resolvedOptions().timeZone;
  const gl=obtenerGL('webgl2')||obtenerGL('webgl');
  const audio=document.createElement('audio'),video=document.createElement('video');
  const navegador=detectarNavegador(n.userAgent||'');
  const plataforma=n.userAgentData?.platform || n.platform;
  const br=(campo,valor)=>[campo,noDisponible(valor)];
  return {
    resumen:{'Información general':[
      br('Navegador estimado',navegador),br('Plataforma declarada',plataforma),br('Idioma',idioma),
      br('Resolución',`${screen.width} × ${screen.height} px CSS`),br('Ventana',`${innerWidth} × ${innerHeight} px CSS`),
      br('En línea (declarado)',siNo(n.onLine)),br('Zona horaria',zona),br('Fecha local',now.toLocaleString('es-ES'))]},
    navegador:{'Identificación y configuración':[
      br('Navegador estimado',navegador),br('appCodeName (heredado)',n.appCodeName),
      br('appName (heredado)',n.appName),br('appVersion (heredado)',n.appVersion),
      br('cookieEnabled',siNo(n.cookieEnabled)),br('platform',n.platform),br('userAgent',n.userAgent),
      br('javaEnabled() (heredado)',typeof n.javaEnabled==='function'?siNo(n.javaEnabled()):'No disponible'),
      br('language',n.language),br('languages',lista(n.languages)),br('Puntos táctiles',n.maxTouchPoints),
      br('Visor PDF',siNo(n.pdfViewerEnabled))],
      'Compatibilidad web':[
        br('JavaScript','Habilitado'),br('Client Hints',soporta(n.userAgentData)),br('WebAssembly',soporta(window.WebAssembly)),
        br('Service Worker',soporta(n.serviceWorker)),br('Compartir (Web Share)',soporta(n.share)),
        br('API de portapapeles',soporta(n.clipboard)),br('Pantalla completa',soporta(document.documentElement.requestFullscreen))]},
    sistema:{'Hardware expuesto al navegador':[
      br('Plataforma declarada',plataforma),br('Procesadores lógicos disponibles',n.hardwareConcurrency),
      br('RAM aproximada',n.deviceMemory===undefined?'No disponible':`${n.deviceMemory} GB (aproximación)`),
      br('Pantalla táctil',siNo((n.maxTouchPoints||0)>0)),
      br('CPU exacta','No accesible'),br('RAM exacta','No accesible'),br('Placa base','No accesible')],
      'Tecnologías disponibles':[
      br('WebAssembly',soporta(window.WebAssembly)),br('WebGPU',soporta(n.gpu)),
      br('WebGL',soporta(obtenerGL('webgl'))),br('WebGL 2',soporta(obtenerGL('webgl2'))),
      br('Web USB',soporta(n.usb)),br('Web Bluetooth',soporta(n.bluetooth)),br('Web Serial',soporta(n.serial))]},
    pantalla:{'Resolución y colores':[
      br('height',screen.height),br('availHeight',screen.availHeight),br('width',screen.width),
      br('availWidth',screen.availWidth),br('Profundidad de color',screen.colorDepth+' bits'),
      br('Profundidad de píxel',screen.pixelDepth+' bits'),br('Orientación',screen.orientation?.type),
      br('Ángulo',screen.orientation?.angle),br('devicePixelRatio',devicePixelRatio)],
      'Ventana':[
      br('innerWidth',innerWidth),br('innerHeight',innerHeight),br('outerWidth',outerWidth),
      br('outerHeight',outerHeight),br('scrollX',scrollX),br('scrollY',scrollY),
      br('Pantalla completa',siNo(Boolean(document.fullscreenElement)))]},
    red:{'Conexión declarada':[
      br('navigator.onLine',siNo(n.onLine)),br('Tipo de red',c?.type),br('Tipo efectivo',c?.effectiveType),
      br('Descarga estimada',c?.downlink===undefined?'No disponible':c.downlink+' Mbps'),
      br('RTT estimado',c?.rtt===undefined?'No disponible':c.rtt+' ms'),
      br('Ahorro de datos',c?.saveData===undefined?'No disponible':siNo(c.saveData)),br('Protocolo',location.protocol)]},
    ubicacion:{'Región e idioma':[
      br('Zona horaria',zona),br('UTC',(-now.getTimezoneOffset()/60)+' horas'),
      br('Idioma',idioma),br('Idiomas',lista(n.languages)),br('Ciudad y país','No se consultan automáticamente')]},
    bateria:{'Batería':[['Estado','Consultando...']],
      'Preferencias de visualización':[
      br('Tema oscuro preferido',siNo(matchMedia('(prefers-color-scheme: dark)').matches)),
      br('Movimiento reducido',siNo(matchMedia('(prefers-reduced-motion: reduce)').matches)),
      br('Contraste alto',siNo(matchMedia('(prefers-contrast: more)').matches)),
      br('Gama P3',siNo(matchMedia('(color-gamut: p3)').matches)),
      br('HDR',siNo(matchMedia('(dynamic-range: high)').matches))]},
    graficos:{'Gráficos y API':[
      br('WebGL',soporta(obtenerGL('webgl'))),br('WebGL 2',soporta(obtenerGL('webgl2'))),
      br('WebGPU',soporta(n.gpu)),br('Fabricante WebGL',gl?gl.getParameter(gl.VENDOR):'No disponible'),
      br('Renderizador WebGL',gl?gl.getParameter(gl.RENDERER):'No disponible'),
      br('Canvas 2D',soporta(document.createElement('canvas').getContext('2d')))],
      'Audio, vídeo y controles':[
      br('MP3',reproduce(audio,'audio/mpeg')),br('Ogg Vorbis',reproduce(audio,'audio/ogg; codecs="vorbis"')),
      br('WAV',reproduce(audio,'audio/wav; codecs="1"')),
      br('MP4 H.264',reproduce(video,'video/mp4; codecs="avc1.42E01E"')),
      br('WebM',reproduce(video,'video/webm; codecs="vp8"')),
      br('MediaDevices',soporta(n.mediaDevices)),br('Gamepad API',soporta(n.getGamepads))]},
    seguridad:{'Seguridad actual':[
      br('HTTPS',siNo(location.protocol==='https:')),br('Contexto seguro',siNo(window.isSecureContext)),
      br('Cookies habilitadas',siNo(n.cookieEnabled)),br('Notificaciones',window.Notification?Notification.permission:'No disponible'),
      br('API de permisos',soporta(n.permissions?.query)),br('Geolocalización disponible',soporta(n.geolocation))],
      'Privacidad':[
      br('Do Not Track',n.doNotTrack),br('Global Privacy Control',n.globalPrivacyControl===undefined?'No disponible':siNo(n.globalPrivacyControl)),
      br('Portapapeles',soporta(n.clipboard)),br('Cámara/micrófono API',soporta(n.mediaDevices?.getUserMedia))]},
    fecha:{'Fecha y hora':[
      br('Fecha',now.toLocaleDateString('es-ES')),br('Hora',now.toLocaleTimeString('es-ES')),
      br('Fecha ISO',now.toISOString()),br('UTC',now.toUTCString()),br('Timestamp',now.getTime()),br('Zona horaria',zona)],
      'Formato regional':[
      br('language',idioma),br('languages',lista(n.languages)),
      br('Calendario',Intl.DateTimeFormat().resolvedOptions().calendar),
      br('Sistema numérico',Intl.DateTimeFormat().resolvedOptions().numberingSystem),
      br('Número formateado',new Intl.NumberFormat(idioma).format(1234567.89))]},
    almacenamiento:{'Almacenamiento web':[
      br('LocalStorage',probarAlmacenamiento('localStorage')),
      br('SessionStorage',probarAlmacenamiento('sessionStorage')),
      br('IndexedDB',soporta(window.indexedDB)),br('CacheStorage',soporta(window.caches)),
      br('Storage Manager',soporta(n.storage))],
      'Uso estimado por este sitio':[['Estado','Consultando...']]},
    pruebas:{},
    url:{'Dirección actual':[
      br('hash',location.hash||'(vacío)'),br('host',location.host||'(vacío)'),
      br('hostname',location.hostname||'(vacío)'),br('href',location.href),
      br('pathname',location.pathname),br('port',location.port||'(predeterminado)'),
      br('protocol',location.protocol),br('search',location.search||'(vacío)'),
      br('origin',location.origin)]}
  };
}
async function completarDatos(datos) {
  if(navigator.getBattery) {
    try { const b=await navigator.getBattery();datos.bateria['Batería']=[
      ['Nivel',Math.round(b.level*100)+' %'],['Cargando',siNo(b.charging)],
      ['Tiempo hasta carga',Number.isFinite(b.chargingTime)?b.chargingTime+' s':'No estimable'],
      ['Tiempo restante',Number.isFinite(b.dischargingTime)?b.dischargingTime+' s':'No estimable']]; }
    catch {datos.bateria['Batería']=[['Estado','No disponible']];}
  } else datos.bateria['Batería']=[['Estado','API no compatible']];
  if(navigator.storage?.estimate) {
    try {const r=await navigator.storage.estimate();datos.almacenamiento['Uso estimado por este sitio']=[
      ['Utilizado',memoriaMB(r.usage)],['Cuota aproximada',memoriaMB(r.quota)],
      ['Persistencia',navigator.storage.persisted?siNo(await navigator.storage.persisted()):'No disponible']];}
    catch { datos.almacenamiento['Uso estimado por este sitio']=[['Estado','No disponible']]; }
  } else datos.almacenamiento['Uso estimado por este sitio']=[['Estado','API no compatible']];
  if(navigator.permissions?.query) {
    const permisos=[];
    for(const nombre of ['geolocation','camera','microphone','notifications']) {
      let estado='No consultable';
      try{estado=(await navigator.permissions.query({name:nombre})).state}catch{}
      permisos.push([`Permiso: ${nombre}`,estado]);
    }
    datos.seguridad['Permisos']=permisos;
  }
}
