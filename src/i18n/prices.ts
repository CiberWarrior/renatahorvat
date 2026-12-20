import type { Locale } from './config';

/** Quiz answer id for each offer; the quiz opens with that answer already chosen (see QuizPage.astro). */
export type QuizNeed = 'one-page' | 'small-site' | 'custom' | 'existing' | 'automation';

/** Small line icons for the other services, drawn in PricesPage.astro. */
export type ServiceIcon = 'conference' | 'book' | 'chart' | 'pen' | 'megaphone' | 'chat';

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
  other: { name: string; text: string; also?: string; icon: ServiceIcon }[];
  adNote: string;
  afterHeading: string;
  afterText: string;
  afterLaunch: string[];
  stepsHeading: string;
  steps: { title: string; text: string }[];
  ctaHeading: string;
  ctaText: string;
  ctaContact: string;
}

const en: PricesContent = {
  title: 'Website design for science, societies and small businesses | Renata Horvat',
  description:
    'Website design for research projects, scientific societies and small businesses in Zagreb, from €500. Ask for a quote after a short conversation.',
  keywords:
    'academic website design, scientific society website, conference website design, e-learning website, research project website, small business website Zagreb, sole trader website Croatia, website quote Zagreb, web design for scientists',
  eyebrow: 'Pricing',
  heading: 'Website design packages',
  intro:
    'Clear packages for research projects, societies and small businesses. The price is a starting point — we agree the exact scope after a short conversation, with no obligation.',
  faqHeading: 'Frequently asked questions',
  faq: [
    ['What should I send you to get started?', 'A few lines about your audience and what you want visitors to do are enough. If you have a website, send me the link.'],
    ['How do I choose between the two packages?', 'A single page works well for a short introduction and contact details. If visitors need to explore services, news or events, separate pages make it easier to find their way around.'],
    ['When will I know the final price?', 'Once we agree on the content and features, I’ll send you a written quote with the scope, price and timeline.'],
    ['Can I ask you to improve my existing site?', 'Yes. Send me the link and tell me what gets in the way. We can focus on a specific issue or automate a task you repeat often.'],
  ],
  choicesLabel: 'What do you need?',
  choices: [
    { id: 'new', title: 'A new website', text: 'For a project, a society, a trade or an individual, from €500.' },
    { id: 'existing', title: 'I already have a website', text: 'Optimisation or automating one process.' },
    { id: 'other', title: 'Something else', text: 'Conference, e-learning, design, advertising.' },
  ],
  from: 'from ',
  quote: 'Ask for a quote',
  includesLabel: 'Included',
  newHeading: 'A new website',
  newIntro: 'Choose the package closest to your project. We can adjust it when we talk.',
  packages: [
    {
      name: 'Website for a project or trade',
      price: '€500',
      for: 'A research project, a sole trader, a small business or an individual who needs a clear online presence.',
      includes: [
        'A focused page with your key information',
        'Contact form',
        'Placing your logo',
        'Connecting your own domain',
      ],
      need: 'one-page',
    },
    {
      name: 'Website for societies and associations',
      price: '€1,000',
      for: 'A scientific society, an association or an organisation with several services and sections.',
      includes: [
        'Everything in the smaller package',
        'Several pages for content and services',
        'News and events, if you need them',
      ],
      need: 'small-site',
    },
  ],
  custom: {
    eyebrow: 'Made to measure',
    name: 'Have an idea but not sure how to make it real?',
    text: 'Tell me about it and we will go through it together, question by question, until it is clear what needs to be built.',
    button: 'Tell me your idea',
  },
  notes: [
    'Scope, price and deadlines are agreed for each project and confirmed in a written quotation or contract.',
    'Work outside the package scope is quoted separately.',
    'All prices are stated in euros. The business is not registered for VAT and does not charge VAT.',
  ],
  existingHeading: 'Do you already have a website?',
  existingIntro: 'I will look at what you have and send you a quote after we talk.',
  existing: [
    {
      name: 'Optimising a site you already have',
      text: "Your site becomes clearer, faster and easier to find in search engines. I don't promise the top spot on Google.",
      need: 'existing',
    },
    {
      name: 'Automating one process',
      text: 'One job you keep copying by hand, such as an application or an enquiry, arrives in your inbox or a spreadsheet automatically.',
      need: 'automation',
    },
  ],
  otherHeading: 'Other services',
  otherIntro: 'After an introductory meeting I will send you a quote tailored to your project.',
  other: [
    {
      name: 'Conference & congress websites',
      text: 'Programme, speakers, registration and abstract submission.',
      icon: 'conference',
    },
    {
      name: 'E-textbooks & e-learning',
      text: 'Online course material with clear navigation, quizzes and diagrams.',
      icon: 'book',
    },
    {
      name: 'Scientific figures & infographics',
      text: 'Diagrams for papers, posters, lectures and textbooks.',
      icon: 'chart',
    },
    {
      name: 'Graphic design & illustration',
      text: 'Illustration and ad design, promotional material for your organisation or company.',
      icon: 'pen',
      also: 'Logo design.',
    },
    {
      name: 'Digital advertising',
      text: 'Ad design and campaign management for Facebook and Google Ads.',
      icon: 'megaphone',
    },
    {
      name: 'Social media management',
      text: 'Day-to-day management of your social media accounts.',
      icon: 'chat',
    },
  ],
  adNote: 'Advertising spend is separate from design and campaign management fees and is agreed before work begins.',
  afterHeading: 'After launch',
  afterText: 'Support is agreed and priced separately, either as a one-off service or as ongoing maintenance. Maintenance is optional.',
  afterLaunch: [
    'Content and software updates',
    'Help with hosting and domain names',
    'Design-only work for teams that already have a developer',
  ],
  stepsHeading: 'How do you get a quote?',
  steps: [
    {
      title: 'Initial conversation',
      text: 'We talk through what you need. You do not need a detailed brief, and there is no obligation to proceed.',
    },
    {
      title: 'Quote',
      text: 'After we talk, I prepare a quote for your project so you can decide and plan your budget more easily.',
    },
    {
      title: 'Build and launch',
      text: 'I build the website and publish it once you have approved it.',
    },
  ],
  ctaHeading: 'Not sure which option is right for you?',
  ctaText: 'Take the short quiz or send me a message. I will get back to you with a suggestion, with no obligation.',
  ctaContact: 'Send a message',
};

