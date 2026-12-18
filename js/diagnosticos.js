/* Pruebas voluntarias e interactivas */
let camaraActiva=null,microfonoActivo=null,contextoMicrofono=null,animacionMicrofono=null;
const elemento=(tag,clase,texto)=>{const e=document.createElement(tag);if(clase)e.className=clase;if(texto!==undefined)e.textContent=texto;return e;};
function boton(parent,texto,alPulsar){const b=elemento('button','',texto);b.type='button';b.addEventListener('click',alPulsar);parent.append(b);return b;}
function componerPrueba(padre,titulo,descripcion){const tarjeta=elemento('article','tarjeta herramienta');tarjeta.append(elemento('h3','',titulo),elemento('p','nota',descripcion));padre.append(tarjeta);return tarjeta;}
function resultado(padre){let d=elemento('div','resultado');d.setAttribute('aria-live','polite');padre.append(d);return d;}
function detenerCamara(){if(camaraActiva)camaraActiva.getTracks().forEach(t=>t.stop());camaraActiva=null;}
async function detenerMicrofono(){if(animacionMicrofono)cancelAnimationFrame(animacionMicrofono);animacionMicrofono=null;if(microfonoActivo)microfonoActivo.getTracks().forEach(t=>t.stop());microfonoActivo=null;if(contextoMicrofono){await contextoMicrofono.close().catch(()=>{});contextoMicrofono=null;}}
function montarPruebas(padre,guardarResultado){
  const red=componerPrueba(padre,'📡 Respuesta HTTP','Solicita esta página para medir el tiempo total aproximado. No mide velocidad real de Internet.');
  const rRed=resultado(red);
  boton(red,'Medir respuesta HTTP',async()=>{
    if(location.protocol==='file:'){rRed.textContent='Se necesita abrir la página desde un servidor local o HTTPS.';return;}
    const inicio=performance.now();rRed.textContent='Midiendo...';
    try{const u=new URL(location.href);u.searchParams.set('prueba',Date.now());const resp=await fetch(u,{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!resp.ok)throw Error('HTTP '+resp.status);
      const ms=Math.round(performance.now()-inicio);rRed.textContent='Respuesta HTTP aproximada: '+ms+' ms';guardarResultado('Respuesta HTTP',ms+' ms');}
    catch(e){rRed.textContent='No se ha podido medir: '+e.message;}
  });
  const entrada=componerPrueba(padre,'⌨️ Teclado, ratón y pantalla táctil','Muestra una tecla o un clic/toque mientras esté activada. No guarda el historial.');
  const rEntrada=resultado(entrada);let escuchando=false;
  const bEntrada=boton(entrada,'Activar prueba',()=>{escuchando=!escuchando;bEntrada.textContent=escuchando?'Detener prueba':'Activar prueba';rEntrada.textContent=escuchando?'Pulsa una tecla o toca la pantalla...':'Prueba detenida';});
  addEventListener('keydown',e=>{if(escuchando&&!(e.target instanceof HTMLInputElement))rEntrada.textContent=`Tecla: ${e.key} | Código: ${e.code}`;});
  addEventListener('pointerdown',e=>{if(escuchando)rEntrada.textContent=`Puntero: ${e.pointerType} · Botón: ${e.button} · X: ${Math.round(e.clientX)} · Y: ${Math.round(e.clientY)}`;});
  const pantalla=componerPrueba(padre,'🖥️ Pantalla y colores','Selecciona un color. Doble clic sobre el rectángulo para pantalla completa; Esc para salir.');
  const p=elemento('div','pantalla-prueba');p.title='Doble clic para pantalla completa';pantalla.append(p);const muestras=elemento('div','muestras');
  for(const [nombre,color] of [['Blanco','#fff'],['Negro','#000'],['Rojo','#f00'],['Verde','#0f0'],['Azul','#00f'],['Gris','#888']]){
    const b=elemento('button');b.type='button';b.style.backgroundColor=color;b.title=nombre;b.setAttribute('aria-label',nombre);b.addEventListener('click',()=>p.style.backgroundColor=color);muestras.append(b);
  }pantalla.append(muestras);p.addEventListener('dblclick',async()=>{try{if(!document.fullscreenElement)await p.requestFullscreen();else await document.exitFullscreen();}catch{rPantalla.textContent='Pantalla completa no disponible';}});const rPantalla=resultado(pantalla);
  const cam=componerPrueba(padre,'📷 Cámara','Solicita permiso para mostrar vídeo en la propia página. No se graba ni se envía.');const rCam=resultado(cam);const video=elemento('video');video.autoplay=true;video.playsInline=true;video.muted=true;cam.append(video);
  boton(cam,'Iniciar cámara',async()=>{if(!navigator.mediaDevices?.getUserMedia){rCam.textContent='Requiere navegador compatible y contexto seguro (HTTPS).';return;}
    try{detenerCamara();camaraActiva=await navigator.mediaDevices.getUserMedia({video:true,audio:false});video.srcObject=camaraActiva;rCam.textContent='Cámara activa';}catch(e){rCam.textContent=e.message;}});
  boton(cam,'Detener cámara',()=>{detenerCamara();video.srcObject=null;rCam.textContent='Cámara detenida';});
  const mic=componerPrueba(padre,'🎙️ Micrófono','Solicita permiso y enseña un nivel aproximado de entrada de audio. No graba ni envía audio.');const rMic=resultado(mic);const medidor=elemento('div','medidor'),barra=elemento('span');medidor.append(barra);mic.append(medidor);
  boton(mic,'Iniciar micrófono',async()=>{if(!navigator.mediaDevices?.getUserMedia){rMic.textContent='Requiere HTTPS y un navegador compatible.';return;}
    try{await detenerMicrofono();microfonoActivo=await navigator.mediaDevices.getUserMedia({audio:true});contextoMicrofono=new (window.AudioContext||window.webkitAudioContext)();
      const nodo=contextoMicrofono.createMediaStreamSource(microfonoActivo),an=contextoMicrofono.createAnalyser();an.fftSize=512;nodo.connect(an);const arr=new Uint8Array(an.fftSize);
      const tick=()=>{an.getByteTimeDomainData(arr);let total=0;for(let i=0;i<arr.length;i++)total+=((arr[i]-128)/128)**2;
        const nivel=Math.min(100,Math.round(Math.sqrt(total/arr.length)*350));barra.style.width=nivel+'%';rMic.textContent='Nivel estimado: '+nivel+' %';animacionMicrofono=requestAnimationFrame(tick);};tick();
    }catch(e){rMic.textContent=e.message;}});
  boton(mic,'Detener micrófono',async()=>{await detenerMicrofono();barra.style.width='0';rMic.textContent='Micrófono detenido';});
  const altavoz=componerPrueba(padre,'🔊 Altavoces','Reproduce un tono corto y moderado de 440 Hz.');const rAltavoz=resultado(altavoz);
  boton(altavoz,'Reproducir tono',async()=>{try{const ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();const os=ctx.createOscillator(),g=ctx.createGain();os.frequency.value=440;g.gain.value=.07;os.connect(g);g.connect(ctx.destination);os.start();os.stop(ctx.currentTime+.35);os.onended=()=>ctx.close();rAltavoz.textContent='Sonido reproducido';}catch(e){rAltavoz.textContent='No se pudo reproducir: '+e.message;}});
  const rend=componerPrueba(padre,'⚡ Rendimiento y FPS','Cifras orientativas del navegador, no equivalen a un benchmark de hardware.');const rRend=resultado(rend);
  boton(rend,'Prueba JavaScript',()=>{const t=performance.now();let s=0;for(let i=0;i<300000;i++)s+=Math.sqrt(i);const ms=(performance.now()-t).toFixed(1);rRend.textContent='Cálculo JavaScript: '+ms+' ms';guardarResultado('Cálculo JavaScript',ms+' ms');void s;});
  boton(rend,'Medir FPS (~2 s)',()=>{rRend.textContent='Midiendo...';let comienzo=0,frames=0;function tick(t){if(!comienzo)comienzo=t;frames++;if(t-comienzo<2000)requestAnimationFrame(tick);else{const fps=Math.round(frames*1000/(t-comienzo));rRend.textContent='FPS aproximados: '+fps;guardarResultado('FPS aproximados',fps);}}requestAnimationFrame(tick);});
  const ip=componerPrueba(padre,'🌍 IP pública','Solo al pulsar se contacta con el servicio externo api64.ipify.org. Puede estar limitado por bloqueo de red.');const rIp=resultado(ip);
  boton(ip,'Consultar IP pública',async()=>{rIp.textContent='Consultando...';try{const r=await fetch('https://api64.ipify.org?format=json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const v=await r.json();rIp.textContent='IP pública: '+v.ip;guardarResultado('IP pública',v.ip);}catch(e){rIp.textContent='No disponible: '+e.message;}});
  const geo=componerPrueba(padre,'📍 Geolocalización','Requiere permiso. Si abres el mapa, compartirás las coordenadas con OpenStreetMap.');const rGeo=resultado(geo);
  boton(geo,'Solicitar ubicación',()=>{if(!navigator.geolocation){rGeo.textContent='API de geolocalización no disponible';return;}rGeo.textContent='Solicitando permiso...';
    navigator.geolocation.getCurrentPosition(pos=>{const {latitude:lat,longitude:lon,accuracy}=pos.coords;
      rGeo.replaceChildren(elemento('div','',`Latitud: ${lat.toFixed(6)} · Longitud: ${lon.toFixed(6)} · Precisión estimada: ${Math.round(accuracy)} m`));
      const a=elemento('a','','Ver en OpenStreetMap ↗');a.href=`https://www.openstreetmap.org/?mlat=${encodeURIComponent(lat)}&mlon=${encodeURIComponent(lon)}#map=14/${encodeURIComponent(lat)}/${encodeURIComponent(lon)}`;
      a.target='_blank';a.rel='noopener noreferrer';rGeo.append(a);guardarResultado('Ubicación',`${lat.toFixed(6)}, ${lon.toFixed(6)} (±${Math.round(accuracy)} m)`);
    },e=>rGeo.textContent=e.message,{timeout:12000,maximumAge:0});});
  addEventListener('pagehide',()=>{detenerCamara();detenerMicrofono();});
}
