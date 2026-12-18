# 🖥️ Información y Diagnóstico del Sistema (InfoWEB)

Una página web para **consultar información del navegador y del dispositivo**, comprobar compatibilidades y ejecutar pruebas de diagnóstico desde el propio navegador.

Está desarrollada con **HTML, CSS y JavaScript**, sin frameworks ni dependencias de instalación. Se puede alojar como sitio estático en **GitHub Pages**.

> **Importante:** esta herramienta muestra únicamente la información que permiten consultar las API del navegador. No sustituye a una aplicación de diagnóstico del sistema operativo. Algunos resultados son aproximados y dependen del dispositivo, los permisos y el navegador.

## ✨ Características

- Interfaz adaptable a ordenadores, tablets y móviles.
- Menú de navegación por categorías.
- Tema claro y oscuro.
- Buscador de propiedades dentro de la sección seleccionada.
- Actualización manual de la información.
- Copia del informe al portapapeles (si el navegador lo permite).
- Exportación del informe en **TXT** y **JSON**.
- Opción para imprimir la información.
- Pruebas que requieren permisos o servicios externos iniciadas voluntariamente por el usuario.

## 📋 Secciones de información

| Sección | Información mostrada |
| --- | --- |
| 📊 Resumen | Navegador estimado, plataforma, idioma, resolución, ventana, conexión y zona horaria. |
| 🌐 Navegador | User Agent, propiedades clásicas de `navigator`, idiomas, cookies y compatibilidad con API. |
| 💻 Sistema | Plataforma declarada, procesadores lógicos disponibles, RAM aproximada (si existe la API) y capacidades web. |
| 🖥️ Pantalla | Tamaño, área disponible, profundidad de color, orientación, escala de píxeles y dimensiones de ventana. |
| 📡 Red e Internet | Estado de conexión, datos estimados de red (si están disponibles) y consulta opcional de IP pública. |
| 📍 Ubicación | Zona horaria, configuración regional y geolocalización con permiso. |
| 🔋 Batería y energía | Estado de batería cuando la API está disponible y preferencias de visualización del sistema. |
| 🎮 Gráficos y multimedia | Compatibilidad con WebGL/WebGPU, Canvas, formatos de audio y vídeo y dispositivos multimedia. |
| 🔐 Seguridad y privacidad | HTTPS, contexto seguro, cookies, permisos y API relacionadas con privacidad. |
| 🕒 Fecha e idioma | Fecha y hora, UTC, zona horaria, formatos regionales e idiomas. |
| 💾 Almacenamiento | Disponibilidad de `localStorage`, `sessionStorage`, IndexedDB, CacheStorage y cuotas estimadas del sitio. |
| 🧪 Diagnósticos | Herramientas interactivas descritas a continuación. |
| 🔗 URL actual | `hash`, `host`, `hostname`, `href`, `pathname`, `port`, `protocol`, `search` y `origin`. |

### 🧪 Herramientas de diagnóstico

- **Red:** tiempo aproximado de respuesta HTTP al solicitar la propia página. No es una prueba de velocidad de subida o descarga.
- **Teclado y ratón:** muestra la última tecla o acción del puntero mientras la prueba esté activa.
- **Pantalla:** colores sólidos para inspección visual y opción de pantalla completa.
- **Cámara:** vista previa, con permiso del navegador y controles para iniciar y detener.
- **Micrófono:** indicador aproximado del nivel de entrada, con permiso.
- **Altavoces:** reproducción de un tono breve de prueba.
- **JavaScript:** prueba de cálculo sencilla y orientativa.
- **FPS:** estimación de la frecuencia de renderizado mediante `requestAnimationFrame`.
- **IP pública:** consulta voluntaria mediante un servicio externo.
- **Geolocalización:** solicitud de coordenadas con autorización y enlace opcional a OpenStreetMap.

## 🚀 Instalación y uso

1. Descarga o clona este repositorio.
2. Abre **`Informacion.html`** en un navegador moderno.
3. Selecciona una categoría en el menú para consultar los datos.
4. Utiliza los botones de diagnóstico solo cuando quieras realizar cada prueba.
5. Usa **TXT**, **JSON**, **Copiar** o **Imprimir** para guardar los resultados.

Al abrir el archivo directamente (`file://`), algunas pruebas pueden estar restringidas. Para usar las funciones que necesitan un origen seguro, se recomienda alojarlo mediante HTTPS.

## 🌐 Publicación en GitHub Pages

1. Sube `Informacion.html` y `README.md` al repositorio.
2. En GitHub, entra en **Settings → Pages**.
3. Configura la publicación desde la rama que contiene el archivo (por ejemplo, `main`) y la carpeta raíz (`/`).
4. Accede a la URL publicada y abre `/Informacion.html`.

> Si quieres que se abra automáticamente al entrar a la raíz del sitio, puedes renombrar `Informacion.html` a `index.html`.

## Estructura

```text
Informacion.html          # Estructura HTML y referencias a estilos/scripts
css/estilos.css           # Colores, diseño, responsive y tema oscuro
js/datos.js               # Lectura de datos y categorías
js/diagnosticos.js        # Pruebas de red, pantalla, entradas, multimedia, etc.
js/app.js                 # Interfaz, navegación, búsqueda, controles y exportación
README.md                 # Este archivo
```

## 🔒 Privacidad y permisos

- Los datos expuestos por el navegador se muestran localmente en la página.
- La **cámara** y el **micrófono** requieren autorización. La página no incorpora una función para grabar ni subir sus contenidos.
- La **geolocalización** requiere permiso. Al abrir el enlace del mapa, se comparten las coordenadas con el servicio de mapas elegido.
- La consulta de **IP pública** contacta con el servicio externo `api64.ipify.org` únicamente cuando se pulsa su botón.
- La prueba de red hace una solicitud HTTP a la página alojada.
- El tema seleccionado puede guardarse en `localStorage` para recordar la preferencia.
- **Los informes exportados pueden contener información sensible**, como la URL actual, la IP pública o las coordenadas si se han consultado. Revísalos antes de compartirlos.

## ⚠️ Limitaciones

Una web convencional no puede obtener de forma fiable todos los datos internos del sistema. Por ejemplo:

- Modelo exacto de CPU, placa base o discos.
- Cantidad exacta de RAM física instalada.
- Temperaturas de CPU y GPU.
- Estado SMART de discos.
- Números de serie o lista completa de programas instalados.

Además, unas API pueden no estar disponibles en todos los navegadores. Las funciones de cámara, micrófono y ciertas API modernas suelen necesitar **HTTPS** o un contexto seguro. Si una propiedad aparece como «No disponible», no significa necesariamente que el equipo carezca de esa característica.

## 🛠️ Tecnologías

- **HTML5** para la estructura.
- **CSS3** para el diseño responsive y los temas.
- **JavaScript** para obtener propiedades, gestionar acciones y exportar informes.
- API web como `Navigator`, `Screen`, `Location`, `MediaDevices`, `Geolocation`, `StorageManager` y `Performance` cuando están disponibles.

## 📄 Licencia

No se ha especificado ninguna licencia en este proyecto. Añade un archivo `LICENSE` si deseas definir expresamente las condiciones de reutilización y distribución.