const hr: PricesContent = {
  title: 'Izrada web stranica za znanost, društva i obrte | Renata Horvat',
  description:
    'Izrada web stranica za istraživačke projekte, znanstvena društva i male tvrtke u Zagrebu, od 500 €. Zatražite ponudu nakon kratkog razgovora.',
  keywords:
    'izrada web stranica Zagreb, akademska web stranica, web stranica znanstvenog društva, web stranica konferencije, e-učenje, web stranica istraživačkog projekta, web stranica za obrt, web dizajn za znanstvenike, cijena izrade web stranice Zagreb',
  eyebrow: 'Cjenik',
  heading: 'Izrada web stranica — paketi i ponude',
  intro:
    'Paketi vam pomažu procijeniti budžet. Nakon kratkog razgovora o sadržaju i funkcionalnostima pripremam ponudu za vaš projekt.',
  faqHeading: 'Česta pitanja',
  faq: [
    ['Što vam trebam poslati za početak?', 'Dovoljno je nekoliko rečenica o tome kome se obraćate i što želite da posjetitelji učine na stranici. Ako već imate web stranicu, pošaljite mi poveznicu.'],
    ['Kako odabrati paket?', 'Za kratko predstavljanje i kontakt obično je dovoljna jedna stranica. Ako objavljujete novosti, najave događanja ili opise više usluga, posjetitelji će se lakše snaći na zasebnim podstranicama.'],
    ['Kada ću znati konačnu cijenu?', 'Kad dogovorimo sadržaj i funkcionalnosti, šaljem vam pisanu ponudu s opisom posla, cijenom i rokovima.'],
    ['Možete li doraditi postojeću stranicu?', 'Da. Pošaljite mi poveznicu i opišite što vam otežava rad. Možemo se posvetiti jednom problemu ili automatizirati zadatak koji često ponavljate.'],
  ],
  choicesLabel: 'Što vam treba?',
  choices: [
    { id: 'new', title: 'Nova web stranica', text: 'Za projekt, društvo, obrt ili fizičku osobu, od 500 €.' },
    { id: 'existing', title: 'Već imam web stranicu', text: 'Optimizacija ili automatizacija jednog procesa.' },
    { id: 'other', title: 'Nešto drugo', text: 'Konferencija, e-učenje, dizajn, oglašavanje.' },
  ],
  from: 'od ',
  quote: 'Zatražite ponudu',
  includesLabel: 'Uključuje',
  newHeading: 'Nova web stranica',
  newIntro: 'Odaberite paket koji je najbliži vašem projektu. Prilagodit ćemo ga u razgovoru.',
  packages: [
    {
      name: 'Web stranica za projekt ili obrt',
      price: '500 €',
      for: 'Istraživački projekt, obrt, mala tvrtka ili fizička osoba kojima treba jasan nastup online.',
      includes: [
        'Jedna stranica s ključnim informacijama',
        'Kontaktni obrazac',
        'Postavljanje vašeg logotipa',
        'Povezivanje vlastite domene',
      ],
      need: 'one-page',
    },
    {
      name: 'Web stranica za društva i udruge',
      price: '1.000 €',
      for: 'Znanstveno društvo, udruga ili organizacija s više usluga i sadržaja.',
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
    text: 'Ispričajte mi je i proći ćemo je zajedno, pitanje po pitanje, dok ne bude jasno što treba napraviti.',
    button: 'Ispričajte mi ideju',
  },
  notes: [
    'Opseg, cijena i rokovi dogovaraju se za svaki projekt te potvrđuju pisanom ponudom ili ugovorom.',
    'Za rad izvan opsega paketa izrađuje se zasebna ponuda.',
    'Sve cijene izražene su u eurima. Obrt nije u sustavu PDV-a te se PDV ne obračunava.',
  ],
  existingHeading: 'Već imate web stranicu?',
  existingIntro: 'Pogledat ću što imate i nakon razgovora poslati vam ponudu.',
  existing: [
    {
      name: 'Optimizacija postojeće stranice',
      text: 'Stranica postaje jasnija, brža i lakše se pronalazi na tražilicama. Ne obećavam prvo mjesto na Googleu.',
      need: 'existing',
    },
    {
      name: 'Automatizacija jednog procesa',
      text: 'Jedan posao koji stalno prepisujete, na primjer prijava ili upit, automatski stiže u vaš e-mail ili tablicu.',
      need: 'automation',
    },
  ],
  otherHeading: 'Ostale usluge',
  otherIntro: 'Nakon informativnog sastanka poslat ću vam ponudu prilagođenu vašem projektu.',
  other: [
    {
      name: 'Web stranice konferencija i kongresa',
      text: 'Program, predavači, registracija i prijava sažetaka.',
      icon: 'conference',
    },
    {
      name: 'E-udžbenici i e-učenje',
      text: 'Online nastavni materijali s jasnom navigacijom, kvizovima i dijagramima.',
      icon: 'book',
    },
    {
      name: 'Znanstveni prikazi i infografike',
      text: 'Dijagrami za radove, postere, predavanja i udžbenike.',
      icon: 'chart',
    },
    {
      name: 'Grafički dizajn i ilustracija',
      text: 'Ilustracija i dizajn oglasa, promotivni materijal za vašu organizaciju ili tvrtku.',
      icon: 'pen',
      also: 'Izrada logotipa.',
    },
    {
      name: 'Digitalno oglašavanje',
      text: 'Dizajn oglasa i vođenje kampanja za Facebook i Google Ads.',
      icon: 'megaphone',
    },
    {
      name: 'Upravljanje društvenim mrežama',
      text: 'Svakodnevno upravljanje vašim profilima na društvenim mrežama.',
      icon: 'chat',
    },
  ],
  adNote: 'Budžet za oglašavanje odvojen je od naknade za dizajn i vođenje kampanja te se dogovara prije početka rada.',
  afterHeading: 'Nakon objave',
  afterText: 'Podrška se dogovara i naplaćuje zasebno, kao jednokratna usluga ili kontinuirano održavanje. Održavanje nije obavezno.',
  afterLaunch: [
    'Ažuriranje sadržaja i softvera',
    'Pomoć s hostingom i domenama',
    'Samo dizajn za timove koji već imaju programera',
  ],
  stepsHeading: 'Kako do ponude?',
  steps: [
    {
      title: 'Početni razgovor',
      text: 'Razgovaramo o tome što trebate. Ne treba vam detaljan opis projekta i ne obvezujete se na nastavak suradnje.',
    },
    {
      title: 'Ponuda',
      text: 'Nakon razgovora pripremam ponudu za vaš projekt, da lakše odlučite i planirate budžet.',
    },
    {
      title: 'Izrada i objava',
      text: 'Izrađujem web stranicu i objavljujem je nakon vašeg odobrenja.',
    },
  ],
  ctaHeading: 'Niste sigurni koja je opcija prava za vas?',
  ctaText: 'Riješite kratki kviz ili mi pošaljite poruku. Javit ću vam se s prijedlogom, bez obveze.',
  ctaContact: 'Pošaljite poruku',
};

export const pricesContent: Record<Locale, PricesContent> = { en, hr };
