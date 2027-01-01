# Medición comercial / enero
La web no cuenta una visita, un formulario preparado ni un clic en WhatsApp como un cliente. Solo considerar lead cuando llegue una consulta real al WhatsApp/correo y registrarla con su referencia voluntaria.
- Los enlaces conservan campaña y primera ruta de la sesión; si el visitante llegó de otro dominio se incluye solo el host, nunca URL completa o parámetros ajenos. El texto de la consulta no se envía a analítica.
- Facebook: usar https://brdigitalsystem.online/web-para-negocios?utm_source=facebook&utm_medium=group&utm_campaign=enero&utm_content=emprendedores_lima (ajustar utm_content a cada grupo).
- Si ya hay una propiedad Google Analytics 4, configurar su ID real, con autorización/consentimiento aplicable y una política de privacidad. El proyecto hoy no carga GA4, GTM o píxel; `dataLayer` no es un informe persistente.
- Al conectar el proveedor, medir `page_view`, `click_primary_cta`, `lead_start`, `quote_prepared` y `click_whatsapp` por página, campaña, adquisición e idioma. Ninguno representa envío efectivo. Registrar mensajes recibidos, cotizaciones y ventas manualmente.
- Próxima auditoría: revisar fuente, página de entrada, consultas reales y tasa de conversión por campaña; no medir usuarios retrospectivamente.

## Activación opcional GA4 (no activa por defecto)
Cuando exista una propiedad autorizada, agregar su ID de medición real como variable de compilación `BR_GA4_MEASUREMENT_ID` en Vercel, sin cambiar planes. El script solo se incluye si el ID tiene formato GA4 válido, y no solicita Google hasta que el visitante pulse Aceptar. La opción Rechazar sigue visible en los tres idiomas. Se usa cola separada sin reenviar eventos anteriores al consentimiento.
Antes de activar, publicar la política de privacidad y revisar las opciones de Medición mejorada de la propiedad: deshabilitar mediciones automáticas que puedan incluir URLs completas o formularios, anuncios y Google Signals. Comprobar Tag Assistant en los tres idiomas tras activar. No afirmar datos de producción sin esa verificación.

## Configuración verificada
Propiedad BR Digital System (GA4), flujo web del dominio canónico, con zona horaria de Perú y moneda PEN. La medición mejorada está desactivada. La página /privacy.html explica en ES, EN y DE qué mide la integración y cómo revocar. Cuando no hay consentimiento, no se carga el script remoto. No se debe interpretar un clic en WhatsApp ni un cálculo como conversión confirmada.
