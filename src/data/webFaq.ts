import { t } from "../lib/i18n.ts";
import { EXTRA_SECTION_PRICE, money } from "./plans";
export const WEB_FAQ = [
  {
    q: "¿Qué necesito para comenzar?",
    a: "Cuéntanos sobre tu negocio y elige un plan. Tú entregas los textos, las imágenes y el logotipo. Revisamos los materiales y acordamos el alcance antes de iniciar.",
  },
  {
    q: "¿Qué son una página y una sección?",
    a: "Una página tiene su propia dirección dentro de tu web. Una sección es un bloque dentro de esa página, como servicios, presentación o contacto. Los límites de secciones se cuentan en total, no por página.",
  },
  {
    q: "¿El precio incluye dominio y hosting?",
    a: "No. Los planes tienen un pago único por el desarrollo. El dominio (el nombre de tu web), el hosting (donde se publica) y el mantenimiento se cotizan por separado. Si ya los tienes, revisamos si se pueden utilizar.",
  },
  {
    q: "¿Puedo agregar más secciones?",
    a: `Puedes solicitar secciones adicionales por ${money(EXTRA_SECTION_PRICE)} cada una. Como exceden los límites publicados del plan, revisamos su viabilidad y confirmamos el alcance antes de aceptarlas. El cálculo es provisional y no añade páginas independientes.`,
  },
  {
    q: "¿Cuánto demora crear mi página web?",
    a: "Confirmamos un plazo después de revisar el contenido, la personalización y el alcance. Antes de contratar tendrás una propuesta con las condiciones acordadas.",
  },
  {
    q: "¿Puedo vender productos o editar la web desde un panel?",
    a: "Estos planes no incluyen ecommerce, pagos online, panel administrable, integraciones personalizadas ni funcionalidades complejas. Están enfocados en presentar tu negocio y recibir consultas.",
  },
  {
    q: "¿Qué es una ronda de revisión?",
    a: "Es una entrega de tus comentarios agrupados para ajustar el diseño acordado. La cantidad depende del plan. Las nuevas funcionalidades o cambios de alcance se revisan por separado.",
  },
];

/** Keep Spanish SSR schema and pricing data intact; render localized copy on demand. */
export function getLocalizedWebFaq() {
  const en = [
    ["What do I need to get started?", "Tell us about your business and choose a plan. You supply the texts, images and logo. We review the materials and agree on the scope before we start."],
    ["What is a page and what is a section?", "A page has its own address on your website. A section is a block within that page, such as services, introduction or contact. Section limits are counted across the entire website, not per page."],
    ["Does the price include domain and hosting?", "No. Plans have a one-time development payment. The domain (your website name), hosting (where it is published) and maintenance are quoted separately. If you already have them, we check whether they can be used."],
    ["Can I add more sections?", `You can request additional sections at ${money(EXTRA_SECTION_PRICE)} each. Because they exceed the published plan limits, we review feasibility and confirm scope before accepting. The estimate is provisional and does not add separate pages.`],
    ["How long does it take to build a website?", "We confirm a schedule after reviewing the content, customization and scope. Before commissioning the project, you will receive a proposal with the agreed terms."],
    ["Can I sell products or edit the site from an admin panel?", "These plans do not include e-commerce, online payments, an admin panel, custom integrations or complex functionality. They focus on presenting your business and receiving enquiries."],
    ["What is a revision round?", "It is a consolidated delivery of your feedback so we can adjust the agreed design. The number of rounds depends on the plan. New features or changes in scope are reviewed separately."],
  ];
  const de = [
    ["Was brauche ich für den Start?", "Erzählen Sie uns von Ihrem Unternehmen und wählen Sie ein Paket. Sie stellen Texte, Bilder und Logo bereit. Wir prüfen die Materialien und vereinbaren den Umfang vor dem Start."],
    ["Was ist eine Seite und was ist ein Abschnitt?", "Eine Seite hat eine eigene Adresse auf Ihrer Website. Ein Abschnitt ist ein Bereich innerhalb dieser Seite, etwa Leistungen, Vorstellung oder Kontakt. Die Abschnittsgrenzen gelten für die gesamte Website, nicht pro Seite."],
    ["Sind Domain und Hosting im Preis enthalten?", "Nein. Die Pakete beinhalten eine einmalige Zahlung für die Entwicklung. Domain (Name Ihrer Website), Hosting (Ort der Veröffentlichung) und Wartung werden separat angeboten. Falls Sie sie bereits haben, prüfen wir, ob sie genutzt werden können."],
    ["Kann ich weitere Abschnitte hinzufügen?", `Sie können zusätzliche Abschnitte für jeweils ${money(EXTRA_SECTION_PRICE)} anfragen. Da sie die veröffentlichten Paketgrenzen überschreiten, prüfen wir die Machbarkeit und bestätigen den Umfang vor der Annahme. Die Schätzung ist vorläufig und fügt keine separaten Seiten hinzu.`],
    ["Wie lange dauert die Erstellung meiner Website?", "Wir bestätigen den Zeitplan nach Prüfung der Inhalte, Anpassungen und des Umfangs. Vor der Beauftragung erhalten Sie ein Angebot mit den vereinbarten Bedingungen."],
    ["Kann ich Produkte verkaufen oder die Website über einen Adminbereich bearbeiten?", "Diese Pakete beinhalten keinen E-Commerce, keine Online-Zahlungen, kein Verwaltungspanel, keine individuellen Integrationen und keine komplexen Funktionen. Sie konzentrieren sich darauf, Ihr Unternehmen vorzustellen und Anfragen zu erhalten."],
    ["Was ist eine Überarbeitungsrunde?", "Sie übermitteln Ihre Rückmeldungen gebündelt, damit wir das vereinbarte Design anpassen können. Die Anzahl richtet sich nach dem Paket. Neue Funktionen oder Änderungen des Umfangs werden separat geprüft."],
  ];
  return WEB_FAQ.map((item, i) => ({q:t(item.q, en[i][0], de[i][0]),a:t(item.a, en[i][1], de[i][1])}));
}
