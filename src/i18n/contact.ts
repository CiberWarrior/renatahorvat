import type { Locale } from './config';

// Messages used by the form script in the browser (passed to it through a data attribute)
export interface ContactScriptMessages {
  nameRequired: string;
  nameShort: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageShort: string;
  messageLong: string;
  gdprRequired: string;
  sendFailed: string;
  tryAgain: string;
  /** English shows the message returned by the server; other languages show their own text */
  useServerMessage: boolean;
}

export interface ContactContent {
  title: string;
  description: string;
  keywords: string;
  schemaName: string;
  schemaJobTitle: string;
  eyebrow: string;
  heading: string;
  intro: string;
  formLabel: string;
  successTitle: string;
  successText: string;
  errorTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  typeLabel: string;
  optional: string;
  /** The selected label is included in the enquiry. */
  types: { label: string }[];
  messageLabel: string;
  messagePlaceholder: string;
  consentBefore: string;
  consentLink: string;
  consentAfter: string;
  submit: string;
  sending: string;
  directHeading: string;
  whatsapp: string;
  email: string;
  firstHeading: string;
  quizAsideHeading: string;
  quizAsideText: string;
  firstText: string;
  quiz: {
    title: string;
    description: string;
    heading: string;
    intro: string;
    submit: string;
    step: string;
    back: string;
    detailsHeading: string;
    detailsIntro: string;
    detailsProgress: string;
    summaryTitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    websiteLabel: string;
    websitePlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    summaryHeading: string;
    questions: {
      id: string;
      question: string;
      /** `need` matches a direct ?need= quiz link, which preselects that answer. */
      answers: { label: string; projectType?: string; need?: string; presetOnly?: boolean; goals?: readonly string[] }[];
    }[];
  };
  script: ContactScriptMessages;
}

const enNeeds = [
  {need:'web', label:'A new or existing website', projectType:'Website', goals:['Build a one-page site','Build a site with several pages','Review my current site','Redesign or improve my site']},
  {need:'apps', label:'Custom web apps and digital collections', projectType:'Web application', goals:['Build a custom web app','Publish a digital collection','Make a database searchable']},
  {need:'shop', label:'Online shop', projectType:'Online shop', goals:['Start selling online','Make checkout easier','Connect payments and delivery']},
  {need:'automation', label:'Bookings, chatbots and automation', projectType:'Automation', goals:['Take bookings and send reminders','Answer common questions with a chatbot','Connect orders and delivery','Handle enquiries or registrations']},
  {need:'conference', label:'Conference websites and management tools', projectType:'Conference or event', goals:['Build a conference website','Manage registrations and fees','Track abstracts and reviews','Arrange a MeetFlow demo']},
  {need:'learning', label:'Digital textbook', projectType:'Digital textbook', goals:['Publish a textbook online','Create interactive exercises','Illustrate teaching materials']},
  {need:'design', label:'Graphic design and illustration', projectType:'Design', goals:['Create a visual identity','Design promotional materials','Create illustrations or infographics']},
  {need:'ads', label:'Advertising and social media', projectType:'Advertising', goals:['Launch an ad campaign','Manage social media accounts','Attract more enquiries']},
  {need:'unsure', label:'Something else or I’m not sure', projectType:'Not sure yet'},
];
const enPresets = [
  {need:'one-page',label:'One-page website',projectType:'Website'},
  {need:'small-site',label:'Multi-page website',projectType:'Website'},
  {need:'existing',label:'Website review or redesign',projectType:'Website',goals:['Find out what needs improving','Make navigation easier','Speed up my site','Refresh the design and content']},
  {need:'booking',label:'Appointment booking',projectType:'Bookings',goals:['Show available times','Let clients book and reschedule','Coordinate staff calendars','Send confirmations and reminders']},
  {need:'chatbot',label:'Chatbot for common questions',projectType:'Chatbot',goals:['Answer questions after hours','Help people choose a service','Guide clients to online booking','Pass complex enquiries to my team']},
  {need:'custom',label:'Bespoke project',projectType:'Other'},
].map(answer => ({ ...answer, presetOnly: true }));

