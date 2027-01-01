export type Locale = 'es' | 'en' | 'de';
const browserPath = (globalThis as {window?: {location: {pathname:string}}}).window?.location.pathname || '/';
export let lang: Locale = browserPath.match(/^\/(en|de)(?:\/|$)/)?.[1] as Locale || 'es';
// The static build prerenders routes sequentially, never concurrently in a request server.
export function setLocaleForRender(locale: Locale) { lang = locale; }
export function t(es: string, en: string, de: string): string { return lang === 'en' ? en : lang === 'de' ? de : es; }
const routes: Record<string, readonly [string, string]> = {
  '/web-para-negocios': ['business-websites', 'unternehmenswebseiten'],
  '/tienda-online': ['online-stores', 'online-shops'],
  '/sistemas-a-medida': ['custom-software', 'individuelle-software'],
  '/desarrollo-figma-react': ['figma-to-react', 'figma-zu-react'],
  '/carta-digital-restaurantes': ['restaurant-qr-menu', 'restaurant-qr-speisekarte'],
  '/web-para-servicios-y-reservas': ['service-booking-websites', 'webseiten-dienstleistungen-termine'],
  '/casos/miel-y-vainilla': ['projects/miel-y-vainilla', 'projekte/miel-y-vainilla'],
  '/casos/academy': ['projects/academy', 'projekte/academy'],
  '/casos/hogar-en-calma': ['projects/limpiago', 'projekte/limpiago'],
  '/casos/rusbe-nails': ['projects/rusbe-nails', 'projekte/rusbe-nails'],
  '/casos/nexodistrito': ['projects/nexodistrito', 'projekte/nexodistrito'],
  '/web-para-pastelerias': ['bakery-websites', 'konditorei-webseiten'],
  '/web-para-salones-de-belleza': ['beauty-salon-websites', 'kosmetikstudio-webseiten'],
  '/web-para-inmobiliarias': ['real-estate-websites', 'immobilien-webseiten'],
};
export function localePath(path: string, locale: Locale = lang): string {
  if (locale === 'es' || !path.startsWith('/') || path.startsWith('//')) return path;
  const [base, fragment] = path.split('#', 2);
  const translated = base === '/' ? '/' + locale : routes[base] ? '/' + locale + '/' + routes[base][locale === 'en' ? 0 : 1] : base;
  return fragment ? translated + '#' + fragment : translated;
}
export function demoPath(variant: string): string { return '/demos/' + variant + (lang === 'es' ? '' : '-' + lang) + '.html'; }
