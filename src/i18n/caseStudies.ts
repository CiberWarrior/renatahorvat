import type { Locale } from './config';

export interface CaseStudy {
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  lead: string;
  imageAlt?: string;
  facts: { label: string; value: string }[];
  coversHeading: string;
  covers: string[];
  /** Optional client quote. Only add text the client has actually written and agreed to publish. */
  testimonial?: { quote: string[]; by: string };
  availability?: string;
  visit: string;
  back: string;
}

// Facts here come from the live website (icd11.biol.pmf.hr). No results or numbers are claimed.
export const caseStudies: Record<string, { href: string; image?: string; en: CaseStudy; hr: CaseStudy }> = {
  icd11: {
    href: 'https://icd11.biol.pmf.hr',
    image: '/images/work/icd11.jpg',
    en: {
      title: 'ICD11 – 11th International Congress of Dipterology',
      metaTitle: 'ICD11 Congress Website | Renata Horvat',
      description:
        'Case study: website for the 11th International Congress of Dipterology in Zagreb, 11–16 July 2027, with registration, abstract submission, venue and sponsorship information.',
      eyebrow: 'Case study · Congress · Zagreb 2027',
      lead: 'A website for the 11th International Congress of Dipterology, taking place in Zagreb, Croatia, from 11 to 16 July 2027.',
      imageAlt: 'Home page of the ICD11 congress website',
      facts: [
        { label: 'Project', value: 'Congress website' },
        { label: 'Event', value: '11th International Congress of Dipterology (ICDXI)' },
        { label: 'When and where', value: '11–16 July 2027, Zagreb, Croatia' },
        {
          label: 'Organisers',
          value:
            'ICDXI Organizing Committee and the Croatian Association of Freshwater Ecologists (CAFE), under the auspices of the Dipterists Society',
        },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'Programme, committees and excursions',
        'Registration, with the important dates at a glance: early bird, abstract submission and regular registration',
        'Abstract submission: step-by-step instructions, a Word template and an online upload form that sends a confirmation email',
        'Venue (Hotel Westin), accommodation and the congress dinner',
        'Sponsorship and exhibition packages',
        'Newsletter sign-up, and an email campaign in Mailchimp sending conference news to about 900 email addresses',
        'Practical information and contact',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'ICD11 – XI. međunarodni kongres dipterologije',
      metaTitle: 'Web stranica kongresa ICD11 | Renata Horvat',
      description:
        'Studija slučaja: web stranica XI. međunarodnog kongresa dipterologije u Zagrebu, 11.–16. srpnja 2027., s registracijom, prijavom sažetaka, lokacijom i sponzorskim paketima.',
      eyebrow: 'Studija slučaja · Kongres · Zagreb 2027.',
      lead: 'Za međunarodni kongres dipterologije u Zagrebu izradila sam web-stranicu s posebnim naglaskom na prijavu sažetaka. Autore kroz cijeli postupak vode kratke upute, od preuzimanja predloška do potvrde e-poštom.',
      imageAlt: 'Početna stranica web stranice kongresa ICD11',
      facts: [
        { label: 'Projekt', value: 'Web stranica kongresa' },
        { label: 'Događaj', value: 'XI. međunarodni kongres dipterologije (ICDXI)' },
        { label: 'Kada i gdje', value: '11.–16. srpnja 2027., Zagreb, Hrvatska' },
        {
          label: 'Organizatori',
          value:
            'Organizacijski odbor ICDXI i Croatian Association of Freshwater Ecologists (CAFE), pod pokroviteljstvom Dipterists Society',
        },
      ],
      coversHeading: 'Što sudionici mogu učiniti?',
      covers: [
        'Provjeriti rokove za prijavu i slanje sažetaka',
        'Preuzeti predložak i predati sažetak putem obrasca',
        'Pregledati program kongresa i ponudu izleta',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  ist2027: {
    href: 'https://trichoptera.biol.pmf.hr',
    image: '/images/work/trichoptera.jpg',
    en: {
      title: 'IST 2027 – 19th International Symposium on Trichoptera',
      metaTitle: 'IST 2027 Symposium Website | Renata Horvat',
      description:
        'Case study: website for the 19th International Symposium on Trichoptera in Zagreb, 19–23 July 2027, with registration, abstract submission, programme and venue.',
      eyebrow: 'Case study · Symposium · Zagreb 2027',
      lead: 'A website for the 19th International Symposium on Trichoptera, taking place in Zagreb, Croatia, from 19 to 23 July 2027.',
      imageAlt: 'Home page of the IST 2027 symposium website',
      facts: [
        { label: 'Project', value: 'Symposium website' },
        { label: 'Event', value: '19th International Symposium on Trichoptera (IST 2027)' },
        { label: 'When and where', value: '19–23 July 2027, Sheraton Zagreb Hotel, Zagreb, Croatia' },
        {
          label: 'Organisers',
          value: 'Croatian Biological Society, co-organised by the University of Zagreb and the Faculty of Science',
        },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'A countdown to the symposium on the home page',
        'The story of the symposium, held every three years since 1974',
        'Committees and contact',
        'Registration, with the important dates: registration opening, early bird, abstract deadline and notification of acceptance',
        'Abstract submission',
        'Venue and programme',
        'A gallery of featured Trichoptera species',
        'Privacy policy',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'IST 2027 – 19. međunarodni simpozij o Trichopterama',
      metaTitle: 'Web stranica simpozija IST 2027 | Renata Horvat',
      description:
        'Studija slučaja: web stranica 19. međunarodnog simpozija o Trichopterama u Zagrebu, 19.–23. srpnja 2027., s registracijom, prijavom sažetaka, programom i lokacijom.',
      eyebrow: 'Studija slučaja · Simpozij · Zagreb 2027.',
      lead: 'Za međunarodni simpozij o tularima (Trichoptera) u Zagrebu povezala sam praktične informacije za sudionike s pričom o skupu koji okuplja istraživače od 1974. godine. Posebno mjesto na stranici ima galerija odabranih vrsta tulara.',
      imageAlt: 'Početna stranica web stranice simpozija IST 2027',
      facts: [
        { label: 'Projekt', value: 'Web stranica simpozija' },
        { label: 'Događaj', value: '19. međunarodni simpozij o Trichopterama (IST 2027)' },
        { label: 'Kada i gdje', value: '19.–23. srpnja 2027., hotel Sheraton Zagreb, Zagreb, Hrvatska' },
        {
          label: 'Organizatori',
          value: 'Hrvatsko biološko društvo, uz suorganizaciju Sveučilišta u Zagrebu i Prirodoslovno-matematičkog fakulteta',
        },
      ],
      coversHeading: 'Što sudionici mogu učiniti?',
      covers: [
        'Provjeriti važne datume i rokove za ranu prijavu',
        'Prijaviti se za simpozij i poslati sažetak',
        'Pregledati program i pronaći mjesto održavanja',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  'mirisni-potpisi': {
    href: 'https://www.fragrant-signatures.eu/',
    image: '/images/work/fragrant-signatures.jpg',
    en: {
      title: 'Mirisni potpisi – Fragrant Signatures',
      metaTitle: 'Fragrant Signatures Handbook Website | Renata Horvat',
      description:
        'Case study: bilingual website for a handbook on creating natural perfumes, with chapter overview, reviews, education, events and online ordering.',
      eyebrow: 'Case study · Handbook · HR / EN',
      lead: 'A bilingual website, in Croatian and English, for the handbook on creating natural perfumes and the related education.',
      imageAlt: 'Home page of the Mirisni potpisi website',
      facts: [
        { label: 'Project', value: 'Handbook website' },
        { label: 'Handbook', value: 'Mirisni potpisi – Priručnik za kreiranje prirodnih parfema (Fragrant Signatures)' },
        { label: 'Author', value: 'Slobodanka Poštić' },
        { label: 'Languages', value: 'Croatian and English' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'An introduction to the handbook and an overview of all 15 chapters',
        'The table of contents',
        'Reviews by experts',
        'Education and events, with news',
        'Free botanical wallpapers for desktop and mobile',
        'About the author',
        'Links to the community: Facebook group and Instagram',
        'Online ordering of the handbook',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Mirisni potpisi – Fragrant Signatures',
      metaTitle: 'Web stranica priručnika Mirisni potpisi | Renata Horvat',
      description:
        'Studija slučaja: dvojezična web stranica za priručnik o izradi prirodnih parfema, s pregledom poglavlja, recenzijama, edukacijom, događanjima i online naručivanjem.',
      eyebrow: 'Studija slučaja · Priručnik · HR / EN',
      lead: 'Za Slobodanku Poštić izradila sam dvojezičnu web-stranicu o izradi prirodnih parfema. Botanički motivi s naslovnice njezina priručnika povezuju knjigu i web u prepoznatljivu cjelinu.',
      imageAlt: 'Početna stranica web stranice Mirisni potpisi',
      facts: [
        { label: 'Projekt', value: 'Web stranica priručnika' },
        { label: 'Priručnik', value: 'Mirisni potpisi – Priručnik za kreiranje prirodnih parfema (Fragrant Signatures)' },
        { label: 'Autorica', value: 'Slobodanka Poštić' },
        { label: 'Jezici', value: 'Hrvatski i engleski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pregledati sadržaj svih 15 poglavlja',
        'Pronaći najave tečajeva i događanja',
        'Naručiti priručnik izravno na stranici',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  bakteriologija: {
    href: 'https://bakteriologija.biol.pmf.hr',
    image: '/images/work/bakteriologija.jpg',
    en: {
      title: 'Bacteriology e-book',
      metaTitle: 'Bacteriology Online Textbook | Renata Horvat',
      description:
        'Case study: online textbook and laboratory manual for the bacteriology course at the Faculty of Science, University of Zagreb, with 23 chapters, protocols and a knowledge check.',
      eyebrow: 'Case study · E-textbook · Faculty of Science',
      lead: 'An online textbook and laboratory manual for the bacteriology course at the Faculty of Science, University of Zagreb.',
      imageAlt: 'Home page of the online bacteriology textbook',
      facts: [
        { label: 'Project', value: 'Online textbook and laboratory manual' },
        { label: 'Name', value: 'Mrežni udžbenik iz bakteriologije' },
        { label: 'For', value: 'Biology students, free of charge' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'A preface with an introduction and instructions for using the textbook',
        'A table of contents with all 23 chapters of the bacteriology laboratory course',
        'Step-by-step protocols: sterilisation, staining, counting and biochemical tests',
        'Photographs of the expected results, so students can compare their own',
        'Each chapter as a self-contained unit with clear aims',
        'A knowledge check covering all the chapters',
        'A glossary and site search',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Bakteriološki praktikum',
      metaTitle: 'Mrežni udžbenik iz bakteriologije | Renata Horvat',
      description:
        'Studija slučaja: mrežni udžbenik i praktikum za kolegij bakteriologije na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s 23 poglavlja, protokolima i provjerom znanja.',
      eyebrow: 'Studija slučaja · E-udžbenik · PMF',
      lead: 'Za studente biologije zagrebačkog PMF-a izradila sam mrežni praktikum iz bakteriologije. Praktikum ima 23 samostalna poglavlja pa studenti tijekom vježbe mogu otvoriti upravo onaj postupak koji izvode.',
      imageAlt: 'Početna stranica mrežnog udžbenika iz bakteriologije',
      facts: [
        { label: 'Projekt', value: 'Mrežni udžbenik i praktikum' },
        { label: 'Naziv', value: 'Mrežni udžbenik iz bakteriologije' },
        { label: 'Za koga', value: 'Studenti biologije, besplatno' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što studenti mogu učiniti?',
      covers: [
        'Pratiti postupke bojenja i brojanja bakterija korak po korak',
        'Usporediti svoje rezultate s fotografijama očekivanih rezultata',
        'Provjeriti znanje iz svih poglavlja',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  'hbd-sbc': {
    href: 'https://www.hbd-sbc.hr',
    image: '/images/work/hbd-sbc.jpg',
    en: {
      title: 'Croatian Biological Society (HBD-SBC)',
      metaTitle: 'Croatian Biological Society Website | Renata Horvat',
      description:
        'Case study: website of the Croatian Biological Society, with congress websites held every three years and online registration and uploads for student biology competitions.',
      eyebrow: 'Case study · Society · Croatia',
      lead: 'The website of the Croatian Biological Society, which also hosts the pages for the Croatian Biological Congress and the registration for student biology competitions.',
      imageAlt: 'Home page of the Croatian Biological Society website',
      facts: [
        { label: 'Project', value: 'Society website, congress websites and competition registration' },
        { label: 'Society', value: 'Croatian Biological Society (HBD-SBC), a voluntary, non-profit association of biologists' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'News, information about the society, membership and contact',
        'The Croatian Biological Congress, held every three years, with a website for each congress',
        'Student competitions in biology, where students register and upload their work online',
        'Bioznalac, student research',
        'The Zdravko Lorković plaque, awarded for contributions to biology',
        'Educatio Biologiae, support for teaching biology',
        'Lectures and expert meetings',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Hrvatsko biološko društvo (HBD-SBC)',
      metaTitle: 'Web stranica Hrvatskog biološkog društva | Renata Horvat',
      description:
        'Studija slučaja: web stranica Hrvatskog biološkog društva, s web stranicama kongresa koji se održava svake tri godine te online prijavom i učitavanjem radova za natjecanja učenika iz biologije.',
      eyebrow: 'Studija slučaja · Društvo · Hrvatska',
      lead: 'Za Hrvatsko biološko društvo izradila sam web-stranicu koju koriste članovi društva, sudionici kongresa i učenici. Svako izdanje Hrvatskog biološkog kongresa ima svoju stranicu, a učenici se za natjecanja mogu prijaviti putem interneta.',
      imageAlt: 'Početna stranica web stranice Hrvatskog biološkog društva',
      facts: [
        { label: 'Projekt', value: 'Web stranica društva, web stranice kongresa i prijave za natjecanja' },
        { label: 'Društvo', value: 'Hrvatsko biološko društvo (HBD-SBC), dobrovoljna neprofitna udruga biologa' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pronaći informacije o članstvu i predavanjima',
        'Pregledati pojedina izdanja Hrvatskog biološkog kongresa',
        'Prijaviti se na učeničko natjecanje i predati rad',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  genetika: {
    href: 'https://www.genetika.biol.pmf.hr',
    image: '/images/work/genetika.jpg',
    en: {
      title: 'Genetics e-book',
      availability: 'New edition · Coming soon',
      metaTitle: 'Genetics Online Textbook | Renata Horvat',
      description:
        'Case study: online genetics textbook for biology students at the Faculty of Science, University of Zagreb, with 20 chapters, summaries, review sections and quizzes.',
      eyebrow: 'Case study · E-textbook · Faculty of Science',
      lead: 'I designed and built the new online edition of Mirjana Pavlica’s genetics textbook from the ground up. An animated DNA double helix welcomes students to the site. I drew most of the illustrations that accompany the 20 chapters.',
      imageAlt: 'Home page of the online genetics textbook',
      facts: [
        { label: 'Project', value: 'Online textbook' },
        { label: 'Name', value: 'Mrežni udžbenik iz genetike' },
        { label: 'Author', value: 'Mirjana Pavlica, Faculty of Science, University of Zagreb' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What can students do?',
      covers: [
        'Search across all 20 chapters',
        'Look up genetics terms in the glossary',
        'Review chapter summaries and test their knowledge with quizzes',
      ],
      testimonial: {
        quote: [
          'Renata drew most of the illustrations and improved the content based on her many years of experience in applying instructional design.',
          'By working on this electronic textbook, we wanted to give students the chance to learn on the move, and to approach topics in genetics in line with new technologies.',
        ],
        by: 'Mirjana Pavlica, author of the textbook (translated from Croatian)',
      },
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Mrežni udžbenik iz genetike',
      availability: 'Novo izdanje · Uskoro dostupno',
      metaTitle: 'Mrežni udžbenik iz genetike | Renata Horvat',
      description:
        'Studija slučaja: mrežni udžbenik iz genetike za studente biologije na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s 20 poglavlja, sažecima, ponavljanjem i kvizovima.',
      eyebrow: 'Studija slučaja · E-udžbenik · PMF',
      lead: 'Za udžbenik Mirjane Pavlice iz temelja sam osmislila i izradila novo mrežno izdanje. Na naslovnici studente dočekuje animirana dvostruka uzvojnica DNA. U 20 poglavlja tekst prate ilustracije, od kojih sam većinu nacrtala sama.',
      imageAlt: 'Početna stranica mrežnog udžbenika iz genetike',
      facts: [
        { label: 'Projekt', value: 'Mrežni udžbenik' },
        { label: 'Naziv', value: 'Mrežni udžbenik iz genetike' },
        { label: 'Autorica', value: 'Mirjana Pavlica, Prirodoslovno-matematički fakultet Sveučilišta u Zagrebu' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što studenti mogu učiniti?',
      covers: [
        'Pretražiti gradivo u 20 poglavlja',
        'Pronaći objašnjenja genetičkih pojmova u rječniku',
        'Ponoviti gradivo uz sažetke i provjeriti znanje u kvizovima',
      ],
      testimonial: {
        quote: [
          'Renata je nacrtala većinu ilustracija te unaprijedila sadržaj na osnovu svojeg dugogodišnjeg iskustva u primjeni instrukcijskog dizajna.',
          'Radom na ovom elektroničkom udžbeniku željeli smo omogućiti studentima učenje u pokretu, pristup temama iz genetike shodno novim tehnologijama.',
        ],
        by: 'Mirjana Pavlica, autorica udžbenika',
      },
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  herbarium: {
    href: 'https://herbariumcroaticum.biol.pmf.hr/',
    image: '/images/work/herbarium.jpg',
    en: {
      title: 'Herbarium Croaticum',
      metaTitle: 'Herbarium Croaticum Website | Renata Horvat',
      description:
        'Case study: website of the Herbarium Croaticum and the Herbarium of Ivo and Marija Horvat at the Faculty of Science, University of Zagreb, with a virtual herbarium and a search engine.',
      eyebrow: 'Case study · Collection · Faculty of Science',
      lead: 'A website for the Herbarium Croaticum and the Herbarium of Ivo and Marija Horvat, the two oldest and largest collections of mosses, ferns and vascular plants in Croatia, at the Faculty of Science, University of Zagreb.',
      imageAlt: 'Home page of the Herbarium Croaticum website',
      facts: [
        { label: 'Project', value: 'Website of the herbarium collections' },
        {
          label: 'Collections',
          value: 'Herbarium Croaticum (ZA), about 230,000 specimens; Herbarium of Ivo and Marija Horvat (ZAHO), 71,611 specimens',
        },
        { label: 'Institution', value: 'Faculty of Science, University of Zagreb' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'About the herbarium: history, staff, collaborators and volunteers, students, in the media',
        'Activities: regular activities, workshops and collaboration, projects, publications',
        'Access to the material, with a virtual herbarium and a search engine',
        'How to cite the collections',
        'Curiosities',
        'Contact',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Herbarium Croaticum',
      metaTitle: 'Web stranica Herbarium Croaticum | Renata Horvat',
      description:
        'Studija slučaja: web stranica Herbarium Croaticum i Herbarija Ive i Marije Horvat na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s virtualnim herbarijem i tražilicom.',
      eyebrow: 'Studija slučaja · Zbirka · PMF',
      lead: 'Na web-stranici sam predstavila dvije herbarijske zbirke zagrebačkog PMF-a, Herbarium Croaticum i Herbarij Ive i Marije Horvat. Posebnu sam rubriku posvetila istraživačima koji žele pristupiti građi i citirati zbirke.',
      imageAlt: 'Početna stranica web stranice Herbarium Croaticum',
      facts: [
        { label: 'Projekt', value: 'Web stranica herbarijskih zbirki' },
        {
          label: 'Zbirke',
          value: 'Herbarium Croaticum (ZA), oko 230 000 primjeraka; Herbarij Ive i Marije Horvat (ZAHO), 71 611 primjeraka',
        },
        { label: 'Ustanova', value: 'Prirodoslovno-matematički fakultet Sveučilišta u Zagrebu' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pretražiti primjerke u virtualnom herbariju',
        'Pronaći upute za korištenje i citiranje građe',
        'Upoznati istraživačke projekte i radionice herbarija',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  feps: {
    href: 'https://www.feps-algae.org/',
    image: '/images/work/feps.jpg',
    en: {
      title: 'FEPS – Federation of European Phycological Societies',
      metaTitle: 'FEPS Website | Renata Horvat',
      description:
        'Case study: website of the Federation of European Phycological Societies, with news, membership, publications and symposia.',
      eyebrow: 'Case study · Federation · Europe',
      lead: 'A website for the Federation of European Phycological Societies (FEPS), which unites 11 phycological societies in Europe.',
      imageAlt: 'Home page of the FEPS website',
      facts: [
        { label: 'Project', value: 'Federation website' },
        { label: 'Organisation', value: 'Federation of European Phycological Societies (FEPS), uniting 11 phycological societies in Europe' },
        { label: 'Language', value: 'English' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'News and announcements from phycological societies and events across Europe',
        'About FEPS and how to get involved',
        'Membership',
        'Publications',
        'Symposia',
        'Blog and gallery',
        'Contact and privacy policy',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'FEPS – Federation of European Phycological Societies',
      metaTitle: 'Web stranica FEPS-a | Renata Horvat',
      description:
        'Studija slučaja: web stranica Saveza europskih fikoloških društava (FEPS), s novostima, članstvom, publikacijama i simpozijima.',
      eyebrow: 'Studija slučaja · Savez društava · Europa',
      lead: 'Za FEPS, savez koji okuplja 11 europskih društava posvećenih proučavanju algi, izradila sam web-stranicu na engleskom jeziku. Na njoj sam povezala novosti iz pojedinih društava s najavama međunarodnih simpozija.',
      imageAlt: 'Početna stranica web stranice FEPS-a',
      facts: [
        { label: 'Projekt', value: 'Web stranica saveza' },
        { label: 'Organizacija', value: 'Federation of European Phycological Societies (FEPS), koja ujedinjuje 11 fikoloških društava u Europi' },
        { label: 'Jezik', value: 'Engleski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pratiti vijesti iz društava članica',
        'Pronaći publikacije i najave simpozija',
        'Saznati kako se uključiti u rad Saveza',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
  diatoms: {
    href: 'https://www.diatoms.biol.pmf.hr/',
    image: '/images/work/diatoms.jpg',
    en: {
      title: 'Croatian National Diatom Collection',
      metaTitle: 'Diatom Collection Website | Renata Horvat',
      description:
        'Case study: website of the Croatian National Diatom Collection, the first institutional diatom collection in Croatia, with microscopic slides, wet samples and type material.',
      eyebrow: 'Case study · Collection · Faculty of Science',
      lead: 'A website for the Croatian National Diatom Collection, the first institutional collection of diatoms in Croatia, with microscopic slides, wet samples and type material.',
      imageAlt: 'Home page of the Croatian National Diatom Collection website',
      facts: [
        { label: 'Project', value: 'Collection website' },
        {
          label: 'Collection',
          value: 'Microscopic slides and wet samples, with type material for 16 described species',
        },
        { label: 'Language', value: 'English' },
      ],
      coversHeading: 'What the website covers',
      covers: [
        'About the collection, its history and how material is deposited',
        'Species: type material and a browsable list of all species',
        'Projects: Biota, TurtleBIOME, Collection and Diatoms of Krka River',
        'Gallery',
        'Education for university and school students',
        'Contact',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Croatian National Diatom Collection',
      metaTitle: 'Web stranica zbirke dijatomeja | Renata Horvat',
      description:
        'Studija slučaja: web stranica Croatian National Diatom Collection, prve institucijske zbirke dijatomeja u Hrvatskoj, s mikroskopskim preparatima, mokrim uzorcima i tipskim materijalom.',
      eyebrow: 'Studija slučaja · Zbirka · PMF',
      lead: 'Za prvu institucijsku zbirku dijatomeja u Hrvatskoj izradila sam web-stranicu na engleskom jeziku. Istraživačima je dostupan pregled vrsta i tipskog materijala, a učenicima i studentima poseban odjeljak za učenje.',
      imageAlt: 'Početna stranica web stranice Croatian National Diatom Collection',
      facts: [
        { label: 'Projekt', value: 'Web stranica zbirke' },
        {
          label: 'Zbirka',
          value: 'Mikroskopski preparati i mokri uzorci, s tipskim materijalom za 16 opisanih vrsta',
        },
        { label: 'Jezik', value: 'Engleski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pregledati popis vrsta i podatke o tipskom materijalu',
        'Doznati kako se čuvaju mikroskopski preparati i mokri uzorci',
        'Istražiti projekte u kojima se koristi građa iz zbirke',
      ],
      visit: 'Posjetite web stranicu',
      back: 'Svi radovi',
    },
  },
};