const en: ContactContent = {
  title: 'Contact – Website Design Zagreb | Renata Horvat',
  description:
    'Website design in Zagreb: get in touch with an idea or a question about a website, design, illustration, advertising or social media.',
  keywords:
    'contact Renata Horvat, web designer Zagreb, web design Croatia, conference website, society website, university website, small business website, graphic designer Zagreb, Renata Horvat',
  schemaName: 'Contact Renata Horvat',
  schemaJobTitle: 'Web & Graphic Designer',
  eyebrow: 'Contact',
  heading: 'What’s on your mind?',
  intro:
    'A few lines are enough. Tell me what you have in mind, what you need or where you’re stuck. I’ll read your message and reply by email with a suggested next step.',
  formLabel: 'Contact form',
  successTitle: 'Message sent',
  successText: "Thanks for getting in touch. I’ll read through your message and get back to you by email.",
  errorTitle: "The message wasn't sent",
  nameLabel: 'Your name',
  namePlaceholder: 'Full name',
  emailLabel: 'Email',
  emailPlaceholder: 'your.email@example.com',
  typeLabel: 'What are you interested in?',
  optional: '(optional)',
  types: enNeeds,
  messageLabel: 'Message',
  messagePlaceholder: "Tell me what you're thinking about, even if it's just an idea.",
  consentBefore: 'I have read the ',
  consentLink: 'Privacy Policy',
  consentAfter:
    '. Your details are used to respond to your enquiry, as explained in the policy. ',
  submit: 'Send message',
  sending: 'Sending…',
  directHeading: 'Prefer to contact me directly?',
  whatsapp: 'Message me on WhatsApp',
  email: 'Email',
  firstHeading: 'Let’s have a chat.',
  quizAsideHeading: 'Not sure what to write?',
  quizAsideText: 'Try the quiz. Four short questions will help you outline your project.',
  firstText: 'No strings attached.',
  quiz: {
    title: 'Project quiz | Renata Horvat',
    description: 'Answer four quick questions, then check your answers before sending them to me.',
    heading: 'Got an idea?\nLet’s shape it together.',
    intro: 'Answer four quick questions, then check your answers before sending them to me.',
    submit: 'Send answers',
    step: 'Question {current} of {total}',
    back: 'Back',
    detailsHeading: 'How can I reach you?',
    detailsIntro: 'Check your answers, then add your name and email address.',
    detailsProgress: 'Last step',
    summaryTitle: 'Your answers',
    phoneLabel: 'Phone number',
    phonePlaceholder: '091 234 5678',
    websiteLabel: 'Current website',
    websitePlaceholder: 'https://',
    noteLabel: 'Anything else?',
    notePlaceholder: 'Please leave out any personal details about your clients.',
    summaryHeading: 'Quiz',
    questions: [
      {
        id: 'need',
        question: 'What do you need?',
        answers: [...enNeeds, ...enPresets],
      },
      {
        id: 'audience',
        question: 'Who is the project for?',
        answers: [
          { label: 'A salon or studio' },
          { label: 'A clinic or dental practice' },
          { label: 'A business or sole trader' },
          { label: 'Conference organisers' },
          { label: 'A research team' },
          { label: 'A university or college' },
          { label: 'A society or association' },
          { label: 'Myself or someone else' },
        ],
      },
      {
        id: 'goal',
        question: 'What do you want to achieve?',
        answers: [
          { label: 'Showcase my work or services' },
          { label: 'Get more enquiries' },
          { label: 'Take orders or bookings' },
          { label: 'Simplify a recurring task' },
          { label: 'Something else' },
        ],
      },
      {
        id: 'start',
        question: 'When would you like to start?',
        answers: [
          { label: 'As soon as possible' },
          { label: 'In the next month' },
          { label: 'In a few months' },
          { label: 'I’m just exploring my options' },
        ],
      },
    ],
  },
  script: {
    nameRequired: 'Please enter your name.',
    nameShort: 'Your name must be at least 2 characters long.',
    emailRequired: 'Please enter your email address.',
    emailInvalid: 'Please enter a valid email address (e.g., example@domain.com).',
    messageRequired: 'Please enter a message.',
    messageShort: 'Your message must be at least 10 characters long.',
    messageLong: 'Please shorten your message to fit the character limit shown.',
    gdprRequired: 'Please confirm that you have read the Privacy Policy before submitting this form.',
    sendFailed: 'Your message could not be sent. Please try again.',
    tryAgain: 'Please try again or email me at screatives.info@gmail.com.',
    useServerMessage: true,
  },
};


