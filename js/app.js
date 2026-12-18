/* Interfaz, navegación y exportación */
const porId=id=>document.getElementById(id);
let datosActuales={},seccionActual='resumen',resultadosPruebas={},versionPeticion=0;
function avisar(texto){const a=porId('aviso');a.textContent=texto;clearTimeout(avisar.temporizador);avisar.temporizador=setTimeout(()=>a.textContent='',4000);}
function cargarNavegacion(){const nav=porId('navegacion');for(const [id,icono,nombre] of DEFINICION){const b=elemento('button','',icono+' '+nombre);b.type='button';b.dataset.seccion=id;b.addEventListener('click',()=>seleccionar(id));nav.append(b);}}
function seleccionar(id){seccionActual=id;document.querySelectorAll('.seccion').forEach(s=>s.classList.toggle('activo',s.dataset.seccion===id));
  document.querySelectorAll('#navegacion button').forEach(b=>{b.classList.toggle('activo',b.dataset.seccion===id);b.setAttribute('aria-current',b.dataset.seccion===id?'page':'false');});
  porId('buscar').value='';filtrar();}
function crearTarjeta(titulo,filas){const t=elemento('article','tarjeta');t.append(elemento('h3','',titulo));for(const [clave,valor] of filas){
  const fila=elemento('div','dato');fila.dataset.filtro=(clave+' '+noDisponible(valor)).toLowerCase();fila.append(elemento('span','etiqueta',clave),elemento('span','valor',noDisponible(valor)));t.append(fila);
  }return t;}
function dibujar(){const raiz=porId('contenido');raiz.replaceChildren();for(const [id,icono,nombre] of DEFINICION){
    const sec=elemento('section','seccion');sec.dataset.seccion=id;sec.append(elemento('h2','',icono+' '+nombre));const grid=elemento('div','cuadricula');
    if(id==='pruebas'){montarPruebas(grid,(clave,valor)=>resultadosPruebas[clave]=valor);}else{
      for(const [titulo,filas] of Object.entries(datosActuales[id]||{}))grid.append(crearTarjeta(titulo,filas));
    }sec.append(grid);raiz.append(sec);
  }seleccionar(seccionActual);}
/* Actualiza tarjetas sin volver a crear controles de las pruebas */
function actualizarTarjetas(){for(const [id] of DEFINICION){if(id==='pruebas')continue;const sec=document.querySelector(`.seccion[data-seccion="${id}"] .cuadricula`);if(!sec)continue;
  sec.replaceChildren(...Object.entries(datosActuales[id]||{}).map(([titulo,filas])=>crearTarjeta(titulo,filas)));
  }filtrar();}
async function actualizar(){const version=++versionPeticion;datosActuales=obtenerDatos();actualizarTarjetas();await completarDatos(datosActuales);if(version===versionPeticion)actualizarTarjetas();}
function filtrar(){const q=porId('buscar').value.toLocaleLowerCase().trim();const sec=document.querySelector(`.seccion[data-seccion="${seccionActual}"]`);if(!sec)return;
  sec.querySelectorAll('.tarjeta').forEach(t=>{const titulo=t.querySelector('h3')?.textContent.toLowerCase()||'';const tituloCoincide=titulo.includes(q);
    t.querySelectorAll('.dato').forEach(d=>d.classList.toggle('oculto',Boolean(q)&&!tituloCoincide&&!d.dataset.filtro.includes(q)));
    const hayFilas=t.querySelector('.dato:not(.oculto)');t.classList.toggle('oculto',Boolean(q)&&!tituloCoincide&&!hayFilas&& !t.classList.contains('herramienta'));
    if(t.classList.contains('herramienta'))t.classList.toggle('oculto',Boolean(q)&&!tituloCoincide);
  });}
function informe(){return {generado:new Date().toISOString(),aviso:'La información puede ser aproximada y contener datos privados.',secciones:datosActuales,pruebasEjecutadas:resultadosPruebas};}
function informeTexto(){let texto='INFORMACIÓN Y DIAGNÓSTICO DEL SISTEMA\n'+'Generado: '+new Date().toLocaleString('es-ES')+'\n\n';
  for(const [id,,nombre] of DEFINICION){texto+='=== '+nombre.toUpperCase()+' ===\n';for(const [tarjeta,filas] of Object.entries(datosActuales[id]||{})){
     texto+='['+tarjeta+']\n';for(const [clave,valor] of filas)texto+=clave+': '+noDisponible(valor)+'\n';texto+='\n';}}
  texto+='=== RESULTADOS DE PRUEBAS VOLUNTARIAS ===\n';for(const [clave,valor] of Object.entries(resultadosPruebas))texto+=clave+': '+valor+'\n';return texto;
}
function descargar(nombre,contenido,tipo){const url=URL.createObjectURL(new Blob([contenido],{type:tipo}));const a=elemento('a');a.href=url;a.download=nombre;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function prepararAcciones(){porId('buscar').addEventListener('input',filtrar);porId('actualizar').addEventListener('click',()=>{actualizar();avisar('Información actualizada');});
  porId('tema').addEventListener('click',()=>{const v=document.documentElement.dataset.tema==='oscuro'?'claro':'oscuro';document.documentElement.dataset.tema=v;try{localStorage.setItem('infosistema-tema',v);}catch{}});
  porId('copiar').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(informeTexto());avisar('Informe copiado');}catch{avisar('No se pudo copiar. Utiliza TXT.');}});
  porId('txt').addEventListener('click',()=>descargar('InformeSistema.txt',informeTexto(),'text/plain;charset=utf-8'));
  porId('json').addEventListener('click',()=>descargar('InformeSistema.json',JSON.stringify(informe(),null,2),'application/json;charset=utf-8'));
  porId('imprimir').addEventListener('click',()=>window.print());let temporizador;
  addEventListener('resize',()=>{clearTimeout(temporizador);temporizador=setTimeout(actualizar,300);});
  addEventListener('online',actualizar);addEventListener('offline',actualizar);
  document.addEventListener('fullscreenchange',actualizar);
  setInterval(()=>{if(seccionActual==='fecha')actualizar();},1000);
}
function iniciar(){try{let tema=localStorage.getItem('infosistema-tema');if(!tema)tema=matchMedia('(prefers-color-scheme: dark)').matches?'oscuro':'claro';document.documentElement.dataset.tema=tema;}catch{}
  cargarNavegacion();datosActuales=obtenerDatos();dibujar();prepararAcciones();actualizar();}
iniciar();
