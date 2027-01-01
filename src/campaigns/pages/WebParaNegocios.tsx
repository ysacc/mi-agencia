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
import WebMockup from "../components/visuals/WebMockup";
import JsonLd from "../../components/JsonLd";
import {
  buildBreadcrumb,
  buildFaqPage,
  buildGraph,
  buildServiceGraph,
} from "../../lib/structuredData";

const WebParaNegocios: React.FC = () => {
  const campaign = getCampaign("web-para-negocios");

  const PAINS: PainItem[] = [
    {
      icon: "chat",
      title: t(
        "Respondes lo mismo todos los días",
        "You answer the same questions every day",
        "Sie beantworten täglich dieselben Fragen",
      ),
      text: t(
        "Horarios, dirección, si atiendes hoy, qué servicios das. Las mismas preguntas, una y otra vez, en cada chat.",
        "Opening hours, location, whether you're open today, and what services you offer. The same questions again and again in every chat.",
        "Öffnungszeiten, Adresse, ob Sie heute geöffnet haben und welche Leistungen Sie anbieten: dieselben Fragen immer wieder in jedem Chat.",
      ),
    },
    {
      icon: "search",
      title: t(
        "Tu información está enterrada en publicaciones viejas",
        "Your information is buried in old posts",
        "Ihre Informationen sind in alten Beiträgen versteckt",
      ),
      text: t(
        "Un cliente nuevo tendría que revisar meses de fotos para entender qué haces y cómo contactarte.",
        "A new customer would have to scroll through months of photos to understand what you do and how to contact you.",
        "Ein neuer Kunde müsste monatelange Fotobeiträge durchsuchen, um Ihr Angebot und Ihre Kontaktdaten zu finden.",
      ),
    },
    {
      icon: "globe",
      title: t(
        "No apareces cuando te buscan por internet",
        "You don't show up when people search for you online",
        "Sie werden bei der Onlinesuche nicht gefunden",
      ),
      text: t(
        "Si alguien busca tu rubro en tu zona, encuentra a otros negocios antes que al tuyo.",
        "When someone searches for your line of business in your area, they find others before you.",
        "Wenn jemand in Ihrer Region nach Ihrer Branche sucht, findet er andere Unternehmen vor Ihrem.",
      ),
    },
    {
      icon: "form",
      title: t(
        "Tu carta o catálogo vive en un PDF",
        "Your menu or catalog lives in a PDF",
        "Ihre Speisekarte oder Ihr Katalog steckt in einer PDF-Datei",
      ),
      text: t(
        "Lo envías por chat, queda desactualizado y el cliente termina preguntando igual.",
        "You send it by chat, it becomes outdated, and customers still end up asking questions.",
        "Sie schicken sie im Chat, sie veraltet und Kunden fragen trotzdem nach.",
      ),
    },
    {
      icon: "shield",
      title: t(
        "No transmites en internet la confianza que das en persona",
        "You don't convey the same trust online as in person",
        "Online vermitteln Sie nicht das gleiche Vertrauen wie persönlich",
      ),
      text: t(
        "Un perfil suelto se ve improvisado al lado de un negocio con su propio sitio y su información ordenada.",
        "A standalone profile looks improvised next to a business with its own website and organized information.",
        "Ein einzelnes Profil wirkt improvisiert neben einem Unternehmen mit eigener Website und klaren Informationen.",
      ),
    },
    {
      icon: "alert",
      title: t(
        "Dependes de una plataforma que no controlas",
        "You depend on a platform you don't control",
        "Sie sind von einer Plattform abhängig, die Sie nicht kontrollieren",
      ),
      text: t(
        "Si pierdes el acceso a la cuenta, pierdes también el canal por donde te contactan tus clientes.",
        "If you lose access to your account, you also lose the channel customers use to contact you.",
        "Verlieren Sie den Zugriff auf Ihr Konto, verlieren Sie auch den Kontaktkanal zu Ihren Kunden.",
      ),
    },
  ];

  const BENEFITS: BenefitItem[] = [
    {
      icon: "shield",
      title: t(
        "Imagen profesional y confiable",
        "A professional, trustworthy image",
        "Ein professioneller, vertrauenswürdiger Auftritt",
      ),
      text: t(
        "Un sitio propio, con tu marca y tu información ordenada, para que el cliente decida contactarte con seguridad.",
        "Your own website with your brand and organized information, so customers can contact you with confidence.",
        "Ihre eigene Website mit Ihrer Marke und klaren Informationen, damit Kunden Sie vertrauensvoll kontaktieren können.",
      ),
    },
    {
      icon: "mobile",
      title: t(
        "Diseño adaptable a celulares",
        "Mobile-friendly design",
        "Mobilfreundliches Design",
      ),
      text: t(
        "La mayoría te va a ver desde el teléfono: la web se lee y se navega bien en pantallas pequeñas.",
        "Most people will see you on their phone: the website is easy to read and navigate on small screens.",
        "Die meisten Besucher nutzen ihr Smartphone: Ihre Website ist auch auf kleinen Bildschirmen gut lesbar und einfach zu bedienen.",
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
        "Botón directo a tu WhatsApp con el mensaje ya escrito, para que el cliente solo tenga que enviarlo.",
        "A direct WhatsApp button with a prewritten message, so the customer only needs to send it.",
        "Eine direkte WhatsApp-Schaltfläche mit vorbereitetem Text, den der Kunde nur noch absenden muss.",
      ),
    },
    {
      icon: "form",
      title: t("Formulario de contacto", "Contact form", "Kontaktformular"),
      text: t(
        "Para quienes prefieren dejar sus datos y que los llames tú, sin perder el contacto.",
        "For people who prefer to leave their details and receive a callback, so you don't lose touch.",
        "Für Kunden, die lieber ihre Kontaktdaten hinterlassen und zurückgerufen werden möchten.",
      ),
    },
    {
      icon: "clock",
      title: t(
        "Información disponible las 24 horas",
        "Information available around the clock",
        "Informationen rund um die Uhr",
      ),
      text: t(
        "Horarios, servicios, ubicación y formas de contacto siempre visibles, aunque tú estés atendiendo.",
        "Opening hours, services, location and contact options are always visible, even when you're busy serving customers.",
        "Öffnungszeiten, Leistungen, Standort und Kontaktmöglichkeiten bleiben sichtbar, selbst wenn Sie gerade Kunden betreuen.",
      ),
    },
    {
      icon: "search",
      title: t(
        "Optimización técnica y SEO básico",
        "Technical optimization and basic SEO",
        "Technische Optimierung und Basis-SEO",
      ),
      text: t(
        "Títulos, descripciones y estructura preparados para que los buscadores entiendan de qué trata tu negocio.",
        "Titles, descriptions and structure prepared to help search engines understand your business.",
        "Titel, Beschreibungen und Struktur helfen Suchmaschinen, Ihr Angebot zu verstehen.",
      ),
    },
    {
      icon: "rocket",
      title: t(
        "Dominio y despliegue profesional",
        "Domain and professional deployment",
        "Domain und professionelle Veröffentlichung",
      ),
      text: t(
        "Publicamos tu web con dominio propio, certificado seguro y buena velocidad de carga.",
        "We publish your website with your own domain, security certificate and good loading speed.",
        "Wir veröffentlichen Ihre Website mit eigener Domain, Sicherheitszertifikat und guten Ladezeiten.",
      ),
    },
    {
      icon: "growth",
      title: t("Preparada para crecer", "Ready to grow", "Bereit für Wachstum"),
      text: t(
        "Después puedes sumar catálogo, reservas, blog o tienda sin rehacer todo desde cero.",
        "Later you can add a catalog, bookings, a blog or an online store without rebuilding everything from scratch.",
        "Später können Sie Katalog, Buchungen, Blog oder Onlineshop ergänzen, ohne alles neu aufzubauen.",
      ),
    },
  ];

  const EXAMPLES: SolutionExample[] = [
    {
      icon: "store",
      title: t(
        "Negocio local con atención presencial",
        "Local business with in-person service",
        "Lokaler Betrieb mit persönlicher Kundenbetreuung",
      ),
      text: t(
        "Restaurantes, cafeterías, barberías, talleres, gimnasios y tiendas de barrio.",
        "Restaurants, cafés, barbershops, workshops, gyms and neighborhood stores.",
        "Restaurants, Cafés, Friseursalons, Werkstätten, Fitnessstudios und lokale Geschäfte.",
      ),
      items: [
        t(
          "Carta o lista de servicios",
          "Menu or list of services",
          "Speisekarte oder Leistungsübersicht",
        ),
        t(
          "Horarios y ubicación con mapa",
          "Opening hours and location on a map",
          "Öffnungszeiten und Standortkarte",
        ),
        t(
          "Galería de fotos reales del local",
          "Gallery of actual photos of the premises",
          "Galerie mit echten Fotos Ihres Betriebs",
        ),
        t(
          "Botón de WhatsApp para reservar o consultar",
          "WhatsApp button for bookings or questions",
          "WhatsApp-Schaltfläche für Buchungen oder Anfragen",
        ),
      ],
    },
    {
      icon: "users",
      title: t(
        "Profesional independiente o consultorio",
        "Independent professional or practice",
        "Freiberufler oder Praxis",
      ),
      text: t(
        "Abogados, contadores, psicólogos, odontólogos, nutricionistas, arquitectos.",
        "Lawyers, accountants, psychologists, dentists, nutritionists and architects.",
        "Anwälte, Buchhalter, Psychologen, Zahnärzte, Ernährungsberater und Architekten.",
      ),
      items: [
        t(
          "Presentación y áreas de especialidad",
          "Profile and areas of expertise",
          "Vorstellung und Fachgebiete",
        ),
        t(
          "Explicación clara de cada servicio",
          "Clear explanation of each service",
          "Klare Beschreibung jeder Leistung",
        ),
        t(
          "Formulario para solicitar una cita",
          "Appointment request form",
          "Formular für Terminanfragen",
        ),
        t(
          "Página de preguntas frecuentes",
          "Frequently asked questions page",
          "Seite mit häufigen Fragen",
        ),
      ],
    },
    {
      icon: "layers",
      title: t(
        "Pequeña empresa que necesita presencia formal",
        "Small business that needs a formal presence",
        "Kleines Unternehmen mit Bedarf an professioneller Präsenz",
      ),
      text: t(
        "Para cotizar, postular a clientes más grandes o respaldar tu propuesta comercial.",
        "For quotes, pitching larger clients or supporting your sales proposal.",
        "Für Angebote, die Ansprache größerer Kunden oder die Unterstützung Ihres Vertriebs.",
      ),
      items: [
        t(
          "Página institucional y de servicios",
          "Company profile and service pages",
          "Unternehmensprofil und Leistungsseiten",
        ),
        t(
          "Sección de trabajos o experiencia",
          "Work portfolio or experience section",
          "Portfolio oder Erfahrungsübersicht",
        ),
        t(
          "Correo con tu propio dominio",
          "Email with your own domain",
          "E-Mail mit eigener Domain",
        ),
        t(
          "Contacto y ubicación de oficina",
          "Contact details and office location",
          "Kontaktdaten und Bürostandort",
        ),
      ],
    },
    {
      icon: "map",
      title: t(
        "Página de captación para tus anuncios",
        "Lead generation page for your ads",
        "Landingpage für Ihre Werbeanzeigen",
      ),
      text: t(
        "Una sola página enfocada en que quien llega desde un anuncio te escriba.",
        "A single page designed to encourage people arriving from ads to contact you.",
        "Eine einzelne Seite, die Besucher aus Anzeigen gezielt zur Kontaktaufnahme führt.",
      ),
      items: [
        t(
          "Mensaje directo al problema del cliente",
          "Messaging focused on the customer's problem",
          "Botschaft, die direkt auf das Kundenproblem eingeht",
        ),
        t(
          "Un único objetivo de contacto",
          "One clear contact objective",
          "Ein klares Kontaktziel",
        ),
        t(
          "Carga rápida en datos móviles",
          "Fast loading on mobile data",
          "Schnelles Laden über mobile Daten",
        ),
        t(
          "Medición de clics y contactos",
          "Click and contact measurement",
          "Messung von Klicks und Kontakten",
        ),
      ],
    },
  ];

  const PROCESS: ProcessStep[] = [
    {
      title: t(
        "Cuéntanos tu necesidad",
        "Tell us what you need",
        "Beschreiben Sie uns Ihren Bedarf",
      ),
      text: t(
        "Nos escribes por WhatsApp y nos explicas qué hace tu negocio, a quién atiendes y qué te piden tus clientes.",
        "Contact us on WhatsApp and explain what your business does, who you serve and what customers ask you for.",
        "Schreiben Sie uns über WhatsApp und erklären Sie, was Ihr Unternehmen anbietet, wen Sie betreuen und was Ihre Kunden benötigen.",
      ),
    },
    {
      title: t(
        "Evaluamos la solución",
        "We evaluate the solution",
        "Wir prüfen die passende Lösung",
      ),
      text: t(
        "Definimos qué páginas necesitas, qué información hay que mostrar y qué falta reunir. Te enviamos una cotización personalizada.",
        "We determine which pages and information you need and what materials are missing. We send you a personalized quote.",
        "Wir klären die benötigten Seiten, Inhalte und fehlenden Materialien und senden Ihnen ein individuelles Angebot.",
      ),
    },
    {
      title: t(
        "Diseñamos y desarrollamos",
        "We design and develop",
        "Wir gestalten und entwickeln",
      ),
      text: t(
        "Armamos el diseño con tu identidad, cargamos tu contenido y lo revisamos contigo antes de publicar.",
        "We design around your brand, add your content and review it with you before launch.",
        "Wir gestalten mit Ihrer Markenidentität, pflegen Ihre Inhalte ein und stimmen alles vor der Veröffentlichung ab.",
      ),
    },
    {
      title: t(
        "Publicamos y acompañamos",
        "We launch and support you",
        "Wir veröffentlichen und begleiten Sie",
      ),
      text: t(
        "Ponemos la web en línea con tu dominio y te explicamos cómo usarla. Quedamos disponibles para los ajustes que surjan.",
        "We launch the site on your domain and show you how to use it. We're available for any adjustments that arise.",
        "Wir veröffentlichen die Website unter Ihrer Domain und zeigen Ihnen die Nutzung. Für nötige Anpassungen bleiben wir erreichbar.",
      ),
    },
  ];

  const FAQ: FaqItem[] = [
    {
      q: t(
        "¿Cuánto cuesta una página web para mi negocio?",
        "How much does a business website cost?",
        "Was kostet eine Website für mein Unternehmen?",
      ),
      a: t(
        "Depende de cuántas páginas necesites, qué información quieras mostrar y si hace falta preparar contenido. Por eso trabajamos con cotización personalizada: cuéntanos qué necesitas y te enviamos una propuesta con el alcance por escrito.",
        "It depends on the number of pages, the information you want to show and whether content needs preparing. We quote individually: tell us what you need and we'll send a proposal with the scope in writing.",
        "Das hängt von Seitenzahl, gewünschten Informationen und der Inhaltserstellung ab. Deshalb kalkulieren wir individuell: schildern Sie uns Ihren Bedarf und erhalten Sie ein schriftliches Angebot.",
      ),
    },
    {
      q: t(
        "No tengo logo ni fotos, ¿igual puedo tener mi web?",
        "I don't have a logo or photos. Can I still get a website?",
        "Kann ich auch ohne Logo oder Fotos eine Website bekommen?",
      ),
      a: t(
        "Sí. Lo revisamos en la evaluación: definimos qué material es imprescindible, qué podemos resolver nosotros y qué conviene que consigas tú, por ejemplo fotos reales de tu local o de tu trabajo.",
        "Yes. During the assessment we establish which materials are essential, what we can handle, and what you should obtain, such as actual photos of your premises or work.",
        "Ja. Bei der Prüfung klären wir, welche Materialien unbedingt nötig sind, was wir übernehmen können und was Sie beschaffen sollten, etwa echte Fotos Ihres Betriebs oder Ihrer Arbeit.",
      ),
    },
    {
      q: t(
        "¿Voy a poder actualizar la información yo mismo?",
        "Will I be able to update the information myself?",
        "Kann ich die Inhalte selbst aktualisieren?",
      ),
      a: t(
        "Lo definimos según tu caso. Si necesitas cambiar precios, horarios o publicaciones seguido, preparamos la web para que puedas editarla sin depender de nosotros. Si son cambios ocasionales, nos encargamos nosotros.",
        "It depends on your needs. If you frequently change prices, hours or posts, we prepare the site for self-service editing. We can handle occasional changes for you.",
        "Das hängt von Ihrem Bedarf ab. Ändern Sie Preise, Öffnungszeiten oder Beiträge regelmäßig, richten wir die Website zur Selbstpflege ein. Gelegentliche Änderungen übernehmen wir gerne.",
      ),
    },
    {
      q: t(
        "¿Incluye dominio y publicación?",
        "Does that include the domain and launch?",
        "Sind Domain und Veröffentlichung enthalten?",
      ),
      a: t(
        "Sí, nos ocupamos de dejar la web publicada con tu dominio, certificado de seguridad y todo configurado. En la propuesta te detallamos qué queda a nuestro cargo y qué servicios se renuevan cada año.",
        "Yes, we handle the launch with your domain, security certificate and configuration. The proposal details what we take care of and which services renew annually.",
        "Ja, wir kümmern uns um die Veröffentlichung mit Ihrer Domain, Sicherheitszertifikat und Konfiguration. Das Angebot erklärt, was wir übernehmen und welche Dienste jährlich verlängert werden.",
      ),
    },
    {
      q: t(
        "¿Mi web va a aparecer en Google?",
        "Will my website appear on Google?",
        "Wird meine Website bei Google erscheinen?",
      ),
      a: t(
        "Entregamos la web con la optimización técnica y el SEO básico bien hechos: estructura, títulos, descripciones e indexación. Aparecer en las primeras posiciones depende además de tu rubro y competencia, y es un trabajo continuo que podemos evaluar aparte.",
        "We deliver a website with technical optimization and sound basic SEO: structure, titles, descriptions and indexing. Top rankings also depend on your industry and competition and require ongoing work, which we can evaluate separately.",
        "Wir liefern eine technisch optimierte Website mit solidem Basis-SEO: Struktur, Titel, Beschreibungen und Indexierung. Spitzenpositionen hängen auch von Branche und Wettbewerb ab und erfordern laufende Arbeit, die wir separat prüfen können.",
      ),
    },
    {
      q: t(
        "Solo quiero que me escriban por WhatsApp, ¿me sirve?",
        "I only want customers to contact me on WhatsApp. Is a website useful?",
        "Ich möchte nur WhatsApp-Anfragen erhalten. Hilft mir eine Website?",
      ),
      a: t(
        "Justamente para eso funciona bien. La web ordena tu información y guía al visitante hacia el botón de WhatsApp, con el mensaje ya preparado. Tú recibes la consulta con contexto y no partiendo de cero.",
        "That's exactly where it works well. The site organizes your information and guides visitors to the WhatsApp button with a prepared message. You receive an inquiry with context rather than starting from scratch.",
        "Genau dafür eignet sie sich gut. Die Website ordnet Ihre Informationen und führt Besucher zur WhatsApp-Schaltfläche mit vorbereitetem Text. Sie erhalten eine Anfrage mit Kontext, statt bei null anzufangen.",
      ),
    },
  ];

  const STRUCTURED_DATA = buildGraph([
    buildServiceGraph({
      name: t(
        "Diseño y desarrollo de páginas web para negocios",
        "Business website design and development",
        "Design und Entwicklung von Unternehmenswebsites",
      ),
      description: t(
        "Desarrollo de páginas web profesionales para negocios locales, profesionales independientes y pequeñas empresas, con diseño responsive, WhatsApp integrado y formulario de contacto.",
        "Professional website development for local businesses, independent professionals and small companies, with responsive design, WhatsApp integration and contact forms.",
        "Professionelle Websites für lokale Betriebe, Freiberufler und kleine Unternehmen mit responsivem Design, WhatsApp-Integration und Kontaktformularen.",
      ),
      path: campaign.path,
      offers: [
        t(
          "Página web para negocio local",
          "Website for a local business",
          "Website für lokale Betriebe",
        ),
        t(
          "Web para profesional independiente o consultorio",
          "Website for an independent professional or practice",
          "Website für Freiberufler oder Praxen",
        ),
        t(
          "Web institucional para pequeña empresa",
          "Corporate website for a small business",
          "Unternehmenswebsite für kleine Betriebe",
        ),
        t(
          "Página de captación para campañas",
          "Lead generation page for campaigns",
          "Landingpage für Kampagnen",
        ),
      ],
    }),
    buildBreadcrumb(
      t(
        "Páginas web para negocios",
        "Business websites",
        "Unternehmenswebsites",
      ),
      campaign.path,
    ),
    buildFaqPage(FAQ),
  ]);

  return (
    <CampaignLayout campaign={campaign}>
      <JsonLd data={STRUCTURED_DATA} />
      <CampaignHero
        eyebrow={t(
          "Para negocios locales, profesionales y emprendedores",
          "For local businesses, professionals and entrepreneurs",
          "Für lokale Betriebe, Freiberufler und Unternehmer",
        )}
        title={
          <>
            {t(
              "Tu negocio merece algo más que",
              "Your business deserves more than",
              "Ihr Unternehmen verdient mehr als",
            )}{" "}
            <span className="cmp-highlight">
              {t(
                "un perfil en redes sociales",
                "a social media profile",
                "ein Social-Media-Profil",
              )}
            </span>
            .
          </>
        }
        subtitle={t(
          "Creamos una página web profesional para que tus clientes conozcan tus servicios, confíen en tu negocio y puedan contactarte fácilmente.",
          "We create a professional website so customers can discover your services, trust your business and contact you easily.",
          "Wir erstellen eine professionelle Website, damit Kunden Ihre Leistungen entdecken, Vertrauen gewinnen und Sie einfach kontaktieren können.",
        )}
        note={t(
          "Cotización personalizada · Cuéntanos qué necesitas y te respondemos con una propuesta.",
          "Personalized quote · Tell us what you need and we'll respond with a proposal.",
          "Individuelles Angebot · Schildern Sie Ihren Bedarf und wir senden Ihnen einen Vorschlag.",
        )}
        bullets={[
          t(
            "Se ve bien en el celular",
            "Looks great on mobile",
            "Sieht auch mobil gut aus",
          ),
          t(
            "Botón de WhatsApp integrado",
            "Integrated WhatsApp button",
            "Integrierte WhatsApp-Schaltfläche",
          ),
          t(
            "Tu información siempre disponible",
            "Your information always available",
            "Ihre Informationen jederzeit verfügbar",
          ),
        ]}
        secondary={{
          label: t(
            "Ver qué incluye",
            "See what's included",
            "Leistungen ansehen",
          ),
          href: "#solucion",
        }}
        visual={<WebMockup />}
      />

      <PainPoints
        title={t(
          "¿Te pasa esto?",
          "Does this sound familiar?",
          "Kommt Ihnen das bekannt vor?",
        )}
        subtitle={t(
          "Son las señales más comunes de un negocio que ya necesita su propia web.",
          "These are the most common signs that a business already needs its own website.",
          "Das sind die häufigsten Anzeichen dafür, dass ein Betrieb eine eigene Website benötigt.",
        )}
        items={PAINS}
        variant="cards"
        closing={t(
          "Ninguno de estos problemas se resuelve publicando más seguido. Se resuelven teniendo un lugar propio donde tu información esté clara y ordenada.",
          "None of these problems is solved by posting more often. They're solved by having your own place where your information is clear and organized.",
          "Diese Probleme lösen sich nicht durch häufigere Beiträge, sondern durch einen eigenen Ort mit klaren, übersichtlichen Informationen.",
        )}
      />

      <section id="busqueda" className="cmp-section cmp-band">
        <div className="cmp-container cmp-band-inner">
          <Reveal className="cmp-band-copy">
            <h2 className="cmp-h2">
              {t(
                "Cuando alguien te recomienda, lo primero que hace es buscarte",
                "When someone recommends you, the first thing others do is look you up",
                "Wenn jemand Sie empfiehlt, suchen andere zuerst nach Ihnen",
              )}
            </h2>
            <p className="cmp-lead">
              {t(
                "Tu próximo cliente te va a buscar antes de escribirte. Lo que encuentre en ese momento decide si te contacta o si sigue buscando.",
                "Your next customer will look you up before contacting you. What they find decides whether they reach out or continue searching.",
                "Ihr nächster Kunde wird zuerst nach Ihnen suchen. Was er findet, entscheidet, ob er Sie kontaktiert oder weitersucht.",
              )}
            </p>
            <ul className="cmp-check-list">
              <li>
                <Icon name="check" size={18} />
                <span>
                  {t(
                    "Encuentra qué haces exactamente, sin tener que preguntar.",
                    "They find out exactly what you do without having to ask.",
                    "Er erfährt genau, was Sie anbieten, ohne nachfragen zu müssen.",
                  )}
                </span>
              </li>
              <li>
                <Icon name="check" size={18} />
                <span>
                  {t(
                    "Ve tus horarios, tu zona de atención y cómo llegar.",
                    "They see your opening hours, service area and directions.",
                    "Er sieht Öffnungszeiten, Einzugsgebiet und Anfahrt.",
                  )}
                </span>
              </li>
              <li>
                <Icon name="check" size={18} />
                <span>
                  {t(
                    "Te escribe con un clic, desde el celular, en el momento.",
                    "They contact you with a single click on their phone, right away.",
                    "Er schreibt Ihnen direkt mit einem Klick vom Smartphone.",
                  )}
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal className="cmp-serp" delay={100}>
            <div className="cmp-serp-bar">
              <Icon name="search" size={16} />
              <span>
                {t(
                  "tu servicio + tu ciudad",
                  "your service + your city",
                  "Ihre Leistung + Ihre Stadt",
                )}
              </span>
            </div>
            <div className="cmp-serp-result is-you">
              <span className="cmp-serp-url">
                {t("tunegocio.com", "yourbusiness.com", "ihrunternehmen.de")}
              </span>
              <span className="cmp-serp-title">
                {t(
                  "Tu negocio — servicios, horarios y contacto",
                  "Your business — services, hours and contact",
                  "Ihr Unternehmen — Leistungen, Öffnungszeiten und Kontakt",
                )}
              </span>
              <span className="cmp-line cmp-line-md" />
              <span className="cmp-serp-tag">
                {t("Tu web", "Your website", "Ihre Website")}
              </span>
            </div>
            <div className="cmp-serp-result">
              <span className="cmp-line cmp-line-xs" />
              <span className="cmp-line cmp-line-md" />
            </div>
            <div className="cmp-serp-result">
              <span className="cmp-line cmp-line-xs" />
              <span className="cmp-line cmp-line-sm" />
            </div>
          </Reveal>
        </div>
      </section>

      <BenefitsGrid
        eyebrow={t("La solución", "The solution", "Die Lösung")}
        title={t(
          "Una web simple, clara y hecha para que te contacten",
          "A simple, clear website designed to bring you inquiries",
          "Eine einfache, klare Website für mehr Anfragen",
        )}
        subtitle={t(
          "Sin secciones de relleno: solo lo que ayuda a que un visitante entienda tu negocio y te escriba.",
          "No filler sections: just what helps visitors understand your business and contact you.",
          "Keine Füllabschnitte: nur das, was Besuchern hilft, Ihr Angebot zu verstehen und Kontakt aufzunehmen.",
        )}
        items={BENEFITS}
        columns={4}
      />

      <SolutionExamples
        title={t(
          "Qué podemos desarrollar",
          "What we can develop",
          "Was wir entwickeln können",
        )}
        subtitle={t(
          "Adaptamos la estructura al tipo de negocio y a la forma en que atiendes a tus clientes.",
          "We adapt the structure to your business and the way you serve customers.",
          "Wir passen die Struktur an Ihr Unternehmen und Ihre Kundenbetreuung an.",
        )}
        examples={EXAMPLES}
        variant="tiles"
        footnote={t(
          "¿Tu caso no está en la lista? Escríbenos igual: evaluamos qué necesitas antes de proponer nada.",
          "Don't see your situation on the list? Contact us anyway: we assess your needs before making any proposal.",
          "Ihr Fall steht nicht auf der Liste? Schreiben Sie uns trotzdem: Wir prüfen erst Ihren Bedarf, bevor wir etwas vorschlagen.",
        )}
      />

      <ProcessSteps
        title={t("Cómo trabajamos", "How we work", "So arbeiten wir")}
        subtitle={t(
          "Un proceso corto y sin vueltas, pensado para que no tengas que estar encima.",
          "A straightforward process designed so you don't have to supervise every step.",
          "Ein einfacher Prozess, bei dem Sie nicht jeden Schritt überwachen müssen.",
        )}
        steps={PROCESS}
      />

      <RelatedServices />

      <CampaignFAQ
        title={t(
          "Preguntas frecuentes",
          "Frequently asked questions",
          "Häufige Fragen",
        )}
        subtitle={t(
          "Lo que más nos consultan los negocios que todavía no tienen web.",
          "The questions businesses without a website most often ask us.",
          "Die häufigsten Fragen von Unternehmen, die noch keine Website haben.",
        )}
        items={FAQ}
      />

      <CampaignCTA
        title={t(
          "Conversemos sobre tu negocio",
          "Let's talk about your business",
          "Lassen Sie uns über Ihr Unternehmen sprechen",
        )}
        text={t(
          "Cuéntanos a qué te dedicas y qué te preguntan siempre tus clientes. Con eso te decimos qué necesita tu web y te enviamos una cotización personalizada.",
          "Tell us what you do and what customers usually ask. We'll explain what your website needs and send you a personalized quote.",
          "Erzählen Sie uns, was Sie anbieten und welche Fragen Ihre Kunden häufig stellen. Wir zeigen, was Ihre Website braucht, und senden Ihnen ein individuelles Angebot.",
        )}
        hints={[
          t(
            "A qué se dedica tu negocio",
            "What your business does",
            "Was Ihr Unternehmen anbietet",
          ),
          t(
            "Si ya tienes logo, fotos o dominio",
            "Whether you have a logo, photos or domain",
            "Ob Sie bereits Logo, Fotos oder Domain besitzen",
          ),
          t(
            "Qué te gustaría que haga la web",
            "What you want the website to do",
            "Was Ihre Website leisten soll",
          ),
        ]}
        note={t(
          "Sin compromiso. Respondemos con una propuesta clara del alcance.",
          "No obligation. We respond with a clear proposal outlining the scope.",
          "Unverbindlich. Sie erhalten einen klaren Vorschlag mit definiertem Leistungsumfang.",
        )}
      />
    </CampaignLayout>
  );
};

export default WebParaNegocios;
