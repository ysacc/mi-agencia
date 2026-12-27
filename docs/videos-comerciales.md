# Módulo de videos comerciales

La web BR es estática: no dispone de login, base de datos ni API de administración.
El módulo usa los permisos existentes de GitHub, sin servidores, servicios de video
ni credenciales nuevos. Los visitantes no pueden alterar el catálogo ni subir archivos.

## Desde el navegador con acceso de escritura al repositorio

En **Actions → Videos comerciales BR → Run workflow**, usa `main`, elige
`publish` (alta/edición) o `unpublish` (retirar), indica un identificador único
y completa título, descripción, idioma y URL directa del video para publicar.
El poster y los subtítulos VTT son opcionales. Marca la confirmación **solo tras
revisar y aprobar el archivo**. La ejecución modifica el catálogo en GitHub y,
si la integración GitHub/Vercel está habilitada, genera el despliegue existente;
comprueba que el despliegue finalizó correctamente antes de anunciarlo.
Este flujo solo se puede ejecutar desde una cuenta GitHub autorizada; no es
un formulario público. Si la configuración de GitHub impide el push del bot,
usa la ruta local y el proceso de PR habitual en vez de ampliar permisos.

No uses enlaces que incluyan tokens, credenciales ni archivos privados. Un
archivo externo debe ser una URL HTTPS directa y permanente que el propietario
autoriza publicar; no es un enlace de YouTube/Drive/Flow, ni un reproductor HTML.
Comprueba acceso en incógnito. No se introdujo un proveedor nuevo ni se compraron cuotas.

## Gestionar borradores locales y MP4 propios

Con Node 22+, en la copia de trabajo, crea un JSON local (fuera de Git o dentro
de `.video-drafts/`) como este, adaptando rutas y textos. No subas ejemplos:

```json
{
  "id": "conoce-br-digital",
  "title": "Conoce BR Digital System",
  "description": "Video institucional de nuestra agencia",
  "language": "es-PE",
  "videoFile": "./comercial-aprobado.mp4",
  "posterFile": "./portada.webp",
  "captionsFile": "./subtitulos.vtt"
}
```

Puedes usar `videoUrl`, `posterUrl` y `captionsUrl` directas en lugar de archivos.
Los archivos locales se guardan privadamente al crear un borrador (MP4/WebM hasta
20 MiB por pieza, poster hasta 1 MiB, VTT hasta 256 KiB). Comandos:

```bash
npm run videos -- draft /ruta/privada/video.json
npm run videos -- list
npm run videos -- publish conoce-br-digital --confirm
npm run videos -- validate
npm run build
npm test
# revisa el diff; commit y push/PR solo del catálogo y archivos aprobados
git add public/videos/
```

La acción `publish` prepara los archivos y catálogo, pero **no publica en
internet hasta el despliegue**. La ruta de GitHub permite publicar un archivo
directo ya alojado; la ruta local permite preparar material de Library/Flow
sin contratar almacenamiento. Al retirar del catálogo, no se elimina una copia
histórica que ya sea pública; no publiques videos con datos sensibles o privados.
Los borradores quedan en `.video-drafts/`, ignorados por Git y Vercel.
No envíes activos de borrador a este repositorio público.

## Experiencia pública

En la home aparece la sección `#videos` entre los proyectos y servicios solo
cuando el catálogo contiene piezas aprobadas. La portada y ficha se cargan sin
descargar el video; se reproduce tras pulsar el botón, con controles nativos,
soporte VTT, diseño adaptable y recuperación mediante enlace directo si falla.
Sin catálogo o ante error, la sección se omite y no bloquea la web.

El catálogo inicialmente está vacío: no se publican clips sin aprobación.
