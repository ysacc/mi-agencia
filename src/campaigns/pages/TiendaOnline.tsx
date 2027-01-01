import React from "react";
import { t } from "../../lib/i18n";
import { getCampaign } from "../campaignConfig";
import CampaignLayout from "../components/CampaignLayout";
import CampaignHero from "../components/CampaignHero";
import PainPoints, { type PainItem } from "../components/PainPoints";
import BenefitsGrid, { type BenefitItem } from "../components/BenefitsGrid";
import SolutionExamples, {
  type SolutionExample,
} from "../components/SolutionExamples";
import ProcessSteps, { type ProcessStep } from "../components/ProcessSteps";
import CampaignFAQ, { type FaqItem } from "../components/CampaignFAQ";
import CampaignCTA from "../components/CampaignCTA";
import RelatedServices from "../components/RelatedServices";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import ShopMockup from "../components/visuals/ShopMockup";
import JsonLd from "../../components/JsonLd";
import {
  buildBreadcrumb,
  buildFaqPage,
  buildGraph,
  buildServiceGraph,
} from "../../lib/structuredData";

const TiendaOnline: React.FC = () => {
  const campaign = getCampaign("tienda-online");

  const PAINS: PainItem[] = [
    {
      title: t(
        "«¿Tienes esto en talla M?»",
        "“Do you have this in size M?”",
        "„Haben Sie das in Größe M?“",
      ),
      text: t(
        "Revisas el stock a mano, tardas en responder y la venta se enfría mientras buscas.",
        "You check stock manually; by the time you answer, the sale has gone cold.",
        "Sie prüfen den Bestand von Hand, und bis Sie antworten, ist das Kaufinteresse abgekühlt.",
      ),
    },
    {
      title: t(
        "«Mándame fotos y precios»",
        "“Send me photos and prices”",
        "„Schicken Sie mir Fotos und Preise“",
      ),
      text: t(
        "Reenvías las mismas imágenes varias veces al día, una por una, a cada persona.",
        "You resend the same images several times a day, one at a time, to each person.",
        "Sie senden dieselben Bilder mehrmals täglich einzeln an jede Person.",
      ),
    },
    {
      title: t(
        "«¿Cómo pago? ¿Hacen envío a mi zona?»",
        "“How do I pay? Do you deliver to my area?”",
        "„Wie bezahle ich? Liefern Sie in meine Gegend?“",
      ),
      text: t(
        "Explicas las mismas condiciones en cada conversación, con el riesgo de olvidar un detalle.",
        "You explain the same conditions in every conversation, risking forgetting something.",
        "Sie erklären dieselben Bedingungen in jedem Gespräch und könnten dabei etwas vergessen.",
      ),
    },
    {
      title: t(
        "«Ya te transferí, ¿me confirmas?»",
        "“I've transferred the money. Can you confirm?”",
        "„Ich habe überwiesen. Können Sie das bestätigen?“",
      ),
      text: t(
        "Buscas el comprobante entre decenas de chats abiertos para saber qué pedido es cuál.",
        "You search through dozens of open chats for proof of payment to match it to the right order.",
        "Sie suchen in Dutzenden Chats nach Zahlungsbelegen, um sie der richtigen Bestellung zuzuordnen.",
      ),
    },
    {
      title: t(
        "«¿Qué más tienes?»",
        "“What else do you have?”",
        "„Was haben Sie noch?“",
      ),
      text: t(
        "No hay un catálogo que el cliente pueda mirar solo, a su ritmo, sin depender de que respondas.",
        "There's no catalog customers can browse independently at their own pace without waiting for your answer.",
        "Es gibt keinen Katalog, den Kunden selbstständig in Ruhe ansehen können, ohne auf Ihre Antwort zu warten.",
      ),
    },
  ];

  const BENEFITS: BenefitItem[] = [
    {
      icon: "layers",
      title: t(
        "Catálogo organizado por categorías",
        "Catalog organized by category",
        "Katalog nach Kategorien",
      ),
      text: t(
        "Tus productos agrupados como los busca el cliente, para que encuentre sin preguntar.",
        "Products grouped the way customers search for them, so they can find what they need without asking.",
        "Ihre Produkte werden so gruppiert, wie Kunden danach suchen, damit sie selbst fündig werden.",
      ),
    },
    {
      icon: "tag",
      title: t(
        "Fichas de producto completas",
        "Complete product pages",
        "Vollständige Produktseiten",
      ),
      text: t(
        "Fotos, descripción, variantes como talla o color y disponibilidad, todo en un solo lugar.",
        "Photos, descriptions, variants such as size or color, and availability all in one place.",
        "Fotos, Beschreibungen, Varianten wie Größe oder Farbe und Verfügbarkeit an einem Ort.",
      ),
    },
    {
      icon: "cart",
      title: t("Carrito de compras", "Shopping cart", "Warenkorb"),
      text: t(
        "El cliente arma su pedido con varios productos y cantidades, sin escribir una lista a mano.",
        "Customers assemble orders with multiple products and quantities without writing lists by hand.",
        "Kunden stellen Bestellungen mit mehreren Produkten und Mengen zusammen, ohne Listen von Hand zu schreiben.",
      ),
    },
    {
      icon: "chat",
      title: t(
        "Integración con WhatsApp",
        "WhatsApp integration",
        "WhatsApp-Integration",
      ),
      text: t(
        "El pedido llega a tu WhatsApp ya ordenado: productos, cantidades y datos de contacto.",
        "Orders arrive in your WhatsApp neatly organized: products, quantities and contact details.",
        "Bestellungen erreichen Sie geordnet per WhatsApp: Produkte, Mengen und Kontaktdaten.",
      ),
    },
    {
      icon: "card",
      title: t(
        "Pagos en línea cuando aplique",
        "Online payments where appropriate",
        "Online-Zahlungen, wenn passend",
      ),
      text: t(
        "Si tu operación lo permite, habilitamos pago con tarjeta o billetera digital para cerrar la venta al instante.",
        "If your operation allows, we enable card or digital wallet payments for instant purchases.",
        "Wenn Ihr Betrieb es ermöglicht, richten wir Karten- oder digitale Wallet-Zahlungen für direkte Käufe ein.",
      ),
    },
    {
      icon: "panel",
      title: t(
        "Panel para administrar productos",
        "Product management panel",
        "Produktverwaltung",
      ),
      text: t(
        "Cargas, editas, ocultas o vuelves a publicar productos tú mismo, sin depender de nadie.",
        "Add, edit, hide or republish products yourself without depending on anyone else.",
        "Produkte selbst hinzufügen, bearbeiten, ausblenden oder erneut veröffentlichen.",
      ),
    },
    {
      icon: "mobile",
      title: t("Diseño responsive", "Responsive design", "Responsives Design"),
      text: t(
        "Pensada primero para el celular, que es desde donde te van a comprar la mayoría de las veces.",
        "Designed mobile first, because most purchases will be made from a phone.",
        "Zuerst für mobile Geräte konzipiert, da die meisten Käufe vom Smartphone erfolgen.",
      ),
    },
    {
      icon: "bell",
      title: t(
        "Notificaciones y automatizaciones",
        "Notifications and automation",
        "Benachrichtigungen und Automatisierung",
      ),
      text: t(
        "Avisos de pedido nuevo y mensajes automáticos de confirmación para no perder ninguna venta.",
        "New-order alerts and automatic confirmation messages help you avoid missing sales.",
        "Hinweise auf neue Bestellungen und automatische Bestätigungen helfen, keine Verkäufe zu verpassen.",
      ),
    },
    {
      icon: "growth",
      title: t(
        "Base preparada para crecer",
        "Built to grow",
        "Bereit für Wachstum",
      ),
      text: t(
        "Puedes sumar cupones, más categorías, medios de pago o control de stock cuando lo necesites.",
        "Add coupons, more categories, payment methods or inventory control whenever you need them.",
        "Ergänzen Sie bei Bedarf Gutscheine, Kategorien, Zahlungsmethoden oder Bestandsverwaltung.",
      ),
    },
  ];

  const EXAMPLES: SolutionExample[] = [
    {
      icon: "tag",
      title: t(
        "Ropa, calzado y accesorios",
        "Clothing, footwear and accessories",
        "Bekleidung, Schuhe und Accessoires",
      ),
      text: t(
        "Cuando el mismo producto tiene talla, color o modelo y explicarlo por chat es un problema.",
        "When a product has different sizes, colors or models and explaining them in chat is a problem.",
        "Wenn Produkte verschiedene Größen, Farben oder Modelle haben und Erklärungen im Chat aufwendig sind.",
      ),
      items: [
        t(
          "Variantes por talla y color",
          "Size and color variants",
          "Größen- und Farbvarianten",
        ),
        t("Guía de tallas", "Size guide", "Größentabelle"),
        t(
          "Novedades destacadas",
          "Featured new arrivals",
          "Hervorgehobene Neuheiten",
        ),
      ],
    },
    {
      icon: "store",
      title: t(
        "Minimarket y productos de consumo",
        "Grocery and consumer goods",
        "Lebensmittel und Konsumgüter",
      ),
      text: t(
        "Catálogos amplios donde el cliente necesita buscar y filtrar por sí mismo.",
        "Large catalogs that customers need to search and filter independently.",
        "Umfangreiche Kataloge, die Kunden selbst durchsuchen und filtern können.",
      ),
      items: [
        t("Muchas categorías", "Many categories", "Viele Kategorien"),
        t("Buscador de productos", "Product search", "Produktsuche"),
        t(
          "Pedidos con varias unidades",
          "Orders in multiple quantities",
          "Bestellungen mit mehreren Stückzahlen",
        ),
      ],
    },
    {
      icon: "box",
      title: t(
        "Productos por encargo o personalizados",
        "Made-to-order or personalized products",
        "Auf Bestellung gefertigte oder personalisierte Produkte",
      ),
      text: t(
        "Pastelería, imprenta, artesanías y todo lo que se produce después del pedido.",
        "Bakeries, printing, crafts and anything produced after an order is placed.",
        "Konditoreien, Druckereien, Kunsthandwerk und alles, was nach Bestellung hergestellt wird.",
      ),
      items: [
        t(
          "Formulario de personalización",
          "Customization form",
          "Personalisierungsformular",
        ),
        t("Fecha de entrega", "Delivery date", "Liefertermin"),
        t(
          "Adelanto o confirmación previa",
          "Deposit or prior confirmation",
          "Anzahlung oder vorherige Bestätigung",
        ),
      ],
    },
    {
      icon: "users",
      title: t(
        "Venta mayorista o por distribuidor",
        "Wholesale or distributor sales",
        "Großhandel oder Vertrieb",
      ),
      text: t(
        "Cuando tus clientes son negocios y no compran igual que el público general.",
        "When your customers are businesses and buy differently from the general public.",
        "Wenn Ihre Kunden Unternehmen sind und anders einkaufen als Privatkunden.",
      ),
      items: [
        t(
          "Acceso para clientes registrados",
          "Access for registered customers",
          "Zugang für registrierte Kunden",
        ),
        t(
          "Pedidos por cantidad",
          "Quantity-based orders",
          "Mengenbestellungen",
        ),
        t(
          "Condiciones por tipo de cliente",
          "Conditions by customer type",
          "Konditionen nach Kundengruppe",
        ),
      ],
    },
    {
      icon: "globe",
      title: t(
        "Catálogo digital sin carrito",
        "Digital catalog without a cart",
        "Digitaler Katalog ohne Warenkorb",
      ),
      text: t(
        "Si prefieres cerrar cada venta conversando, mostramos el catálogo y llevamos la consulta a WhatsApp.",
        "If you prefer to close each sale in conversation, we show the catalog and direct inquiries to WhatsApp.",
        "Wenn Sie Verkäufe lieber persönlich abschließen, zeigen wir den Katalog und leiten Anfragen an WhatsApp weiter.",
      ),
      items: [
        t(
          "Catálogo siempre actualizado",
          "Always up-to-date catalog",
          "Stets aktueller Katalog",
        ),
        t(
          "Consulta por producto",
          "Inquiries by product",
          "Produktbezogene Anfragen",
        ),
        t("Sin proceso de pago", "No checkout process", "Kein Bezahlvorgang"),
      ],
    },
  ];

  const PROCESS: ProcessStep[] = [
    {
      title: t(
        "Cuéntanos qué vendes",
        "Tell us what you sell",
        "Erzählen Sie uns, was Sie verkaufen",
      ),
      text: t(
        "Nos escribes y nos cuentas qué productos manejas, cuántos son y cómo recibes hoy los pedidos.",
        "Contact us and tell us what products you offer, how many and how you receive orders today.",
        "Schreiben Sie uns, welche und wie viele Produkte Sie anbieten und wie Sie derzeit Bestellungen erhalten.",
      ),
    },
    {
      title: t(
        "Evaluamos la solución",
        "We evaluate the solution",
        "Wir prüfen die Lösung",
      ),
      text: t(
        "Definimos categorías, variantes, forma de pago y de entrega. Te enviamos una propuesta con el alcance y una cotización personalizada.",
        "We define categories, variants, payment and delivery. We send a proposal outlining the scope and a personalized quote.",
        "Wir definieren Kategorien, Varianten, Zahlung und Lieferung. Sie erhalten einen Vorschlag mit Leistungsumfang und individuellem Angebot.",
      ),
    },
    {
      title: t(
        "Diseñamos y desarrollamos",
        "We design and develop",
        "Wir gestalten und entwickeln",
      ),
      text: t(
        "Montamos la tienda, cargamos una primera tanda de productos contigo y probamos el flujo completo de compra.",
        "We set up the store, load an initial batch of products with you and test the entire purchase journey.",
        "Wir richten den Shop ein, pflegen gemeinsam erste Produkte ein und testen den vollständigen Kaufablauf.",
      ),
    },
    {
      title: t(
        "Publicamos y acompañamos",
        "We launch and support you",
        "Wir veröffentlichen und begleiten Sie",
      ),
      text: t(
        "Publicamos la tienda, te enseñamos a usar el panel y quedamos disponibles para los ajustes de las primeras semanas.",
        "We launch the shop, show you how to use the panel and remain available to make adjustments in the first few weeks.",
        "Wir veröffentlichen den Shop, zeigen Ihnen die Bedienung der Verwaltung und stehen in den ersten Wochen für Anpassungen bereit.",
      ),
    },
  ];

  const FAQ: FaqItem[] = [
    {
      q: t(
        "Tengo pocos productos, ¿me conviene igual?",
        "I only have a few products. Is an online store still worth it?",
        "Ich habe nur wenige Produkte. Lohnt sich ein Onlineshop trotzdem?",
      ),
      a: t(
        "Sí. Con pocos productos la tienda es más fácil de mantener y ya te ahorra explicar lo mismo en cada chat. Lo importante no es la cantidad, sino que el cliente pueda ver y pedir sin esperar respuesta.",
        "Yes. A small catalog is easier to maintain and saves you repeating explanations in every chat. What matters isn't quantity, but letting customers browse and order without waiting.",
        "Ja. Ein kleiner Katalog ist pflegeleicht und erspart wiederholte Erklärungen im Chat. Entscheidend ist nicht die Menge, sondern dass Kunden ohne Wartezeit stöbern und bestellen können.",
      ),
    },
    {
      q: t(
        "¿Yo voy a poder cargar y editar mis productos?",
        "Will I be able to add and edit my products?",
        "Kann ich meine Produkte selbst hinzufügen und bearbeiten?",
      ),
      a: t(
        "Sí, la tienda incluye un panel para que administres tu catálogo: agregar productos, cambiar fotos, ocultar lo que se agotó y volver a publicarlo. Te dejamos una guía y una sesión de uso.",
        "Yes. The store includes a panel to manage your catalog: add products, change photos, hide sold-out items and republish them. We provide a guide and a training session.",
        "Ja. Der Shop enthält eine Katalogverwaltung: Produkte hinzufügen, Fotos ändern, ausverkaufte Artikel ausblenden und erneut veröffentlichen. Sie erhalten eine Anleitung und eine Einführung.",
      ),
    },
    {
      q: t(
        "¿Puedo cobrar con tarjeta o billetera digital?",
        "Can I accept card or digital wallet payments?",
        "Kann ich Karten- oder Wallet-Zahlungen annehmen?",
      ),
      a: t(
        "Se puede habilitar pago en línea cuando tu operación lo permite. Lo evaluamos según tu caso, porque depende de la pasarela que uses y de los requisitos que te pida. Si prefieres, la tienda puede funcionar solo con pedidos y coordinación de pago.",
        "Online payment can be enabled if your operation allows. We assess your situation because it depends on your payment provider and its requirements. If preferred, your store can simply accept orders with payment coordinated separately.",
        "Online-Zahlungen sind möglich, wenn Ihr Betrieb es zulässt. Wir prüfen Ihren Fall, da es vom Zahlungsanbieter und seinen Anforderungen abhängt. Alternativ kann der Shop nur Bestellungen annehmen und Zahlungen separat koordinieren.",
      ),
    },
    {
      q: t(
        "Prefiero cerrar la venta por WhatsApp, ¿sirve igual?",
        "I prefer to close sales via WhatsApp. Will it still work?",
        "Ich schließe Verkäufe lieber über WhatsApp ab. Funktioniert das auch?",
      ),
      a: t(
        "Sí, es una de las formas más usadas. El cliente arma su pedido en la tienda y te llega a WhatsApp con el detalle completo. Tú confirmas y coordinas el pago como lo haces hoy, pero sin escribir la lista a mano.",
        "Yes, it's one of the most common approaches. Customers build orders in the store and you receive the full details on WhatsApp. You confirm and coordinate payment as you do today, without copying the list manually.",
        "Ja, das ist eine der häufigsten Varianten. Kunden stellen Bestellungen im Shop zusammen, und Sie erhalten alle Details per WhatsApp. Sie bestätigen und koordinieren die Zahlung wie bisher, ohne die Liste manuell zu übertragen.",
      ),
    },
    {
      q: t(
        "¿Cómo se manejan los envíos?",
        "How does shipping work?",
        "Wie funktioniert der Versand?",
      ),
      a: t(
        "Configuramos las zonas y condiciones que tú manejes: retiro en tienda, delivery propio o envío por courier. Lo definimos en la evaluación para que el cliente lo vea claro antes de confirmar.",
        "We configure your delivery areas and conditions: in-store pickup, your own delivery service or courier shipping. We define them during assessment so customers see them clearly before confirming.",
        "Wir richten Ihre Liefergebiete und Konditionen ein: Abholung, eigener Lieferdienst oder Versand per Kurier. Wir klären dies bei der Prüfung, damit Kunden vor der Bestätigung alles sehen.",
      ),
    },
    {
      q: t(
        "¿Y si más adelante quiero vender más cosas?",
        "What if I want to sell more items later?",
        "Was, wenn ich später mehr Produkte verkaufen möchte?",
      ),
      a: t(
        "La tienda queda preparada para crecer: más categorías, más productos, cupones, control de stock o nuevos medios de pago se agregan sin rehacerla desde cero.",
        "The shop is ready to grow: add categories, products, coupons, inventory control or payment methods without rebuilding it from scratch.",
        "Der Shop ist auf Wachstum ausgelegt: Kategorien, Produkte, Gutscheine, Bestandsverwaltung oder Zahlungsarten lassen sich ohne Neubau ergänzen.",
      ),
    },
    {
      q: t(
        "¿Cuánto cuesta armar mi tienda?",
        "How much does it cost to build my store?",
        "Was kostet die Erstellung meines Shops?",
      ),
      a: t(
        "Depende del catálogo, de si necesitas variantes, pagos en línea o integraciones. Trabajamos con cotización personalizada: cuéntanos qué vendes y te enviamos una propuesta con el alcance detallado.",
        "It depends on the catalog, variants, online payments and integrations you need. We quote individually: tell us what you sell and we'll send a detailed proposal.",
        "Das hängt von Katalog, Varianten, Online-Zahlungen und benötigten Integrationen ab. Wir kalkulieren individuell: schildern Sie Ihr Angebot und Sie erhalten einen detaillierten Vorschlag.",
      ),
    },
  ];

  const STRUCTURED_DATA = buildGraph([
    buildServiceGraph({
      name: t(
        "Desarrollo de tiendas online",
        "Online store development",
        "Onlineshop-Entwicklung",
      ),
      description: t(
        "Creación de tiendas online con catálogo por categorías, fichas de producto, carrito de compras, pedidos por WhatsApp, pagos en línea cuando aplique y panel de administración.",
        "Online stores with categorized catalogs, product pages, shopping carts, WhatsApp orders, optional online payments and an administration panel.",
        "Erstellung von Onlineshops mit kategorisiertem Katalog, Produktseiten, Warenkorb, WhatsApp-Bestellungen, optionalen Online-Zahlungen und Verwaltungsbereich.",
      ),
      path: campaign.path,
      offers: [
        t(
          "Tienda online con catálogo y carrito",
          "Online store with catalog and cart",
          "Onlineshop mit Katalog und Warenkorb",
        ),
        t(
          "Catálogo digital con pedidos por WhatsApp",
          "Digital catalog with WhatsApp ordering",
          "Digitaler Katalog mit WhatsApp-Bestellungen",
        ),
        t(
          "Tienda con pagos en línea",
          "Store with online payments",
          "Shop mit Online-Zahlungen",
        ),
        t(
          "Panel de administración de productos",
          "Product administration panel",
          "Produktverwaltung",
        ),
      ],
    }),
    buildBreadcrumb(
      t("Tiendas online", "Online stores", "Onlineshops"),
      campaign.path,
    ),
    buildFaqPage(FAQ),
  ]);

  return (
    <CampaignLayout campaign={campaign}>
      <JsonLd data={STRUCTURED_DATA} />
      <CampaignHero
        eyebrow={t(
          "Para negocios que venden por chat, redes o catálogo PDF",
          "For businesses selling through chat, social networks or PDF catalogs",
          "Für Unternehmen, die per Chat, Social Media oder PDF-Katalog verkaufen",
        )}
        title={
          <>
            {t("Deja de vender", "Stop selling", "Verkaufen Sie nicht länger")}
            <span className="cmp-highlight">
              {t(
                "producto por producto",
                "one product at a time",
                "Produkt für Produkt",
              )}
            </span>{" "}
            {t("en el chat.", "in chat.", "im Chat.")}
          </>
        }
        subtitle={t(
          "Creamos una tienda online para mostrar tu catálogo, recibir pedidos y facilitar la compra de tus clientes.",
          "We create an online store to showcase your catalog, receive orders and make shopping easier for your customers.",
          "Wir erstellen Ihren Onlineshop, um den Katalog zu präsentieren, Bestellungen anzunehmen und Ihren Kunden den Einkauf zu erleichtern.",
        )}
        note={t(
          "Cotización personalizada · Cuéntanos qué vendes y armamos la propuesta.",
          "Personalized quote · Tell us what you sell and we'll prepare the proposal.",
          "Individuelles Angebot · Erzählen Sie uns, was Sie verkaufen, und wir erstellen einen Vorschlag.",
        )}
        bullets={[
          t(
            "Catálogo que se ve solo, sin que respondas",
            "A self-service catalog, no replies needed",
            "Ein selbstständig nutzbarer Katalog ohne Rückfragen",
          ),
          t(
            "Pedidos ordenados en tu WhatsApp",
            "Organized orders in your WhatsApp",
            "Geordnete Bestellungen per WhatsApp",
          ),
          t(
            "Panel para administrar tus productos",
            "A panel to manage your products",
            "Verwaltung Ihrer Produkte",
          ),
        ]}
        secondary={{
          label: t(
            "Ver cómo funciona",
            "See how it works",
            "So funktioniert es",
          ),
          href: "#solucion",
        }}
        visual={<ShopMockup />}
      />

      <PainPoints
        title={t(
          "¿Te pasa esto todos los días?",
          "Does this happen every day?",
          "Passiert Ihnen das jeden Tag?",
        )}
        subtitle={t(
          "Las conversaciones que repites una y otra vez, y que te quitan horas de venta real.",
          "Conversations you repeat over and over that take hours away from actual selling.",
          "Gespräche, die sich ständig wiederholen und Ihnen Stunden für den eigentlichen Verkauf nehmen.",
        )}
        items={PAINS}
        variant="chat"
        closing={t(
          "Cada pregunta repetida es tiempo que no dedicas a vender. Una tienda online responde por ti mientras tú despachas.",
          "Every repeated question is time you're not selling. An online store answers for you while you fulfill orders.",
          "Jede wiederholte Frage kostet Verkaufszeit. Ein Onlineshop beantwortet sie für Sie, während Sie Bestellungen abwickeln.",
        )}
      />

      <section id="comparacion" className="cmp-section cmp-band">
        <div className="cmp-container">
          <Reveal className="cmp-heading">
            <h2 className="cmp-h2">
              {t(
                "Cómo cambia tu día a día",
                "How your day-to-day changes",
                "Wie sich Ihr Alltag verändert",
              )}
            </h2>
            <p className="cmp-lead">
              {t(
                "La diferencia no está en vender por internet: está en dejar de hacer a mano lo que la tienda puede hacer sola.",
                "The difference isn't selling online, but stopping manual tasks your shop can do itself.",
                "Der Unterschied liegt nicht im Online-Verkauf selbst, sondern darin, manuelle Aufgaben dem Shop zu überlassen.",
              )}
            </p>
          </Reveal>

          <div className="cmp-compare">
            <Reveal className="cmp-compare-col cmp-compare-before">
              <h3 className="cmp-compare-title">
                {t(
                  "Vendiendo solo por chat",
                  "Selling only via chat",
                  "Verkauf nur per Chat",
                )}
              </h3>
              <ul>
                <li>
                  {t(
                    "Envías fotos y descripciones una por una.",
                    "You send photos and descriptions one at a time.",
                    "Sie senden Fotos und Beschreibungen einzeln.",
                  )}
                </li>
                <li>
                  {t(
                    "Confirmas disponibilidad revisando a mano.",
                    "You check availability manually.",
                    "Sie prüfen Verfügbarkeit von Hand.",
                  )}
                </li>
                <li>
                  {t(
                    "Anotas los pedidos en un cuaderno o en notas del celular.",
                    "You write orders in a notebook or phone notes.",
                    "Sie notieren Bestellungen im Notizbuch oder auf dem Smartphone.",
                  )}
                </li>
                <li>
                  {t(
                    "Repites condiciones de pago y envío en cada conversación.",
                    "You repeat payment and delivery conditions in every conversation.",
                    "Sie wiederholen Zahlungs- und Lieferbedingungen in jedem Gespräch.",
                  )}
                </li>
                <li>
                  {t(
                    "Si no respondes rápido, el cliente se va.",
                    "If you don't answer quickly, customers leave.",
                    "Wenn Sie nicht schnell antworten, springen Kunden ab.",
                  )}
                </li>
              </ul>
            </Reveal>

            <Reveal className="cmp-compare-col cmp-compare-after" delay={100}>
              <h3 className="cmp-compare-title">
                {t(
                  "Con tu tienda online",
                  "With your online store",
                  "Mit Ihrem Onlineshop",
                )}
              </h3>
              <ul>
                <li>
                  {t(
                    "El cliente ve todo el catálogo por su cuenta.",
                    "Customers can browse the entire catalog themselves.",
                    "Kunden können den gesamten Katalog selbst durchsuchen.",
                  )}
                </li>
                <li>
                  {t(
                    "La disponibilidad se muestra desde el panel.",
                    "Availability is displayed from the administration panel.",
                    "Die Verfügbarkeit wird aus der Verwaltung übernommen.",
                  )}
                </li>
                <li>
                  {t(
                    "El pedido llega ordenado, con productos y cantidades.",
                    "Orders arrive organized with products and quantities.",
                    "Bestellungen kommen geordnet mit Produkten und Mengen an.",
                  )}
                </li>
                <li>
                  {t(
                    "Pago y envío quedan explicados en la tienda.",
                    "Payment and shipping are explained in the store.",
                    "Zahlung und Versand werden im Shop erläutert.",
                  )}
                </li>
                <li>
                  {t(
                    "Tu catálogo sigue vendiendo fuera de tu horario.",
                    "Your catalog continues selling outside business hours.",
                    "Ihr Katalog verkauft auch außerhalb der Öffnungszeiten.",
                  )}
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <BenefitsGrid
        eyebrow={t("La solución", "The solution", "Die Lösung")}
        title={t(
          "Todo lo que necesita tu tienda para recibir pedidos",
          "Everything your store needs to receive orders",
          "Alles, was Ihr Shop für Bestellungen braucht",
        )}
        subtitle={t(
          "Armamos la tienda alrededor de tu forma de vender, no al revés.",
          "We build the store around how you sell, not the other way round.",
          "Wir richten den Shop nach Ihrer Verkaufsweise aus, nicht umgekehrt.",
        )}
        items={BENEFITS}
        columns={3}
      />

      <SolutionExamples
        title={t(
          "Qué podemos desarrollar",
          "What we can develop",
          "Was wir entwickeln können",
        )}
        subtitle={t(
          "No todas las tiendas se arman igual. Estas son las formas más habituales según lo que vendes.",
          "Not every shop is built the same way. These are the most common approaches based on what you sell.",
          "Nicht jeder Shop ist gleich aufgebaut. Das sind die häufigsten Varianten, abhängig von Ihrem Sortiment.",
        )}
        examples={EXAMPLES}
        variant="sectors"
        footnote={t(
          "Si vendes algo que no encaja en estos casos, cuéntanos: primero entendemos tu operación y luego proponemos.",
          "If you sell something that doesn't fit these cases, tell us: first we understand your operation, then we propose a solution.",
          "Wenn Ihr Angebot nicht in diese Beispiele passt, schreiben Sie uns: Wir verstehen zuerst Ihre Abläufe und schlagen dann eine Lösung vor.",
        )}
      />

      <ProcessSteps
        title={t("Cómo trabajamos", "How we work", "So arbeiten wir")}
        subtitle={t(
          "Desde la primera conversación hasta la tienda publicada y funcionando.",
          "From the first conversation to a published, functioning store.",
          "Vom ersten Gespräch bis zum veröffentlichten, funktionierenden Shop.",
        )}
        steps={PROCESS}
      />

      <section className="cmp-section cmp-note-section">
        <div className="cmp-container">
          <Reveal className="cmp-note-box">
            <span className="cmp-card-icon" aria-hidden="true">
              <Icon name="support" size={22} />
            </span>
            <div>
              <h2 className="cmp-h3">
                {t(
                  "No te dejamos con la tienda vacía",
                  "We don't leave you with an empty store",
                  "Wir lassen Sie nicht mit einem leeren Shop zurück",
                )}
              </h2>
              <p>
                {t(
                  "Cargamos contigo una primera tanda de productos y probamos el recorrido completo de compra antes de publicar. Así sales al aire con la tienda funcionando de verdad, no con un cascarón.",
                  "We add a first batch of products with you and test the whole shopping journey before launch. You go live with a store that actually works, not just an empty shell.",
                  "Wir pflegen gemeinsam erste Produkte ein und testen vor der Veröffentlichung den vollständigen Kaufablauf. So starten Sie mit einem wirklich funktionierenden Shop, nicht mit einer leeren Hülle.",
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <RelatedServices />

      <CampaignFAQ
        title={t(
          "Preguntas frecuentes",
          "Frequently asked questions",
          "Häufige Fragen",
        )}
        subtitle={t(
          "Lo que más consultan los negocios que hoy venden por WhatsApp o redes.",
          "What businesses currently selling via WhatsApp or social networks ask us most often.",
          "Was uns Unternehmen fragen, die bisher über WhatsApp oder soziale Netzwerke verkaufen.",
        )}
        items={FAQ}
      />

      <CampaignCTA
        title={t(
          "Cuéntanos qué vendes",
          "Tell us what you sell",
          "Erzählen Sie uns, was Sie verkaufen",
        )}
        text={t(
          "Con saber qué productos manejas y cómo recibes hoy los pedidos, podemos proponerte la tienda que te conviene y enviarte una cotización personalizada.",
          "Knowing your products and how you currently receive orders lets us propose the right store and send you a personalized quote.",
          "Wenn wir Ihr Sortiment und Ihren aktuellen Bestellablauf kennen, können wir den passenden Shop vorschlagen und ein individuelles Angebot erstellen.",
        )}
        hints={[
          t(
            "Qué productos vendes y aproximadamente cuántos",
            "What products you sell and roughly how many",
            "Welche und ungefähr wie viele Produkte Sie verkaufen",
          ),
          t(
            "Si manejas tallas, colores u otras variantes",
            "Whether you offer sizes, colors or other variants",
            "Ob Sie Größen, Farben oder andere Varianten anbieten",
          ),
          t(
            "Cómo cobras y cómo entregas hoy",
            "How you collect payment and deliver today",
            "Wie Sie bisher Zahlungen und Lieferungen abwickeln",
          ),
        ]}
        note={t(
          "Sin compromiso. Primero entendemos tu operación, después cotizamos.",
          "No obligation. We understand your operation first, then quote.",
          "Unverbindlich. Wir verstehen zuerst Ihre Abläufe und kalkulieren danach.",
        )}
      />
    </CampaignLayout>
  );
};

export default TiendaOnline;
