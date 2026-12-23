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
      eyebrow: 'About the project · Congress · Zagreb 2027',
      lead: 'For ICD11, I brought abstract submission and review into one workflow. Authors receive an email confirmation, while organisers can open each abstract and see its status and review notes in the same tracker.',
      imageAlt: 'Home page of the ICD11 congress website',
      facts: [
        { label: 'Project', value: 'Congress website and abstract management' },
        { label: 'Event', value: '11th International Congress of Dipterology (ICD11)' },
        { label: 'When and where', value: '11–16 July 2027, Zagreb, Croatia' },
        {
          label: 'Organisers',
          value:
            'ICD11 Organising Committee and the Croatian Association of Freshwater Ecologists (CAFE), under the auspices of the Dipterists Society',
        },
      ],
      coversHeading: 'How the system helps organisers',
      covers: [
        'Each abstract gets a unique ID. Clicking it in the spreadsheet opens the submitted document.',
        'The system flags missing details, abstracts over the character limit and possible duplicates for organisers to check.',
        'When an organiser uploads a revision, the system checks it again. The ID, document link and review notes stay with the abstract.',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'ICD11 – 11. međunarodni kongres dipterologije',
      metaTitle: 'Web-stranica kongresa ICD11 | Renata Horvat',
      description:
        'Web-stranica 11. međunarodnog kongresa dipterologije u Zagrebu, 11.–16. srpnja 2027., s registracijom, prijavom sažetaka, lokacijom i sponzorskim paketima.',
      eyebrow: 'O projektu · Kongres · Zagreb 2027.',
      lead: 'Za ICD11 povezala sam predaju i recenziju sažetaka u jedan proces. Autori e-poštom dobivaju potvrdu o primitku, a organizatori u istoj tablici mogu otvoriti svaki sažetak i vidjeti njegov status i bilješke s recenzije.',
      imageAlt: 'Naslovnica kongresa ICD11',
      facts: [
        { label: 'Projekt', value: 'Web-stranica i sustav za obradu sažetaka' },
        { label: 'Događaj', value: '11. međunarodni kongres dipterologije (ICD11)' },
        { label: 'Kada i gdje', value: '11.–16. srpnja 2027., Zagreb, Hrvatska' },
        {
          label: 'Organizatori',
          value:
            'Organizacijski odbor ICD11 i Croatian Association of Freshwater Ecologists (CAFE), pod pokroviteljstvom Dipterists Society',
        },
      ],
      coversHeading: 'Što sam automatizirala za organizatore?',
      covers: [
        'Svaki sažetak dobiva svoj broj. Klikom na broj u tablici organizator otvara izvorni dokument.',
        'Sustav upozorava na podatke koji nedostaju, prekoračenje broja znakova i moguće dvostruke prijave.',
        'Kad organizator učita ispravljeni sažetak, sustav ga ponovno provjerava. Broj rada, poveznica i bilješke ostaju sačuvani.',
      ],
      visit: 'Posjetite web-stranicu',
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
      eyebrow: 'About the project · Symposium · Zagreb 2027',
      lead: 'For the Zagreb symposium, I brought the programme and travel information together with the story of a gathering that began in 1974. I gave the caddisflies themselves a place on the site, too, with a gallery of selected species.',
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
      coversHeading: 'What can delegates do?',
      covers: [
        'Check early registration deadlines',
        'Register and submit an abstract',
        'Find the programme and venue details',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'IST 2027 – 19. međunarodni simpozij o tularima',
      metaTitle: 'Web-stranica simpozija IST 2027 | Renata Horvat',
      description:
        'Web-stranica 19. međunarodnog simpozija o tularima u Zagrebu, 19.–23. srpnja 2027., s registracijom, prijavom sažetaka, programom i lokacijom.',
      eyebrow: 'O projektu · Simpozij · Zagreb 2027.',
      lead: 'Za međunarodni simpozij o tularima (Trichoptera) u Zagrebu povezala sam praktične informacije za sudionike s pričom o skupu koji okuplja istraživače od 1974. godine. Posebno mjesto na stranici ima galerija odabranih vrsta tulara.',
      imageAlt: 'Naslovnica simpozija IST 2027',
      facts: [
        { label: 'Projekt', value: 'Web-stranica simpozija' },
        { label: 'Događaj', value: '19. međunarodni simpozij o tularima (IST 2027)' },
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
      visit: 'Posjetite web-stranicu',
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
      eyebrow: 'About the project · Handbook · HR / EN',
      lead: 'The botanical illustrations on the cover of Slobodanka Poštić’s perfume handbook were my starting point. I carried those details through the Croatian and English pages so the site would feel like an extension of the book.',
      imageAlt: 'Home page of the Mirisni potpisi website',
      facts: [
        { label: 'Project', value: 'Handbook website' },
        { label: 'Handbook', value: 'Mirisni potpisi – Priručnik za kreiranje prirodnih parfema (Fragrant Signatures)' },
        { label: 'Author', value: 'Slobodanka Poštić' },
        { label: 'Languages', value: 'Croatian and English' },
      ],
      coversHeading: 'What can readers do?',
      covers: [
        'Preview all 15 chapters',
        'Find upcoming courses and events',
        'Order the handbook online',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Mirisni potpisi – Fragrant Signatures',
      metaTitle: 'Web-stranica priručnika Mirisni potpisi | Renata Horvat',
      description:
        'O projektu – dvojezična web-stranica za priručnik o izradi prirodnih parfema, s pregledom poglavlja, recenzijama, edukacijom, događanjima i online naručivanjem.',
      eyebrow: 'O projektu · Priručnik · HR / EN',
      lead: 'Za priručnik Slobodanke Poštić o izradi prirodnih parfema osmislila sam dvojezičnu web-stranicu. Botaničke motive s naslovnice prenijela sam na web kako bi čitatelji odmah prepoznali knjigu.',
      imageAlt: 'Naslovnica Mirisni potpisi',
      facts: [
        { label: 'Projekt', value: 'Web-stranica priručnika' },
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
      visit: 'Posjetite web-stranicu',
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
      eyebrow: 'About the project · E-textbook · Faculty of Science',
      lead: 'I organised the online laboratory manual into 23 self-contained chapters. During a practical class, biology students in Zagreb can go straight to the procedure they’re working on.',
      imageAlt: 'Home page of the online bacteriology textbook',
      facts: [
        { label: 'Project', value: 'Online textbook and laboratory manual' },
        { label: 'Name', value: 'Mrežni udžbenik iz bakteriologije' },
        { label: 'For', value: 'Biology students (free access)' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What can students do?',
      covers: [
        'Follow step-by-step laboratory instructions',
        'Compare their results with photographs',
        'Test their knowledge across all 23 chapters',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Bakteriološki praktikum',
      metaTitle: 'Mrežni udžbenik iz bakteriologije | Renata Horvat',
      description:
        'O projektu – mrežni udžbenik i praktikum za kolegij bakteriologije na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s 23 poglavlja, protokolima i provjerom znanja.',
      eyebrow: 'O projektu · E-udžbenik · PMF',
      lead: 'Mrežni praktikum iz bakteriologije podijelila sam u 23 samostalna poglavlja. Studenti biologije zagrebačkog PMF-a tako tijekom vježbe mogu otvoriti upravo onaj postupak koji izvode.',
      imageAlt: 'Početna stranica mrežnog udžbenika iz bakteriologije',
      facts: [
        { label: 'Projekt', value: 'Mrežni udžbenik i praktikum' },
        { label: 'Naziv', value: 'Mrežni udžbenik iz bakteriologije' },
        { label: 'Za koga', value: 'Studenti biologije (besplatan pristup)' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što studenti mogu učiniti?',
      covers: [
        'Pratiti postupke bojenja i brojanja bakterija korak po korak',
        'Usporediti svoje rezultate s fotografijama očekivanih rezultata',
        'Provjeriti znanje iz svih poglavlja',
      ],
      visit: 'Posjetite web-stranicu',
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
        'Case study: website of the Croatian Biological Society, with a dedicated site for each congress and online registration and uploads for student biology competitions.',
      eyebrow: 'About the project · Society · Croatia',
      lead: 'I designed the Croatian Biological Society’s site for three audiences. Members can find talks, delegates can explore each congress on its own pages and school pupils can enter biology competitions online.',
      imageAlt: 'Home page of the Croatian Biological Society website',
      facts: [
        { label: 'Project', value: 'Society website, congress websites and competition registration' },
        { label: 'Society', value: 'Croatian Biological Society (HBD-SBC), a voluntary, non-profit association of biologists' },
        { label: 'Language', value: 'Croatian' },
      ],
      coversHeading: 'What can visitors do?',
      covers: [
        'Find talks and membership information',
        'Browse past editions of the Croatian Biological Congress',
        'Enter a school competition and upload their work',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Hrvatsko biološko društvo (HBD-SBC)',
      metaTitle: 'Web-stranica Hrvatskog biološkog društva | Renata Horvat',
      description:
        'Web-stranica Hrvatskog biološkog društva, s web-stranicama kongresa koji se održava svake tri godine te online prijavom i učitavanjem radova za natjecanja učenika iz biologije.',
      eyebrow: 'O projektu · Društvo · Hrvatska',
      lead: 'Sadržaj stranice Hrvatskog biološkog društva organizirala sam za članove, sudionike kongresa i učenike. Svako izdanje kongresa ima svoju stranicu, a učenici se putem obrasca prijavljuju na natjecanja.',
      imageAlt: 'Naslovnica Hrvatskog biološkog društva',
      facts: [
        { label: 'Projekt', value: 'Web-stranica društva, web-stranice kongresa i prijave za natjecanja' },
        { label: 'Društvo', value: 'Hrvatsko biološko društvo (HBD-SBC), dobrovoljna neprofitna udruga biologa' },
        { label: 'Jezik', value: 'Hrvatski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pronaći informacije o članstvu i predavanjima',
        'Pregledati pojedina izdanja Hrvatskog biološkog kongresa',
        'Prijaviti se na učeničko natjecanje i predati rad',
      ],
      visit: 'Posjetite web-stranicu',
      back: 'Svi radovi',
    },
  },
  genetika: {
    href: 'https://www.genetika.biol.pmf.hr',
    image: '/images/work/genetika.jpg',
    en: {
      title: 'Interactive genetics textbook',
      metaTitle: 'Genetics Online Textbook | Renata Horvat',
      description:
        'Case study: online genetics textbook for biology students at the Faculty of Science, University of Zagreb, with 20 chapters, summaries, review sections and quizzes.',
      eyebrow: 'About the project · E-textbook · Faculty of Science',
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
      visit: 'Open the textbook',
      back: 'All work',
    },
    hr: {
      title: 'Mrežni udžbenik iz genetike',
      metaTitle: 'Mrežni udžbenik iz genetike | Renata Horvat',
      description:
        'O projektu – mrežni udžbenik iz genetike za studente biologije na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s 20 poglavlja, sažecima, ponavljanjem i kvizovima.',
      eyebrow: 'O projektu · E-udžbenik · PMF',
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
      visit: 'Otvorite udžbenik',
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
      eyebrow: 'About the project · Collection · Faculty of Science',
      lead: 'I brought two University of Zagreb collections together online, Herbarium Croaticum and the Herbarium of Ivo and Marija Horvat. I also created a dedicated guide for researchers who need to access and cite the specimens.',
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
      coversHeading: 'What can visitors do?',
      covers: [
        'Search the virtual herbarium for specimens',
        'Find out how to access and cite the collections',
        'Explore research projects and workshops',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Herbarium Croaticum',
      metaTitle: 'Web-stranica Herbarium Croaticum | Renata Horvat',
      description:
        'Web-stranica Herbarium Croaticum i Herbarija Ive i Marije Horvat na Prirodoslovno-matematičkom fakultetu Sveučilišta u Zagrebu, s virtualnim herbarijem i tražilicom.',
      eyebrow: 'O projektu · Zbirka · PMF',
      lead: 'Na web-stranici sam predstavila dvije herbarijske zbirke zagrebačkog PMF-a, Herbarium Croaticum i Herbarij Ive i Marije Horvat. Posebnu sam rubriku posvetila istraživačima koji žele pristupiti građi i citirati zbirke.',
      imageAlt: 'Naslovnica Herbarium Croaticum',
      facts: [
        { label: 'Projekt', value: 'Web-stranica herbarijskih zbirki' },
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
      visit: 'Posjetite web-stranicu',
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
      eyebrow: 'About the project · Federation · Europe',
      lead: 'FEPS brings together 11 European societies devoted to the study of algae. I built an English-language website where members can follow news from each society and find upcoming symposia.',
      imageAlt: 'Home page of the FEPS website',
      facts: [
        { label: 'Project', value: 'Federation website' },
        { label: 'Organisation', value: 'Federation of European Phycological Societies (FEPS), uniting 11 phycological societies in Europe' },
        { label: 'Language', value: 'English' },
      ],
      coversHeading: 'What can members do?',
      covers: [
        'Follow news from across the federation',
        'Find publications and upcoming symposia',
        'Learn how to get involved',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'FEPS – Federation of European Phycological Societies',
      metaTitle: 'Web-stranica FEPS-a | Renata Horvat',
      description:
        'Web-stranica Saveza europskih fikoloških društava (FEPS), s novostima, članstvom, publikacijama i simpozijima.',
      eyebrow: 'O projektu · Savez društava · Europa',
      lead: 'Za FEPS, savez koji okuplja 11 europskih društava posvećenih proučavanju algi, izradila sam web-stranicu na engleskom jeziku. Na njoj sam povezala novosti iz pojedinih društava s najavama međunarodnih simpozija.',
      imageAlt: 'Naslovnica FEPS-a',
      facts: [
        { label: 'Projekt', value: 'Web-stranica saveza' },
        { label: 'Organizacija', value: 'Federation of European Phycological Societies (FEPS), koja ujedinjuje 11 fikoloških društava u Europi' },
        { label: 'Jezik', value: 'Engleski' },
      ],
      coversHeading: 'Što posjetitelji mogu učiniti?',
      covers: [
        'Pratiti vijesti iz društava članica',
        'Pronaći publikacije i najave simpozija',
        'Saznati kako se uključiti u rad Saveza',
      ],
      visit: 'Posjetite web-stranicu',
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
      eyebrow: 'About the project · Collection · Faculty of Science',
      lead: 'I built an English-language site for Croatia’s first institutional diatom collection. Researchers can browse species and type material, while pupils and university students have a dedicated section for learning.',
      imageAlt: 'Home page of the Croatian National Diatom Collection website',
      facts: [
        { label: 'Project', value: 'Collection website' },
        {
          label: 'Collection',
          value: 'Microscopic slides and wet samples, with type material for 16 described species',
        },
        { label: 'Language', value: 'English' },
      ],
      coversHeading: 'What can visitors do?',
      covers: [
        'Browse species and type material',
        'See how slides and wet specimens are stored',
        'Explore research projects that draw on the collection',
      ],
      visit: 'Visit the website',
      back: 'All work',
    },
    hr: {
      title: 'Croatian National Diatom Collection',
      metaTitle: 'Web-stranica zbirke dijatomeja | Renata Horvat',
      description:
        'Web-stranica Croatian National Diatom Collection, prve institucijske zbirke dijatomeja u Hrvatskoj, s mikroskopskim preparatima, mokrim uzorcima i tipskim materijalom.',
      eyebrow: 'O projektu · Zbirka · PMF',
      lead: 'Za prvu institucijsku zbirku dijatomeja u Hrvatskoj izradila sam web-stranicu na engleskom jeziku. Istraživačima sam omogućila pregled vrsta i tipskog materijala, a učenicima i studentima posvetila zasebnu rubriku.',
      imageAlt: 'Naslovnica Croatian National Diatom Collection',
      facts: [
        { label: 'Projekt', value: 'Web-stranica zbirke' },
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
      visit: 'Posjetite web-stranicu',
      back: 'Svi radovi',
    },
  },
};
