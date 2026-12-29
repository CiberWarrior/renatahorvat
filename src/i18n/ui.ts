import type { Locale } from './config';

// Short texts shared by every page (navigation, footer, buttons, hero).
// Page-specific content is added per page when that page is translated.
const en = {
  'skip.main': 'Skip to main content',

  'nav.business': 'Small business',
  'nav.services': 'Services',
  'nav.home': 'Home',
  'nav.work': 'Work',
  'nav.pricing': 'Pricing',
  'nav.contact': 'Contact',
  'nav.main': 'Main',
  'nav.start': 'Take the quiz',
  'nav.toggle': 'Toggle mobile navigation menu',
  'nav.mobile': 'Mobile navigation',
  'nav.language': 'Language',

  'hero.eyebrow': 'Web design for small businesses · Zagreb',
  'hero.titleStart': 'Your website can work ',
  'hero.titleEmphasis': 'while you’re busy.',
  'hero.text': 'I build websites where customers can explore your services, send an enquiry or book a time while you work. I also design digital textbooks and conference tools for educators and researchers.',
  'hero.talk': 'I need a business website',
  'hero.work': 'View my work',

  'cta.heading': 'Have a project in mind?',
  'cta.text':
    'Send me a few lines about your idea or a link to your current site. If you’re still working out what you need, try the four-question quiz.',
  'cta.button': 'Send an enquiry',

  'card.visit': '{title}: visit the website (opens in a new tab)',
  'card.case': 'About the project',

  'footer.location': 'Zagreb',
  'footer.privacy': 'Privacy Policy',
  'footer.legal': 'Terms of Use',
  'footer.cookies': 'Cookie Settings',

  'meta.etextbook': 'E-textbook · Faculty of Science',
  'meta.congress': 'Congress · International',
  'meta.society': 'Society · Europe',
  'meta.societyCroatia': 'Society · Croatia',

  'unit.projects.one': 'project',
  'unit.projects.few': 'projects',
  'unit.projects.many': 'projects',

  'work.title': 'Work – Website Design Portfolio | Renata Horvat',
  'work.description':
    'Selected projects by Renata Horvat: websites and platforms for conferences, scientific societies, universities and small businesses.',
  'work.keywords':
    'web designer Zagreb, web design Croatia, conference website, society website, university website, small business website, graphic designer Zagreb, Renata Horvat, portfolio',
  'work.heading': 'Selected work',
  'work.intro':
    'Explore a genetics textbook I illustrated, a searchable herbarium and conference websites that guide researchers through submitting an abstract.',
  'work.featured': 'Featured',
  'work.previous': '← Previous project',
  'work.next': 'Next project →',
  'work.all': 'Browse by sector',
  'work.group.conference': 'Conferences & scientific events',
  'work.group.society': 'Societies & collections',
  'work.group.elearning': 'Digital textbooks',
  'work.group.business': 'Businesses & independent professionals',
  'work.group.other': 'Research projects & institutions',
  'work.cta.heading': 'Have a similar project in mind?',
  'work.cta.text':
    'Tell me what caught your eye and what you’d like to do differently.',

  'home.title': 'Website Design in Zagreb | Renata Horvat',
  'home.description':
    'Website design in Zagreb: clear websites for scientists, educators, institutions and small businesses. Over 20 years of experience.',
  'home.keywords':
    'web designer Zagreb, web design Croatia, conference website, society website, university website, small business website, graphic designer Zagreb, Renata Horvat',

  'home.work.heading': 'Selected work',
  'home.work.all': 'View all work',
  'meta.symposium': 'Symposium · International · 2027',
  'meta.handbook': 'Handbook · Education · HR / EN',
  'meta.collection': 'Collection · Faculty of Science',

  'home.about.portraitAlt': 'Portrait of Renata Horvat',
  'home.about.caption': 'Zagreb',
  'home.about.heading': 'I love seeing an idea come to life.',
  'home.services.all': 'View services',
  'home.about.p1': 'Sometimes you send me a whole manuscript. Sometimes you just ask, “Could we make this work?” I love that first conversation, when we start sketching and your idea begins to take shape.',
  'home.about.p2': 'I’ve spent over 20 years working with universities, scientific societies and small businesses. Whether I’m drawing an illustration or designing a website, I try to see it through the eyes of someone discovering the subject for the first time.',
  'home.about.p3': 'When the same questions keep landing in your inbox, I can set up AI to draft replies for you to review before you send them.',
  'home.about.ai': 'AI and business automation',
  'home.about.years': 'Years',
  'home.about.projects.one': 'selected project',
  'home.about.projects.few': 'selected projects',
  'home.about.projects.many': 'selected projects',
  'home.about.institutions': 'Institutions',

  'meetflow.badge': 'Coming soon',
  'meetflow.title': 'MeetFlow',
  'meetflow.subtitle': 'One place to manage your conference',
  'meetflow.description':
    'I’m building MeetFlow so you can track registrations and fees, assign abstracts to reviewers and put together the programme. On the day, you’ll be able to check people in with a QR code and issue attendance certificates afterwards.',
  'meetflow.feature1': 'Registration and fees',
  'meetflow.feature2': 'Abstract submission and review',
  'meetflow.feature3': 'Book of abstracts in PDF and Word',
  'meetflow.feature4': 'Conference programme',
  'meetflow.feature5': 'Session attendance',
  'meetflow.feature6': 'Poster voting',
  'meetflow.feature7': 'In Croatian and English',
  'meetflow.cta': 'Arrange a demo',
  'meetflow.alt1': 'MeetFlow – conference dashboard',
  'meetflow.alt2': 'MeetFlow – abstract review',
  'meetflow.alt3': 'MeetFlow – participant check-in',
  'meetflow.dash.title': 'Your conference 2027',
  'meetflow.dash.reg': 'Sign-ups',
  'meetflow.dash.paid': 'Paid',
  'meetflow.dash.abs': 'Abstracts',
  'meetflow.dash.rev': 'Reviews',
  'meetflow.dash.chart': 'Registrations per day',
  'meetflow.abs.title': 'Abstract status',
  'meetflow.abs.accepted': 'Accepted',
  'meetflow.abs.review': 'In review',
  'meetflow.abs.waiting': 'Waiting',
  'meetflow.ci.title': 'Attendance by session',
  'meetflow.ci.s1': 'Opening',
  'meetflow.ci.s2': 'Session A',
  'meetflow.ci.s3': 'Poster presentations',
  'meetflow.message': 'I’d love to see how MeetFlow works. Could we arrange a demo?',

  'cookie.dialog': 'Cookie preferences',
  'cookie.title': 'Cookie Consent',
  'cookie.text1':
    'I save your cookie preferences in your browser. Optional analytics cookies help me understand website traffic.',
  'cookie.text2': 'By clicking "Accept All", you consent to the use of analytics cookies.',
  'cookie.text3': 'You can manage your preferences or learn more in the',
  'cookie.policyLink': 'Privacy Policy',
  'cookie.essential.title': 'Essential Storage (Required)',
  'cookie.essential.text': 'Saves your cookie preferences. This does not enable analytics.',
  'cookie.analytics.title': 'Analytics Cookies',
  'cookie.analytics.text':
    'Help me understand how visitors interact with my website (Google Analytics).',
  'cookie.customise': 'Customise',
  'cookie.customise.label': 'Customise cookie preferences',
  'cookie.save': 'Save settings',
  'cookie.save.label': 'Save cookie preferences',
  'cookie.reject': 'Reject All',
  'cookie.reject.label': 'Reject all non-essential cookies',
  'cookie.accept': 'Accept All',
  'cookie.accept.label': 'Accept all cookies',
  'cookie.open': 'Open cookie settings',
} as const;