// Broad choices for direct visits. Package and example links retain the specific request.
const hrNeeds = [
  { need: 'web', label: 'Nova ili postojeća web-stranica', projectType: 'Website', goals: ['Izraditi jednostranični web', 'Izraditi web s više podstranica', 'Analizirati postojeću stranicu', 'Redizajnirati ili doraditi stranicu'] },
  { need: 'apps', label: 'Web-aplikacije po mjeri i digitalne zbirke', projectType: 'Web application', goals: ['Izraditi web-aplikaciju po mjeri', 'Objaviti digitalnu zbirku', 'Omogućiti pretraživanje baze podataka'] },
  { need: 'shop', label: 'Web-trgovina', projectType: 'Online shop', goals: ['Pokrenuti prodaju', 'Olakšati kupnju', 'Povezati plaćanje i dostavu'] },
  { need: 'automation', label: 'Rezervacije, chatbot i automatizacija', projectType: 'Automation', goals: ['Uvesti rezervacije i podsjetnike', 'Postaviti chatbot za česta pitanja', 'Povezati narudžbe i dostavu', 'Automatizirati prijave ili obradu upita'] },
  { need: 'conference', label: 'Web-stranice i alati za konferencije', projectType: 'Conference or event', goals: ['Izraditi web-stranicu konferencije', 'Organizirati prijave i kotizacije', 'Pratiti sažetke i recenzije', 'Dogovoriti prezentaciju platforme MeetFlow'] },
  { need: 'learning', label: 'E-udžbenik', projectType: 'Digital textbook', goals: ['Objaviti udžbenik na internetu', 'Izraditi interaktivne vježbe', 'Ilustrirati nastavno gradivo'] },
  { need: 'design', label: 'Grafički dizajn i ilustracije', projectType: 'Design', goals: ['Osmisliti vizualni identitet', 'Pripremiti promotivne materijale', 'Izraditi ilustracije ili infografike'] },
  { need: 'ads', label: 'Oglasi i društvene mreže', projectType: 'Advertising', goals: ['Pokrenuti oglasnu kampanju', 'Urediti i voditi profile', 'Privući više upita'] },
  { need: 'unsure', label: 'Nešto drugo ili trebam savjet', projectType: 'Not sure yet' },
];

const hrPresets = [
  { need: 'one-page', label: 'Jednostranični web', projectType: 'Website' },
  { need: 'small-site', label: 'Web s više podstranica', projectType: 'Website' },
  { need: 'existing', label: 'Analiza ili dorada weba', projectType: 'Website', goals: ['Provjeriti što treba poboljšati', 'Olakšati snalaženje na stranici', 'Ubrzati učitavanje', 'Osvježiti dizajn i sadržaj'] },
  { need: 'booking', label: 'Rezervacije termina', projectType: 'Bookings', goals: ['Prikazati slobodne termine', 'Omogućiti rezervaciju i promjenu termina', 'Uskladiti rasporede zaposlenika', 'Slati potvrde i podsjetnike'] },
  { need: 'chatbot', label: 'Chatbot za česta pitanja', projectType: 'Chatbot', goals: ['Odgovarati izvan radnog vremena', 'Pomoći pri odabiru usluge', 'Usmjeriti klijente na rezervaciju', 'Proslijediti složene upite timu'] },
  { need: 'custom', label: 'Projekt po mjeri', projectType: 'Other' },
].map(answer => ({ ...answer, presetOnly: true }));

