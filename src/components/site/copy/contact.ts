/* Words of /kontaktai: the page head, the contact details and the privacy
   notice (GDPR Art. 13). The notice follows the dictionaries' privacy
   section; two rows are brought in step with what the sites do now: the
   form also asks for a phone number, a business name and a website, and
   nothing at all is kept in the browser (no site has a language switch).

   The English-language sites (en, us) show no phone. Their controller entry
   is the one place they name the registration in Lithuania, as the notice
   requires; the address after it is emailFor(locale). */

export const contact = {
  lt: {
    metaTitle: "Kontaktai ir svetainės užsakymas",
    metaDescription:
      "Susisiekite su Evolvia dėl svetainės kūrimo. Parašykite kelis sakinius apie savo verslą: atsakome per darbo dieną, o svetainę pirmiausia pamatote gyvai.",
    crumb: "Kontaktai",
    title: "Pradėkim.",
    titleDim: "Parašykite, ko reikia.",
    lead: "Keli sakiniai apie jūsų verslą užtenka. Per darbo dieną atsakome, tada paruošiame gyvą eskizą. Mokate tik tada, kai svetainė patinka.",
    formLabel: "Užklausos forma",
    detailsTitle: "Kontaktai",
    labels: {
      email: "El. paštas",
      phone: "Telefonas",
      city: "Miestas",
      registration: "Rekvizitai",
    },
    city: "Kaunas, Lietuva",
    registration: "Martis Kuckailis, individuali veikla Nr. 1527221",
    note: "Dirbame oficialiai pagal individualios veiklos pažymą. Už darbą išrašoma sąskaita faktūra.",
    callNote: "Patogiau pasikalbėti? Skambinkite.",
    privacy: {
      title: "Privatumas",
      lead: "Jūsų duomenis naudojame tik atsakymui į užklausą. Slapukų nenaudojame ir jūsų neseka.",
      controllerTerm: "Kas tvarko",
      controllerBody: "Martis Kuckailis (Evolvia), individuali veikla Nr. 1527221, Kaunas, Lietuva. Klausimai ir prašymai:",
      rows: [
        {
          term: "Kokie duomenys ir kam",
          body: "Vardas, el. pašto adresas, verslo pavadinimas, jūsų žinutės tekstas ir, jei juos įrašote, telefono numeris bei dabartinės svetainės adresas. Tik tai, ką patys įrašote. Naudojame atsakyti į užklausą ir, jei to prašote, paruošti pasiūlymą.",
        },
        {
          term: "Kokiu pagrindu",
          body: "Jūsų pačių prašymu atliekami veiksmai prieš sudarant sutartį (BDAR 6 str. 1 d. b punktas).",
        },
        {
          term: "Kas dar mato",
          body: "Formą aptarnauja „Formspree“ (JAV), per jų sistemą žinutė atkeliauja į mūsų pašto dėžutę. Svetainę talpina „Vercel“. Daugiau niekam neperduodame ir niekada nepardavinėjame.",
        },
        {
          term: "Kiek saugome",
          body: "Kol vyksta susirašinėjimas ir iki 12 mėnesių po jo. Paprašius ištriname anksčiau.",
        },
        {
          term: "Jūsų teisės",
          body: "Galite susipažinti su savo duomenimis, juos ištaisyti, ištrinti arba nesutikti su tvarkymu. Užtenka parašyti mums. Jei atsakymas netenkina, galite kreiptis į Valstybinę duomenų apsaugos inspekciją (vdai.lrv.lt).",
        },
        {
          term: "Lankomumo statistika",
          body: "Matome tik tai, kiek kartų atidaryti puslapiai. Tam naudojame „Vercel Analytics“. Jis neįrašo nieko į jūsų naršyklę, nekuria jūsų profilio ir neseka jūsų kitose svetainėse. Nematome, kas jūs esate.",
        },
        {
          term: "Slapukai",
          body: "Nenaudojame nei reklamos, nei stebėjimo slapukų ir į jūsų naršyklę nieko neįrašome. Todėl ir sutikimo juostos čia nėra: nėra ko sutikti.",
        },
      ],
    },
  },
  en: {
    metaTitle: "Contact and website enquiries",
    metaDescription:
      "Get in touch with Evolvia about a website. Write a few sentences about your business: we reply within one working day, and you see your website live first.",
    crumb: "Contact",
    title: "Let's begin.",
    titleDim: "Tell us what you need.",
    lead: "A few sentences about your business are enough. We reply within one working day, then prepare a live draft. You pay only once you like the website.",
    formLabel: "Enquiry form",
    detailsTitle: "Contact",
    labels: {
      email: "Email",
      phone: "Phone",
      city: "Area",
      registration: "Business",
    },
    city: "Working with trades across the UK",
    registration: "Evolvia",
    note: "A registered business. You receive an invoice for the work.",
    /** Not shown: the English-language sites have no phone. */
    callNote: "",
    privacy: {
      title: "Privacy",
      lead: "We use your details only to reply to your enquiry. We use no cookies and nothing tracks you.",
      controllerTerm: "Who is responsible",
      controllerBody: "Martis Kuckailis (Evolvia), individual activity certificate No. 1527221, Lithuania. Questions and requests:",
      rows: [
        {
          term: "What data, and why",
          body: "Your name, email address, business name, the text of your message and, if you enter them, your phone number and current website address. Only what you type in yourself. We use it to reply to your enquiry and, if you ask for one, to prepare a quote.",
        },
        {
          term: "Legal basis",
          body: "Steps taken at your request before entering into a contract (GDPR Article 6(1)(b)).",
        },
        {
          term: "Who else sees it",
          body: "The form is run by Formspree (USA), whose system delivers the message to our inbox. The website is hosted by Vercel. We pass it to no one else and never sell it.",
        },
        {
          term: "How long we keep it",
          body: "For as long as we are corresponding, and up to 12 months after that. We delete it sooner if you ask.",
        },
        {
          term: "Your rights",
          body: "You can access, correct or delete your data, or object to its processing. Just write to us. If you are not happy with the reply, you can complain to a data protection supervisory authority. In the UK, that is the Information Commissioner's Office (ico.org.uk).",
        },
        {
          term: "Visitor statistics",
          body: "We only see how many times pages are opened. For that we use Vercel Analytics. It stores nothing in your browser, builds no profile of you and does not follow you to other websites. We cannot see who you are.",
        },
        {
          term: "Cookies",
          body: "We use no advertising or tracking cookies, and we store nothing in your browser. That is why there is no consent banner here: there is nothing to consent to.",
        },
      ],
    },
  },
  us: {
    metaTitle: "Contact and website inquiries",
    metaDescription:
      "Get in touch with Evolvia about a website. Write a few sentences about your business: we reply within one business day, and you see your website live first.",
    crumb: "Contact",
    title: "Let's begin.",
    titleDim: "Tell us what you need.",
    lead: "A few sentences about your business are enough. We reply within one business day, then prepare a live draft. You pay only once you like the website.",
    formLabel: "Inquiry form",
    detailsTitle: "Contact",
    labels: {
      email: "Email",
      phone: "Phone",
      city: "Area",
      registration: "Business",
    },
    city: "Working with contractors across the US",
    registration: "Evolvia",
    note: "You pay by card through a Stripe payment link, and you receive an invoice for the work.",
    /** Not shown: the English-language sites have no phone. */
    callNote: "",
    privacy: {
      title: "Privacy",
      lead: "We use your details only to reply to your inquiry. We use no cookies and nothing tracks you.",
      controllerTerm: "Who is responsible",
      controllerBody: "Martis Kuckailis (Evolvia), individual activity certificate No. 1527221, Lithuania. Questions and requests:",
      rows: [
        {
          term: "What data, and why",
          body: "Your name, email address, business name, the text of your message and, if you enter them, your phone number and current website address. Only what you type in yourself. We use it to reply to your inquiry and, if you ask for one, to prepare an estimate.",
        },
        {
          term: "Legal basis",
          body: "Steps taken at your request before entering into a contract (GDPR Article 6(1)(b)).",
        },
        {
          term: "Who else sees it",
          body: "The form is run by Formspree (USA), whose system delivers the message to our inbox. The website is hosted by Vercel. We pass it to no one else and never sell it.",
        },
        {
          term: "How long we keep it",
          body: "For as long as we are corresponding, and up to 12 months after that. We delete it sooner if you ask.",
        },
        {
          term: "Your rights",
          body: "You can access, correct or delete your data, or object to its processing. Just write to us. If you are not happy with the reply, you can complain to a data protection supervisory authority.",
        },
        {
          term: "Visitor statistics",
          body: "We only see how many times pages are opened. For that we use Vercel Analytics. It stores nothing in your browser, builds no profile of you and does not follow you to other websites. We cannot see who you are.",
        },
        {
          term: "Cookies",
          body: "We use no advertising or tracking cookies, and we store nothing in your browser. That is why there is no consent banner here: there is nothing to consent to.",
        },
      ],
    },
  },
} as const;

export type ContactCopy = (typeof contact)["lt"] | (typeof contact)["en"] | (typeof contact)["us"];