export type UiKey = keyof typeof en;

// Croatian draft: formal "Vi" form, feminine job title. To be reviewed by Renata.
const hr: Record<UiKey, string> = {
  'skip.main': 'Preskočite na glavni sadržaj',

  'nav.business': 'Za obrtnike',
  'nav.services': 'Usluge',
  'nav.home': 'Početna',
  'nav.work': 'Radovi',
  'nav.pricing': 'Cjenik',
  'nav.contact': 'Kontakt',
  'nav.main': 'Glavni izbornik',
  'nav.start': 'Riješite kviz',
  'nav.toggle': 'Otvorite ili zatvorite izbornik',
  'nav.mobile': 'Mobilni izbornik',
  'nav.language': 'Jezik',

  'hero.eyebrow': 'Web za obrtnike · Zagreb',
  'hero.titleStart': 'Vaš web može raditi ',
  'hero.titleEmphasis': 'i dok ste vi zauzeti.',
  'hero.text': 'Izrađujem web-stranice na kojima klijenti mogu pregledati vaše usluge, poslati upit ili odabrati termin dok vi radite. Za znanost i obrazovanje izrađujem digitalne udžbenike i alate za konferencije.',
  'hero.talk': 'Želim web za svoj posao',
  'hero.work': 'Pogledajte moje radove',

  'cta.heading': 'Imate projekt na umu?',
  'cta.text':
    'Pošaljite mi nekoliko rečenica o svojoj ideji ili poveznicu na postojeću stranicu. Ako još tražite pravi smjer, počnite s četiri kratka pitanja.',
  'cta.button': 'Pošaljite upit',

  'card.visit': '{title}: posjetite web-stranicu (otvara se u novoj kartici)',
  'card.case': 'O projektu',

  'footer.location': 'Zagreb',
  'footer.privacy': 'Politika privatnosti',
  'footer.legal': 'Uvjeti korištenja',
  'footer.cookies': 'Postavke kolačića',

  'meta.etextbook': 'E-udžbenik · PMF',
  'meta.congress': 'Kongres · Međunarodni',
  'meta.society': 'Društvo · Europa',
  'meta.societyCroatia': 'Društvo · Hrvatska',

  'unit.projects.one': 'projekt',
  'unit.projects.few': 'projekta',
  'unit.projects.many': 'projekata',

  'work.title': 'Radovi – web-stranice, ilustracije i e-udžbenici | Renata Horvat',
  'work.description':
    'Odabrani projekti Renate Horvat: web-stranice i platforme za konferencije, znanstvena društva, sveučilišta i male tvrtke.',
  'work.keywords':
    'web dizajner Zagreb, web dizajn Hrvatska, web-stranica za konferenciju, web-stranica za društvo, web-stranica za sveučilište, web-stranica za malu tvrtku, grafički dizajner Zagreb, Renata Horvat, portfolio',
  'work.heading': 'Odabrani radovi',
  'work.intro':
    'Od prve skice do objave. Pogledajte kako sam oblikovala digitalne udžbenike, predstavila istraživačke zbirke i olakšala prijave na konferencije.',
  'work.featured': 'Izdvojeno',
  'work.previous': '← Prethodni projekt',
  'work.next': 'Sljedeći projekt →',
  'work.all': 'Projekti po područjima',
  'work.group.conference': 'Konferencije i znanstveni skupovi',
  'work.group.society': 'Društva i zbirke',
  'work.group.elearning': 'E-udžbenici',
  'work.group.business': 'Tvrtke i obrti',
  'work.group.other': 'Istraživački projekti i ustanove',
  'work.cta.heading': 'Imate sličan projekt na umu?',
  'work.cta.text':
    'Pošaljite mi nekoliko redaka o svom projektu ili ideji. Zajedno možemo dogovoriti sljedeće korake.',

  'home.title': 'Izrada web-stranica u Zagrebu | Renata Horvat',
  'home.description':
    'Renata Horvat, dizajnerica iz Zagreba s više od 20 godina iskustva. Izrada web-stranica, digitalnih udžbenika i sustava za rezervacije i konferencije.',
  'home.keywords':
    'web dizajner Zagreb, web dizajn Hrvatska, web-stranica za konferenciju, web-stranica za društvo, web-stranica za sveučilište, web-stranica za malu tvrtku, grafički dizajner Zagreb, Renata Horvat',

  'home.work.heading': 'Odabrani radovi',
  'home.work.all': 'Pogledajte sve radove',
  'meta.symposium': 'Simpozij · Međunarodni · 2027',
  'meta.handbook': 'Priručnik · Edukacija · HR / EN',
  'meta.collection': 'Zbirka · PMF',

  'home.about.portraitAlt': 'Portret Renate Horvat',
  'home.about.caption': 'Zagreb',
  'home.about.heading': 'Najviše volim kad ideja oživi.',
  'home.services.all': 'Sve usluge',
  'home.about.p1': 'Ponekad mi donesete cijeli rukopis, a ponekad samo pitate: „Može li se ovo nekako izvesti?” Taj mi je dio posebno drag. Sjednemo, skiciramo i malo po malo otkrijemo kako bi to moglo izgledati.',
  'home.about.p2': 'Više od 20 godina surađujem sa sveučilištima, znanstvenim društvima, malim tvrtkama i poduzetnicima. Dok crtam ilustraciju ili slažem web-stranicu, pitam se kako bih temu približila nekome tko se s njom susreće prvi put.',
  'home.about.p3': 'Ako vam stalno stižu slični upiti, mogu vam pomoći da uz umjetnu inteligenciju pripremite odgovore koje ćete sami pregledati i poslati.',
  'home.about.ai': 'AI i automatizacija poslovanja',
  'home.about.years': 'godina',
  'home.about.projects.one': 'odabrani projekt',
  'home.about.projects.few': 'odabrana projekta',
  'home.about.projects.many': 'odabranih projekata',
  'home.about.institutions': 'institucija',

  'meetflow.badge': 'Uskoro',
  'meetflow.title': 'MeetFlow',
  'meetflow.subtitle': 'Platforma za cjelovito upravljanje konferencijama',
  'meetflow.description':
    'U MeetFlowu ćete moći pratiti prijave i kotizacije, dodijeliti sažetke recenzentima i od prihvaćenih radova sastaviti program. Na konferenciji ćete dolaske bilježiti QR kodom, a nakon nje sudionicima izdati potvrde.',
  'meetflow.feature1': 'Prijave i kotizacije',
  'meetflow.feature2': 'Predaja i recenzija sažetaka',
  'meetflow.feature3': 'Knjiga sažetaka u PDF-u i Wordu',
  'meetflow.feature4': 'Program konferencije',
  'meetflow.feature5': 'Praćenje dolazaka',
  'meetflow.feature6': 'Glasovanje za postere',
  'meetflow.feature7': 'Na hrvatskom i engleskom jeziku',
  'meetflow.cta': 'Dogovorite prezentaciju',
  'meetflow.alt1': 'MeetFlow – nadzorna ploča konferencije',
  'meetflow.alt2': 'MeetFlow – pregled i recenzija sažetaka',
  'meetflow.alt3': 'MeetFlow – evidencija dolazaka sudionika',
  'meetflow.dash.title': 'Vaša konferencija 2027',
  'meetflow.dash.reg': 'Prijave',
  'meetflow.dash.paid': 'Plaćeno',
  'meetflow.dash.abs': 'Sažeci',
  'meetflow.dash.rev': 'Recenzije',
  'meetflow.dash.chart': 'Prijave po danima',
  'meetflow.abs.title': 'Status sažetaka',
  'meetflow.abs.accepted': 'Prihvaćeno',
  'meetflow.abs.review': 'U recenziji',
  'meetflow.abs.waiting': 'Na čekanju',
  'meetflow.ci.title': 'Prisutnost po sesijama',
  'meetflow.ci.s1': 'Otvaranje',
  'meetflow.ci.s2': 'Sesija A',
  'meetflow.ci.s3': 'Posterska izlaganja',
  'meetflow.message': 'Želim pogledati kako radi MeetFlow. Molim vas da mi predložite termin za prezentaciju.',

  'cookie.dialog': 'Postavke kolačića',
  'cookie.title': 'Pristanak na kolačiće',
  'cookie.text1':
    'Vaše postavke kolačića spremam u vašem pregledniku. Neobavezni analitički kolačići pomažu mi razumjeti posjećenost web-stranice.',
  'cookie.text2': 'Klikom na „Prihvatite sve” pristajete na korištenje analitičkih kolačića.',
  'cookie.text3': 'Postavke kolačića možete prilagoditi. Više informacija pronađite u',
  'cookie.policyLink': 'Politici privatnosti',
  'cookie.essential.title': 'Nužna pohrana (obavezna)',
  'cookie.essential.text': 'Sprema vaše postavke kolačića. Ne uključuje analitiku.',
  'cookie.analytics.title': 'Analitički kolačići',
  'cookie.analytics.text':
    'Pomažu mi razumjeti kako posjetitelji koriste moju web-stranicu (Google Analytics).',
  'cookie.customise': 'Prilagodite',
  'cookie.customise.label': 'Prilagodite postavke kolačića',
  'cookie.save': 'Spremi postavke',
  'cookie.save.label': 'Spremi postavke kolačića',
  'cookie.reject': 'Odbijte sve',
  'cookie.reject.label': 'Odbijte sve neobavezne kolačiće',
  'cookie.accept': 'Prihvatite sve',
  'cookie.accept.label': 'Prihvatite sve kolačiće',
  'cookie.open': 'Otvorite postavke kolačića',
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, hr };
