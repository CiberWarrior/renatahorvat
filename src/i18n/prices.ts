import type { Locale } from './config';

/** Offer identifiers shared with the quiz presets. */
export type QuizNeed = 'one-page' | 'small-site' | 'custom' | 'existing' | 'automation';

export interface PricesContent {
  title: string;
  description: string;
  keywords: string;
  eyebrow: string;
  heading: string;
  intro: string;
  faqHeading: string;
  faq: [string, string][];
  choicesLabel: string;
  choices: { id: string; title: string; text: string }[];
  from: string;
  quote: string;
  messages: Record<QuizNeed, string>;
  includesLabel: string;
  newHeading: string;
  newIntro: string;
  packages: { name: string; price: string; for: string; includes: string[]; need: QuizNeed }[];
  custom: { eyebrow: string; name: string; text: string; button: string };
  notes: string[];
  existingHeading: string;
  existingIntro: string;
  existing: { name: string; text: string; need: QuizNeed }[];
  otherHeading: string;
  otherIntro: string;
  servicesLink: string;
  adNote: string;
  afterHeading: string;
  afterText: string;
  afterLaunch: string[];
  ctaHeading: string;
  ctaText: string;
  ctaContact: string;
}

const en: PricesContent = {
  title: 'Website design for science, societies and small businesses | Renata Horvat',
  description:
    'Website design for research projects, scientific societies and small businesses in Zagreb, from €500. Request a quote after a short conversation.',
  keywords:
    'academic website design, scientific society website, conference website design, digital textbook, research project website, small business website Zagreb, sole trader website Croatia, website quote Zagreb, web design for scientists',
  eyebrow: 'Pricing',
  heading: 'Website packages and custom quotes',
  intro:
    'A one-page website starts at €500. A site with several pages starts at €1,000. For anything else, let’s talk about what you need and I’ll put together a quote.',
  faqHeading: 'Frequently asked questions',
  faq: [
    ['What should I send you to get started?', 'A few lines about your audience and what you want visitors to do are enough. If you have a website, send me the link.'],
    ['How do I choose between the two packages?', 'A single page works well for a short introduction and contact details. If visitors need to explore services, news or events, separate pages make it easier to find their way around.'],
    ['When will I know the final price?', 'Once we agree on the content and features, I’ll send you a written quote with the scope, price and timeline.'],
    ['Can I ask you to improve my existing site?', 'Yes. Send me the link and tell me what gets in the way. We can focus on a specific issue or automate a task you repeat often.'],
  ],
  choicesLabel: 'What do you need?',
  choices: [
    { id: 'new', title: 'A new website', text: 'For a business, a research project or a personal portfolio.' },
    { id: 'existing', title: 'Improvements and automation', text: 'Site reviews, bookings, chatbots and integrations.' },
    { id: 'other', title: 'Something else', text: 'Online shops, custom apps, digital collections, conference tools, textbooks, design and advertising.' },
  ],
  from: 'from ',
  quote: 'Request a quote',
  messages: {
    'one-page': 'I’d like a quote for a one-page website.',
    'small-site': 'I’d like a quote for a multi-page website.',
    existing: 'I’d like a review of my current website.',
    automation: 'I’d like to automate a routine task in my business.',
    custom: 'I’d like a custom quote for my project.',
  },
  includesLabel: 'Included',
  newHeading: 'A new website',
  newIntro: 'Choose the package closest to your project. We can adjust it when we talk.',
  packages: [
    {
      name: 'One-page website',
      price: '€500',
      for: 'A short introduction to your business or project, with a way for people to get in touch.',
      includes: [
        'A focused page with your key information',
        'Contact form',
        'Your logo on the page',
        'Connection to your existing domain',
      ],
      need: 'one-page',
    },
    {
      name: 'Multi-page website',
      price: '€1,000',
      for: 'For businesses and societies that need separate pages for services, projects or news.',
      includes: [
        'Everything in the smaller package',
        'Several pages for content and services',
        'News and events, if you need them',
      ],
      need: 'small-site',
    },
  ],
  custom: {
    eyebrow: 'Bespoke projects',
    name: 'Not sure where to start?',
    text: 'Let’s narrow it down with four quick questions.',
    button: 'Take the quiz',
  },
  notes: [
    'Scope, price and deadlines are agreed for each project and confirmed in a written quotation or contract.',
    'Work outside the package scope is quoted separately.',
    'All prices are stated in euros. The business is not registered for VAT and does not charge VAT.',
  ],
  existingHeading: 'What would you like to improve?',
  existingIntro: 'The cost depends on the work involved and the tools you’d like to connect.',
  existing: [
    {
      name: 'Website review and improvements',
      text: "Send me a link and tell me what’s getting in the way. I can review your site and make the changes too, if you’d like.",
      need: 'existing',
    },
    {
      name: 'Automating a routine task',
      text: 'Tell me how you handle bookings, orders or enquiries today. Some tools may require a separate subscription.',
      need: 'automation',
    },
  ],
  otherHeading: 'Custom quotes',
  servicesLink: 'Explore services and examples',
  otherIntro: 'Send me a short description of your project and your ideal deadline. For an online shop, include how many products you sell and how you handle payments and delivery.',
  adNote: 'Advertising spend is separate from design and campaign management fees and is agreed before work begins.',
  afterHeading: 'After launch',
  afterText: 'One-off help and ongoing maintenance are both optional and priced separately.',
  afterLaunch: [
    'Content and software updates',
    'Help with hosting and domain names',
    'Design-only work for teams that already have a developer',
  ],
  ctaHeading: 'Not sure which option is right for you?',
  ctaText: 'Take the quiz or send me a message. I’ll suggest a way forward, with no obligation.',
  ctaContact: 'Send a message',
};