const hr: ContactContent = {
  title: 'Kontakt – izrada web-stranica | Renata Horvat',
  description:
    'Javite mi se za izradu web-stranice, dizajn, oglašavanje, rezervacije termina ili automatizaciju poslovanja.',
  keywords:
    'kontakt Renata Horvat, web dizajnerica Zagreb, web dizajn Hrvatska, web-stranica za konferenciju, web-stranica za društvo, web-stranica za sveučilište, web-stranica za malu tvrtku, grafički dizajner Zagreb, Renata Horvat',
  schemaName: 'Kontaktirajte Renatu Horvat',
  schemaJobTitle: 'Web i grafička dizajnerica',
  eyebrow: 'Kontakt',
  heading: 'Što imate na umu?',
  intro:
    'Ne treba vam detaljan opis projekta. Napišite mi što zamišljate, što vam treba ili oko čega se još dvoumite. Pročitat ću vaš upit i javiti vam se e-poštom s prijedlogom sljedećeg koraka.',
  formLabel: 'Kontaktni obrazac',
  successTitle: 'Poruka je poslana',
  successText: 'Hvala na povjerenju! Pregledat ću vaš upit i javiti vam se e-poštom s prijedlogom sljedećeg koraka.',
  errorTitle: 'Poruka nije poslana',
  nameLabel: 'Vaše ime',
  namePlaceholder: 'Ime i prezime',
  emailLabel: 'E-pošta',
  emailPlaceholder: 'vasa.eposta@primjer.com',
  typeLabel: 'Što vas zanima?',
  optional: '(neobavezno)',
  types: hrNeeds,
  messageLabel: 'Poruka',
  messagePlaceholder: 'Ukratko opišite projekt. Izostavite osobne podatke svojih klijenata.',
  consentBefore: 'Slažem se s obradom podataka prema ',
  consentLink: 'Politici privatnosti',
  consentAfter:
    '. Podaci se koriste samo za odgovor na vaš upit. ',
  submit: 'Pošaljite poruku',
  sending: 'Šaljem…',
  directHeading: 'Radije biste me kontaktirali izravno?',
  whatsapp: 'Pošaljite mi poruku na WhatsAppu',
  email: 'E-pošta',
  firstHeading: 'Čujemo se?',
  quizAsideHeading: 'Ne znate što napisati?',
  quizAsideText: 'Kviz će vam pomoći da u četiri kratka odgovora opišete svoju ideju.',
  firstText: 'Prvi je razgovor bez obveze.',
  quiz: {
    title: 'Kviz o projektu | Renata Horvat',
    description: 'Četiri kratka pitanja pomoći će vam da izdvojite što vam je važno. Na kraju možete pregledati odgovore i poslati mi upit.',
    heading: 'Imate ideju? Dajmo joj smjer.',
    intro: 'Četiri kratka pitanja pomoći će vam da izdvojite što vam je važno. Na kraju možete pregledati odgovore i poslati mi upit.',
    submit: 'Pošaljite odgovore',
    step: 'Pitanje {current} od {total}',
    back: 'Natrag',
    detailsHeading: 'Kako vam se mogu javiti?',
    detailsIntro: 'Provjerite odgovore i dodajte svoje ime i adresu e-pošte.',
    detailsProgress: 'Zadnji korak',
    summaryTitle: 'Vaši odgovori',
    phoneLabel: 'Broj mobitela',
    phonePlaceholder: '091 234 5678',
    websiteLabel: 'Postojeća web-stranica',
    websitePlaceholder: 'https://',
    noteLabel: 'Želite li dodati još nešto?',
    notePlaceholder: 'Opišite zadatak bez osobnih podataka svojih klijenata.',
    summaryHeading: 'Kviz',
    questions: [
      {
        id: 'need',
        question: 'Što vam treba?',
        answers: [...hrNeeds, ...hrPresets],
      },
      {
        id: 'audience',
        question: 'Kome je projekt namijenjen?',
        answers: [
          { label: 'Salonu ili studiju' },
          { label: 'Ordinaciji ili poliklinici' },
          { label: 'Tvrtki ili obrtu' },
          { label: 'Organizatorima konferencije' },
          { label: 'Istraživačkom timu' },
          { label: 'Fakultetu ili drugoj ustanovi' },
          { label: 'Društvu ili udruzi' },
          { label: 'Meni ili nekome drugom' },
        ],
      },
      {
        id: 'goal',
        question: 'Što biste prvo željeli postići?',
        answers: [
          { label: 'Predstaviti svoj rad ili ponudu' },
          { label: 'Primati upite' },
          { label: 'Omogućiti narudžbe ili rezervacije' },
          { label: 'Pojednostavniti svakodnevni posao' },
          { label: 'Nešto drugo' },
        ],
      },
      {
        id: 'start',
        question: 'Kada biste željeli započeti?',
        answers: [
          { label: 'Što prije' },
          { label: 'U sljedećih mjesec dana' },
          { label: 'Za nekoliko mjeseci' },
          { label: 'Zasad istražujem mogućnosti' },
        ],
      },
    ],
  },
  script: {
    nameRequired: 'Unesite svoje ime.',
    nameShort: 'Ime mora imati najmanje 2 znaka.',
    emailRequired: 'Unesite svoju adresu e-pošte.',
    emailInvalid: 'Unesite ispravnu adresu e-pošte (npr. primjer@domena.com).',
    messageRequired: 'Unesite poruku.',
    messageShort: 'Poruka mora imati najmanje 10 znakova.',
    messageLong: 'Skratite poruku prema brojaču znakova.',
    gdprRequired: 'Prije slanja potvrdite da ste pročitali Politiku privatnosti.',
    sendFailed: 'Poruku nije bilo moguće poslati. Pokušajte ponovno.',
    tryAgain: 'Pokušajte ponovno ili mi pišite na screatives.info@gmail.com.',
    useServerMessage: false,
  },
};

export const contactContent: Record<Locale, ContactContent> = { en, hr };
