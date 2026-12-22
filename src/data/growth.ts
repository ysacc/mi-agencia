export const projectCases = [
  {name: "Hogar en Calma", kind: "hogar", category: "SERVICIOS A DOMICILIO · PROYECTO PROPIO", description: "Servicios por tipo de limpieza, recorrido por zonas y consulta con distrito y fecha preferida. La visita se confirma después por WhatsApp.", detail: "/casos/hogar-en-calma", url: "https://hogarencalma.vercel.app/", domain: "hogarencalma.vercel.app", label: "Limpieza a domicilio", headline: "Tu casa en calma.", tags: ["Servicios", "Zonas", "Consulta de visita"]},
  {name: "Rusbe Nails", kind: "rusbe", category: "BELLEZA · SITIO PUBLICADO", description: "Catálogo de técnicas y tarifas base, galería, ubicaciones y acceso al canal de consultas por WhatsApp.", detail: "/casos/rusbe-nails", url: "https://rusbe-nails.vercel.app/", domain: "rusbe-nails.vercel.app", label: "Nail art studio", headline: "Uñas que hablan de ti.", tags: ["Servicios", "Galería", "Consultar cita"]},
  {name: "NexoDistrito", kind: "nexo", category: "PORTAL DIGITAL · PROYECTO PROPIO", description: "Portada que reúne juegos, anime, manga, noticias y guías con navegación entre las áreas publicadas del ecosistema.", detail: "/casos/nexodistrito", url: "https://nexodistrito.lat/", domain: "nexodistrito.lat", label: "Hub de contenidos", headline: "Explora NexoDistrito.", tags: ["Juegos", "Noticias", "WikiGames"]},
] as const;

export const quickOffers = [
  {name: "Figma → React / Next.js", service: "Implementación Figma / React", description: "Para agencias y diseñadores con un archivo listo. Implementamos una página, un componente o un bloque de correcciones con revisión por entregable.", brief: "Comparte el enlace de Figma y las vistas que necesitas implementar.", detail: "/desarrollo-figma-react"},
  {name: "Landing de captación", service: "Página web o landing", description: "Para empresas que necesitan presentar su oferta, explicar sus servicios y recibir consultas desde su web.", brief: "Comparte tu negocio, la oferta y el canal de contacto.", detail: "/web-para-negocios"},
  {name: "Sistemas y automatización", service: "Sistema a medida / automatización", description: "Para negocios que necesitan ordenar pedidos, reservas o tareas repetitivas. Revisamos el proceso y definimos un primer módulo útil.", brief: "Comparte qué tarea haces hoy, las herramientas que utilizas y qué deseas mejorar.", detail: "/sistemas-a-medida"},
] as const;

export const sectorLinks = [
  ["Restaurantes y cafeterías", "Carta digital móvil, QR y consultas.", "/carta-digital-restaurantes"],
  ["Pastelerías", "Catálogos, pedidos especiales y condiciones.", "/web-para-pastelerias"],
  ["Salones y estudios de belleza", "Tratamientos, tarifa base y consultas de cita.", "/web-para-salones-de-belleza"],
  ["Servicios a domicilio y reservas", "Zonas reales, servicios y coordinación.", "/web-para-servicios-y-reservas"],
  ["Inmobiliarias", "Fichas de propiedades y consultas con contexto.", "/web-para-inmobiliarias"],
] as const;