const hr: PricesContent = {
  title: 'Cjenik izrade web-stranica i ponude po mjeri | Renata Horvat',
  description:
    'Izrada web-stranica za istraživačke projekte, znanstvena društva i male tvrtke u Zagrebu, od 500 €. Zatražite ponudu nakon kratkog razgovora.',
  keywords:
    'izrada web-stranica Zagreb, akademska web-stranica, web-stranica znanstvenog društva, web-stranica konferencije, e-udžbenik, web-stranica istraživačkog projekta, web-stranica za obrt, web dizajn za znanstvenike, cijena izrade web-stranice Zagreb',
  eyebrow: 'Cjenik',
  heading: 'Paketi i ponude po mjeri',
  intro:
    'Izrada jednostraničnog weba počinje od 500 €, a weba s više podstranica od 1.000 €. Za ostale projekte pripremam ponudu nakon razgovora.',
  faqHeading: 'Česta pitanja',
  faq: [
    ['Što vam trebam poslati za početak?', 'Dovoljno je nekoliko rečenica o tome kome se obraćate i što želite da posjetitelji učine na stranici. Ako već imate web-stranicu, pošaljite mi poveznicu.'],
    ['Kako odabrati paket?', 'Za kratko predstavljanje i kontakt obično je dovoljna jedna stranica. Ako objavljujete novosti, najave događanja ili opise više usluga, posjetitelji će se lakše snaći na zasebnim podstranicama.'],
    ['Kada ću znati konačnu cijenu?', 'Kad dogovorimo sadržaj i funkcionalnosti, šaljem vam pisanu ponudu s opisom posla, cijenom i rokovima.'],
    ['Možete li doraditi postojeću stranicu?', 'Da. Pošaljite mi poveznicu i opišite što vam otežava rad. Možemo se posvetiti jednom problemu ili automatizirati zadatak koji često ponavljate.'],
  ],
  choicesLabel: 'Što vam treba?',
  choices: [
    { id: 'new', title: 'Nova web-stranica', text: 'Za projekt, društvo, obrt ili fizičku osobu, od 500 €.' },
    { id: 'existing', title: 'Dorada ili automatizacija', text: 'Analiza weba, rezervacije, chatbot ili povezivanje alata.' },
    { id: 'other', title: 'Ponuda po mjeri', text: 'Web-trgovine, aplikacije po mjeri, digitalne zbirke, alati za konferencije, udžbenici, dizajn i oglasi.' },
  ],
  from: 'od ',
  quote: 'Zatražite ponudu',
  messages: {
    'one-page': 'Molim ponudu za izradu jednostranične web-stranice.',
    'small-site': 'Molim ponudu za izradu web-stranice s više podstranica.',
    existing: 'Zanima me analiza postojeće web stranice.',
    automation: 'Zanima me automatizacija jednog poslovnog procesa.',
    custom: 'Molim ponudu po mjeri za svoj projekt.',
  },
  includesLabel: 'Uključuje',
  newHeading: 'Nova web-stranica',
  newIntro: 'Odaberite paket koji je najbliži vašem projektu. Prilagodit ćemo ga u razgovoru.',
  packages: [
    {
      name: 'Jednostranični web',
      price: '500 €',
      for: 'Za obrt, mali projekt ili osobni portfolio s osnovnim informacijama i kontaktom.',
      includes: [
        'Jedna stranica s ključnim informacijama',
        'Kontaktni obrazac',
        'Postavljanje vašeg logotipa',
        'Povezivanje s vašom postojećom domenom',
      ],
      need: 'one-page',
    },
    {
      name: 'Web s više podstranica',
      price: '1.000 €',
      for: 'Za tvrtke, društva i udruge koje žele zasebno predstaviti usluge, projekte i novosti.',
      includes: [
        'Sve iz manjeg paketa',
        'Više stranica za sadržaj i usluge',
        'Novosti i događanja, ako ih treba',
      ],
      need: 'small-site',
    },
  ],
  custom: {
    eyebrow: 'Po mjeri',
    name: 'Imate ideju, ali niste sigurni kako je ostvariti?',
    text: 'Krenimo od četiri kratka pitanja.',
    button: 'Otvorite kviz',
  },
  notes: [
    'Opseg, cijena i rokovi dogovaraju se za svaki projekt te potvrđuju pisanom ponudom ili ugovorom.',
    'Za rad izvan opsega paketa izrađuje se zasebna ponuda.',
    'Sve cijene izražene su u eurima. Obrt nije u sustavu PDV-a te se PDV ne obračunava.',
  ],
  existingHeading: 'Što želite poboljšati?',
  existingIntro: 'Za ove usluge cijenu određujem prema opsegu posla i alatima koje trebamo povezati.',
  existing: [
    {
      name: 'Analiza i dorada web-stranice',
      text: 'Pošaljite mi poveznicu i opišite što želite poboljšati. Možete zatražiti samo analizu ili dogovoriti i izvedbu.',
      need: 'existing',
    },
    {
      name: 'Automatizacija jednog rutinskog zadatka',
      text: 'Za rezervacije, chatbot ili obradu upita opišite mi kako sada radite. Na ukupni trošak mogu utjecati i pretplate na odabrane alate.',
      need: 'automation',
    },
  ],
  otherHeading: 'Ponuda po mjeri',
  servicesLink: 'Istražite usluge i primjere',
  otherIntro: 'Pošaljite mi kratak opis projekta i željeni rok. Za web-trgovinu navedite i broj proizvoda te načine plaćanja i dostave.',
  adNote: 'Budžet za oglase dogovaramo zasebno od naknade za dizajn i vođenje kampanje.',
  afterHeading: 'Nakon objave',
  afterText: 'Po potrebi možete ugovoriti jednokratnu pomoć ili redovito održavanje. Obje se usluge naplaćuju zasebno.',
  afterLaunch: [
    'Ažuriranje sadržaja i softvera',
    'Pomoć s hostingom i domenama',
    'Dizajnerska podrška vašem razvojnom timu',
  ],
  ctaHeading: 'Niste sigurni koja je opcija prava za vas?',
  ctaText: 'Riješite kratki kviz ili mi pošaljite poruku. Javit ću vam se s prijedlogom, bez obveze.',
  ctaContact: 'Pošaljite poruku',
};

export const pricesContent: Record<Locale, PricesContent> = { en, hr };
