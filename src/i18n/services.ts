export const serviceGroups = [
  ['web', 'shop', 'apps'],
  ['ai', 'booking', 'ads'],
  ['graphic', 'book', 'conference'],
] as const;

export type ServiceId = typeof serviceGroups[number][number];

export const services = {
  hr: {
    title: 'Usluge · Web, dizajn i automatizacija | Renata Horvat',
    intro: 'Dobar dizajn počinje razumijevanjem ljudi. Zato prije prve skice želim upoznati vaš posao, vaše korisnike i ono što im želite olakšati.',
    heading: 'Što možemo', emphasis: 'napraviti zajedno?',
    groups: ['Web i aplikacije', 'Poslovanje i promocija', 'Dizajn i znanje'],
    items: {
      web: ['Izrada web-stranica', 'Izrađujem nove web-stranice i dorađujem postojeće kako bi posjetitelji lako pronašli vaše usluge i javili vam se.', 'Pogledajte Mirisne potpise'],
      shop: ['Izrada manjih web-trgovina', 'Pomažem vam predstaviti proizvode i povezati narudžbe, plaćanje i dostavu.', 'Želim web-trgovinu'],
      apps: ['Poslovne aplikacije po mjeri', 'Izrađujem alate za prijave, evidencije i pretraživanje podataka te digitalne zbirke za istraživače i ustanove.', 'Opišite svoju ideju'],
      ai: ['AI i automatizacija poslovanja', 'Povezujem alate koje koristite. Chatbot može odgovarati na česta pitanja, a AI pripremiti odgovor na upit koji ćete pregledati prije slanja.', 'Pogledajte primjere'],
      booking: ['Online rezervacije', 'Klijenti biraju slobodan termin na vašem webu, a potvrde i podsjetnici mogu se slati automatski.', 'Želim online rezervacije'],
      ads: ['Oglašavanje i društvene mreže', 'Za male tvrtke i obrtnike osmišljavam objave, vodim profile i oglašavam usluge na Facebooku i Googleu.', 'Pošaljite upit za kampanju'],
      graphic: ['Grafički dizajn i ilustracije', 'Dizajniram logotipe i promotivne materijale. Znanstvene podatke prikazujem infografikama, a najviše me veseli kad jednim crtežom objasnim cijeli proces.', 'Pogledajte moje radove'],
      book: ['Digitalni udžbenici', 'Vaš rukopis pretvaram u digitalni udžbenik s pretraživim poglavljima, ilustracijama i kvizovima za ponavljanje.', 'Otvorite projekt Genetika'],
      conference: ['Web-stranice i alati za konferencije', 'Izrađujem web-stranice konferencija i razvijam MeetFlow, platformu za prijave sudionika, predaju sažetaka, recenzije i izdavanje potvrda.', 'Pogledajte projekt IST 2027'],
    },
    platform: 'Upoznajte MeetFlow',
    review: {
      title: 'Analiza postojeće web-stranice',
      text: 'Pregledat ću sadržaj, navigaciju i prikaz na mobitelu. Dobit ćete popis dorada po važnosti.',
      link: 'Zatražite analizu',
      message: 'Zanima me analiza postojeće web stranice.'
    },
    ai: 'Na što vam odlazi previše vremena?',
    automationIntro: 'Evo pet primjera kako vam web-stranica može olakšati svakodnevni posao.',
    examples: [
      {
        need: 'booking',
        title: 'Rezervacije termina i podsjetnici',
        text: 'Klijentica nakon posla želi na šišanje. Na stranici salona bira frizera i slobodan termin. Vama se termin upisuje u kalendar, a njoj stižu potvrda i podsjetnik.',
        flow: ['Odabir usluge', 'Slobodni termini', 'Upis u kalendar', 'Potvrda i podsjetnik'],
        link: 'Želim omogućiti rezervacije'
      },
      {
        need: 'chatbot',
        title: 'Chatbot za česta pitanja',
        text: 'Radi li ordinacija petkom poslijepodne? Kako mogu promijeniti termin? Chatbot odgovara prema informacijama koje ste odobrili. Za pitanja koja traže procjenu stomatologa upućuje osobu na izravan razgovor s ordinacijom.',
        flow: ['Pitanje posjetitelja', 'Provjera dostupnih informacija', 'Odgovor ili uputa za kontakt'],
        link: 'Zanima me chatbot'
      },
      {
        need: 'automation',
        link: 'Želim pomoć pri obradi upita',
        title: 'Odgovori na upite klijenata',
        text: 'Klijent pita što uključuje vaša usluga i koliko traje izrada. AI može iz vaše ponude pripremiti nacrt odgovora i označiti što još treba provjeriti. Vi dopunite odgovor i pošaljete ga.',
        flow: ['Stiže upit', 'AI priprema nacrt', 'Vi provjeravate odgovor', 'Klijent dobiva poruku']
      },
      {
        need: 'automation',
        link: 'Želim povezati web-trgovinu',
        title: 'Narudžbe u web-trgovini',
        text: 'Kad kupac naruči proizvod, trgovina mu može poslati potvrdu, a vama pripremiti popis za pakiranje. Kad dostavna služba preuzme paket, kupac dobiva poveznicu za praćenje pošiljke.',
        flow: ['Nova narudžba', 'Potvrda kupcu', 'Priprema i slanje paketa', 'Poveznica za praćenje']
      },
      {
        need: 'automation',
        link: 'Želim pojednostavniti prijave',
        title: 'Prijave na radionice',
        text: 'AI iz upita može izdvojiti željeni termin i broj polaznika. Kad potvrdite da ima mjesta, sustav može evidentirati prijavu, poslati potvrdu e-poštom i dan prije radionice podsjetiti polaznika SMS-om.',
        flow: ['Upit za radionicu', 'AI izdvaja podatke', 'Vi potvrđujete prijavu', 'Potvrda i podsjetnik']
      }
    ],
    privacyTitle: 'Kako štitim vaše podatke',
    privacyText: 'Dogovaramo koji su podaci potrebni, tko im ima pristup i što ostaje izvan alata umjetne inteligencije. Za prvi razgovor dovoljan je opis posla bez osobnih podataka klijenata.',
    process: 'Od ideje do rješenja',
    steps: [
      ['Upoznajmo vaš posao', 'Kome se obraćate? Što bi toj osobi olakšalo sljedeći korak?'],
      ['Odaberimo sadržaj', 'Pregledavamo vaše materijale i biramo što nam treba za prvu verziju.'],
      ['Osmislimo rješenje', 'Predlažem pristup i šaljem vam ponudu s opisom posla, cijenom i rokovima.'],
      ['Oživimo ideju', 'Izrađujem prvu verziju. Isprobavamo je na vašim primjerima i dorađujemo detalje.'],
      ['Krenimo u primjenu', 'Nakon vašeg odobrenja predajem vam projekt i pokazujem kako se njime služiti.']
    ],
    cta: 'Istražimo mogućnosti', prices: 'Pogledajte pakete i cijene', question: 'Što biste voljeli ostvariti?',
    message: 'Zanima me automatizacija poslovanja. Možemo li dogovoriti kratak razgovor?',
    ads: 'Zanima me oglasna kampanja. Koje su vam informacije potrebne za ponudu?'
  },
  en: {
    title: 'Services · Web design, illustration and automation | Renata Horvat',
    heading: 'What can we', emphasis: 'create together?',
    intro: 'Before I start sketching, I’d like to hear about your work, who it’s for and what you’d like to make easier for them.',
    groups: ['Web and apps', 'Business and marketing', 'Design and learning'],
    items: {
      web: ['Website design', 'I build and improve websites so visitors can find your services and get in touch.', 'Explore Fragrant Signatures'],
      shop: ['Small online shops', 'I help you showcase your products and connect orders, payments and delivery.', 'Plan my online shop'],
      apps: ['Custom business apps', 'I build tools for registrations, record keeping and data searches, including digital collections for researchers and institutions.', 'Tell me about your idea'],
      ai: ['AI and automation', 'I connect the tools you use. A chatbot can answer common questions and AI can draft replies for you to review before sending.', 'See examples'],
      booking: ['Online bookings', 'Clients can choose an available time on your site and receive automatic confirmations and reminders.', 'Set up online booking'],
      ads: ['Advertising and social media', 'I plan posts, manage social media accounts and run Facebook and Google Ads campaigns for small businesses and sole traders.', 'Ask about a campaign'],
      graphic: ['Graphic design and illustration', 'I design logos and print materials, draw scientific illustrations and turn research data into infographics. My favourite challenge is explaining a whole process in a single drawing.', 'Browse my work'],
      book: ['Digital textbooks', 'I turn manuscripts into searchable online textbooks with illustrations, glossaries and short quizzes to help students revise.', 'See the genetics textbook'],
      conference: ['Conference websites and management tools', 'I build conference websites and I’m developing MeetFlow to help organisers manage registration, abstract submission, peer review and attendance certificates.', 'Explore IST 2027'],
    },
    platform: 'Discover MeetFlow',
    review: {
      title: 'Website review',
      text: 'I’ll review your content and navigation and see how your site works on a phone. You’ll get a list of changes in order of priority.',
      link: 'Request a website review',
      message: 'I’d like a review of my current website.'
    },
    ai: 'Which tasks take up too much of your day?',
    automationIntro: 'Think of a task you do over and over. Here are five ways your website could help.',
    examples: [
      {
        need: 'booking', title: 'Appointments and reminders',
        text: 'A client wants a haircut after work. They choose a stylist and a time on your website. The booking goes straight into your calendar and your client gets a confirmation and a reminder.',
        flow: ['Choose a service', 'Find a time', 'Add to calendar', 'Send confirmation and reminder'],
        link: 'Set up online booking'
      },
      {
        need: 'chatbot', title: 'A chatbot for common questions',
        text: '“Are you open on Friday afternoons?” “How do I change my appointment?” A chatbot answers using information your practice has approved. If someone needs advice from a dentist, it directs them to your team.',
        flow: ['Patient asks a question', 'Check approved information', 'Reply or refer to the team'],
        link: 'Ask about a chatbot'
      },
      {
        need: 'automation', title: 'Replies to enquiries',
        text: 'A client asks what’s included and how long the work will take. AI can draft a reply using your service details and flag anything that needs checking. You decide what to send.',
        flow: ['Enquiry arrives', 'AI drafts a reply', 'You check the details', 'You send the reply'],
        link: 'Get help with enquiries'
      },
      {
        need: 'automation', title: 'Online orders',
        text: 'When someone places an order, your shop can email a confirmation and prepare a packing list. Once the courier collects the parcel, the customer gets a tracking link.',
        flow: ['Order placed', 'Confirmation sent', 'Parcel dispatched', 'Tracking link sent'],
        link: 'Connect my online shop'
      },
      {
        need: 'automation', title: 'Workshop bookings',
        text: 'AI can pick out the preferred date and group size from an enquiry. Once you confirm there’s room, the system can log the booking, email a confirmation and send a text reminder the day before.',
        flow: ['Booking enquiry', 'AI extracts the details', 'You confirm availability', 'Confirmation and reminder'],
        link: 'Simplify workshop bookings'
      }
    ],
    privacyTitle: 'Keeping your data safe',
    privacyText: 'Before connecting any tools, we agree on what information we need, who can access it and what stays out of AI tools. For our first conversation, just describe the task and leave out your clients’ personal details.',
    process: 'How we’ll work together',
    steps: [
      ['Getting to know you', 'Who are you trying to reach? What would you like them to be able to do?'],
      ['Choosing the content', 'We look at what you already have and decide what we’ll need for the first version.'],
      ['A plan and a quote', 'I’ll set out what I suggest, what it will cost and when it will be ready.'],
      ['Trying it out', 'I’ll build a first version. We’ll test it together using examples from your work.'],
      ['Handing over', 'Once you’re happy with the result, I’ll hand everything over and show you how to use it.']
    ],
    cta: 'Talk to me about automation', prices: 'See packages and prices', question: 'What would you like to make easier?',
    message: 'I’d like to automate part of my work. Could we arrange a quick chat?',
    ads: 'I’m interested in running an ad campaign. What do you need to know to put together a quote?'
  }
} as const;
