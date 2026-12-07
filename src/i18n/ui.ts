export const languages = {
  sk: 'Slovensky',
  en: 'English'
} as const;

export const defaultLang = 'sk' as const;

export type Lang = keyof typeof languages;

export const ui = {
  sk: {
    // Navigation
    'nav.home': 'Úvodná stránka',
    'nav.roomOverview': 'Prehľad miestností',
    'nav.roomEquipment': 'Zariadenie miestností',
    'nav.supportServices': 'Obed a občerstvenie',
    'nav.pricing': 'Cenník',
    'nav.photoGallery': 'Fotogaléria',
    'nav.contact': 'Kontakt',
    'nav.parking': 'Parkovanie',
    'nav.submenu': 'podmenu',

    // Common UI
    'ui.siteName': 'NIKAR Training Center',

    // Page titles
    'page.home.title': 'Prenájom školiacich priestorov v Bratislave',
    'page.roomOverview.title': 'Prehľad miestností',
    'page.roomEquipment.title': 'Zariadenie miestností',
    'page.supportServices.title': 'Obed a občerstvenie',
    'page.pricing.title': 'Cenník',
    'page.photoGallery.title': 'Fotogaléria',
    'page.contact.title': 'Kontakt',
    'page.parking.title': 'Parkovanie (autá, motorky a bicykle)',

    // Page descriptions
    'page.home.description': 'Vitajte v NIKAR Training Center - profesionálne školiace priestory v Bratislave.',
    'page.roomOverview.description': 'Prehľad dostupných školiacich miestností.',
    'page.roomEquipment.description': 'Zariadenie a vybavenie našich školiacich miestností.',
    'page.supportServices.description': 'Obed a občerstvenie pre vaše školenia a konferencie.',
    'page.pricing.description': 'Cenník prenájmu školiacich miestností.',
    'page.photoGallery.description': 'Fotogaléria našich priestorov.',
    'page.contact.description': 'Kontaktujte nás pre rezerváciu alebo otázky.',
    'page.parking.description': 'Informácie o parkovaní pri NIKAR Training Center.',

    // Gallery categories
    'gallery.category.premises': 'PRIESTORY',
    'gallery.category.saleExhibition': 'PREDAJNÁ VÝSTAVA',
    'gallery.category.exhibition': 'VÝSTAVA',
    'gallery.category.opening': 'OTVORENIE',

    // Album pages
    'album.backToGallery': 'Späť na galériu',
    'album.photosCount': 'fotografií',
    'album.photoAlt': '{title} – fotografia {n} z {total}',

    // Lightbox
    'lightbox.label': 'Prehliadač fotografií',
    'lightbox.close': 'Zavrieť',
    'lightbox.prev': 'Predchádzajúca fotografia',
    'lightbox.next': 'Nasledujúca fotografia',

    // Home page
    'home.intro': 'Profesionálny prenájom školiacich priestorov v Bratislave | NIKAR Training Center',
    'home.introDetail': 'Nikar Training Center vám ponúka prenájom profesionálnych školiacich priestorov v strategickej lokalite Bratislavy. Naším cieľom je vytvoriť pre vás a vašich klientov prostredie, ktoré podporuje efektivitu, vzdelávanie a maximálne sústredenie.',
    'home.slogan.for': 'For',
    'home.slogan.training': 'Training',
    'home.slogan.excellence': 'Excellence',
    'home.featuredGallery': 'Z našej galérie',
    'home.cta.rooms': 'Pozrite si naše miestnosti',
    'home.cta.pricing': 'Zobraziť cenník',
    'home.partners': 'Partneri',
    'home.about.title': 'Prečo si vybrať naše priestory?',
    'home.about.intro': 'Hľadáte ideálne miesto pre váš ďalší kurz, workshop alebo firemnú poradu? Naše moderné školiace miestnosti sú navrhnuté tak, aby spĺňali požiadavky aj tých najnáročnejších lektorov.',
    'home.about.rooms.label': 'Kompletne vybavené miestnosti:',
    'home.about.rooms.text': 'Každá sála disponuje modernou audiovizuálnou technikou, vysokorýchlostným Wi-Fi pripojením a klimatizáciou.',
    'home.about.capacity.label': 'Flexibilná kapacita:',
    'home.about.capacity.text': 'Ponúkame výber z viacerých miestností (Hnedá, Zelená, Žltá, Modrá), ktoré vieme prispôsobiť počtu vašich účastníkov.',
    'home.about.access.label': 'Dostupnosť a parkovanie:',
    'home.about.access.text': 'Nachádzame sa na Liptovskej ulici s výborným prístupom a zabezpečeným parkovaním pre organizátorov aj hostí.',
    'home.about.service.label': 'Kompletný servis:',
    'home.about.service.text': 'Zabezpečíme pre vás catering, občerstvenie počas prestávok (coffee break) aj obedové menu, aby vaša akcia prebehla bez starostí.',
    'home.services.title': 'Konferenčné priestory pre každú príležitosť',
    'home.services.text': 'Naše konferenčné priestory v Bratislave sú vhodné pre širokú škálu podujatí – od odborných IT kurzov a certifikačných školení až po mäkké zručnosti (soft-skills) a strategické workshopy. Vďaka profesionálnemu prístupu NIKAR Training Center získate partnera, ktorý rozumie potrebám moderného vzdelávania. Vaša spokojnosť a úspech vášho školenia sú pre nás prioritou.',
    'home.heroAlt': 'Pracovné stretnutie na zelenej terase NIKAR Training Center',
    'home.gallery.teamBuildingAlt': 'Teambuildingová aktivita účastníkov školenia na terase',
    'home.gallery.trainerAlt': 'Lektor prezentuje na interaktívnej obrazovke počas školenia',
    'home.gallery.workshopAlt': 'Účastníci workshopu diskutujú pri stole v školiacej miestnosti',
    'home.partner.kcckbAlt': 'Kompetenčné a certifikačné centrum kybernetickej bezpečnosti',

    // Pricing page
    'pricing.roomRentals': 'Prenájom miestností',
    'pricing.catering': 'Catering a občerstvenie',
    'pricing.intro': 'Ponúkame flexibilné cenové možnosti pre prenájom školiacich priestorov a doplnkové služby.',
    'pricing.table.room': 'Školiaca miestnosť',
    'pricing.table.size': 'Veľkosť miestnosti',
    'pricing.table.seating': 'Sedenie do „U“',
    'pricing.table.pricePerDay': 'Cena za jeden deň (8:00 – 17:00)*',
    'pricing.catering.item': 'Obed a občerstvenie',
    'pricing.catering.price': 'Cena',
    'pricing.catering.note': '*Možnosť dohodnúť individuálny rozsah občerstvenia',
    'pricing.disclaimer.vat': 'Všetky ceny sú uvedené bez DPH.',
    'pricing.disclaimer.hours': '* Cena za jeden deň platí v čase od 8:00 do 17:00 hod.',
    'pricing.disclaimer.individual': 'V prípade záujmu o využitie miestnosti v inom čase je možná individuálna dohoda.',
    'pricing.year': 'Cenník platí pre rok 2026.',

    // Room Overview page
    'roomOverview.intro': 'Ponúkame rôzne veľkosti miestností pre školenia, semináre a firemné stretnutia. Vyberte si priestor, ktorý najlepšie vyhovuje vašim potrebám.',
    'roomOverview.equipmentTable': 'Porovnanie vybavenia miestností',
    'roomOverview.comparison': 'Porovnanie miestností',
    'roomOverview.cta': 'Pre aktuálne ceny navštívte náš',
    'roomOverview.pricingLink': 'cenník',
    'roomOverview.floorplans': 'Pôdorysy',
    'roomOverview.floorplan.floor1': '1. poschodie',
    'roomOverview.floorplan.floor2': '2. poschodie',
    'roomOverview.floorplan.cafeteria': 'Kaviareň',

    // Room details
    'room.backToOverview': 'Späť na prehľad miestností',
    'room.otherRooms': 'Ďalšie miestnosti',
    'room.metaDescription': '{name} - {size} m², kapacita {capacity}',
    'room.equipmentHeading': 'Vybavenie {color} školiacej miestnosti',
    'room.capacityLabel': 'Počet miest pri sedení do „U“',
    'room.seats': '{n} miest',
    'room.photoAlt.main': '{name} – hlavná fotografia',
    'room.photoAlt.photo': '{name} – fotografia {n}',
    'room.photoAlt.floorplan': '{name} – pôdorys poschodia',
    // Room colour as used in 'room.equipmentHeading' (genitive in Slovak)
    'room.color.brown': 'hnedej',
    'room.color.green': 'zelenej',
    'room.color.yellow': 'žltej',
    'room.color.blue': 'modrej',

    // Room feature labels
    'room.feature.label': 'Vlastnosť',
    'room.feature.size': 'Veľkosť',
    'room.feature.capacity': 'Kapacita',
    'room.feature.smartTV': 'Smart TV',
    'room.feature.tvScreen': 'TV obrazovka',
    'room.feature.secondaryScreen': 'Sekundárna obrazovka',
    'room.feature.flipchart': 'Flipchart',
    'room.feature.wifi': 'WiFi',
    'room.feature.extraTrainingSpace': 'Možnosť ďalšieho školiaceho priestoru',
    'room.feature.terraceAccess': 'Priamy vstup na terasu',
    'room.feature.barrierFree': 'Bezbariérový prístup',
    'room.feature.airConditioning': 'Klimatizácia',
    'room.feature.audioSystem': 'Audio systém',

    // Room Equipment page
    'roomEquipment.intro': 'Všetky naše miestnosti sú vybavené moderným zariadením pre profesionálne školenia a prezentácie.',
    'roomEquipment.additionalNote': 'Ďalšie vybavenie na požiadanie',
    'roomEquipment.additionalText': 'Pre špeciálne požiadavky nás kontaktujte. Radi vám pripravíme miestnosť presne podľa vašich potrieb.',
    'roomEquipment.brandLogoAlt': 'Logo {brand}',

    // Support Services page
    'supportServices.refreshments': 'Občerstvenie',
    'supportServices.refreshments.water': 'Minerálna voda 2x0,7l',
    'supportServices.refreshments.hotDrinks': 'Teplé nápoje 2x',
    'supportServices.refreshments.coffee': 'Káva',
    'supportServices.refreshments.cappuccino': 'Cappuccino',
    'supportServices.refreshments.coffeeChocolate': 'Káva s čokoládou',
    'supportServices.refreshments.chocolate': 'Čokoláda',
    'supportServices.refreshments.chocomilk': 'Čokomlieko',
    'supportServices.refreshments.tea': 'Čaj',
    'supportServices.refreshments.biscuits': 'Sušienky',
    'supportServices.refreshments.fruits': 'Ovocie',
    'supportServices.dining': 'Jedáleň',
    'supportServices.dining.soup': 'Polievka',
    'supportServices.dining.mainMeals': 'Hlavné jedlá',
    'supportServices.dining.meatVeggie': 'mäsová a vegetariánska možnosť',
    'supportServices.dining.salad': 'Šalát ako príloha',
    'supportServices.dining.dessert': 'Dezert',
    'supportServices.dining.softDrinks': 'Nealkoholické nápoje',
    'supportServices.dining.glutenFree': 'Bezlepkové obedy a občerstvenie zabezpečíme na požiadanie.',
    'supportServices.pricingNote': 'Kompletný cenník služieb nájdete na stránke',
    'supportServices.pricingLink': 'Cenník',

    // Contact page
    'contact.intro': 'Máte záujem o prenájom našich priestorov? Kontaktujte nás pre nezáväznú ponuku alebo rezerváciu.',
    'contact.addressLabel': 'Adresa',
    'contact.address': 'NIKAR s.r.o. \nLiptovská 10, \n821 09 Bratislava',
    'contact.phoneLabel': 'Telefón',
    'contact.phone': '+421 254 642 652',
    'contact.emailLabel': 'E-mail',
    'contact.email': 'info@nikar.sk',
    'contact.hoursLabel': 'Otváracie hodiny',
    'contact.hours': 'Pondelok - Piatok: 8:00 - 17:00',
    'contact.mapTitle': 'Kde nás nájdete',

    // Cookie consent
    'cookie.message': 'Táto stránka používa cookies na analýzu návštevnosti a zobrazenie mapy Google. Cookies nám pomáhajú zlepšovať naše služby.',
    'cookie.accept': 'Súhlasím',
    'cookie.reject': 'Odmietnuť',
    'cookie.privacyNote': 'Analytické cookies sa načítajú len s vaším súhlasom.',
    'cookie.settings': 'Nastavenia cookies',
    'cookie.map.consentNeeded': 'Mapa Google sa zobrazí po prijatí cookies.',
    'cookie.map.show': 'Prijať cookies a zobraziť mapu',
    'cookie.map.open': 'Otvoriť v Mapách Google',

    // Google reviews
    'reviews.title': 'Čo o nás hovoria klienti',
    'reviews.titleRatingOnly': 'Naše hodnotenie na Google',
    'reviews.label.excellent': 'Vynikajúce',
    'reviews.label.veryGood': 'Veľmi dobré',
    'reviews.label.good': 'Dobré',
    'reviews.basedOn.one': 'na základe {count} recenzie',
    'reviews.basedOn.other': 'na základe {count} recenzií',
    'reviews.starsLabel': 'Hodnotenie {rating} z 5 hviezdičiek',
    'reviews.seeAll': 'Všetky recenzie na Google',
    'reviews.write': 'Napísať recenziu',
    'reviews.listLabel': 'Recenzie z Google',
    'reviews.prev': 'Predchádzajúce recenzie',
    'reviews.next': 'Ďalšie recenzie',
    'reviews.readMore': 'Čítať viac',
    'reviews.readLess': 'Zobraziť menej',
    'reviews.translated': 'Preložené Googlom',
    'reviews.ratingOnly': 'Tento používateľ zanechal iba hodnotenie.'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.roomOverview': 'Room Overview',
    'nav.roomEquipment': 'Room Equipment',
    'nav.supportServices': 'Lunch & Refreshments',
    'nav.pricing': 'Pricing',
    'nav.photoGallery': 'Photo Gallery',
    'nav.contact': 'Contact',
    'nav.parking': 'Parking',
    'nav.submenu': 'submenu',

    // Common UI
    'ui.siteName': 'NIKAR Training Center',

    // Page titles
    'page.home.title': 'Training Room Rental in Bratislava',
    'page.roomOverview.title': 'Room Overview',
    'page.roomEquipment.title': 'Room Equipment',
    'page.supportServices.title': 'Lunch & Refreshments',
    'page.pricing.title': 'Pricing',
    'page.photoGallery.title': 'Photo Gallery',
    'page.contact.title': 'Contact',
    'page.parking.title': 'Parking (cars, motorcycles and bicycles)',

    // Page descriptions
    'page.home.description': 'Welcome to NIKAR Training Center - professional training facilities in Bratislava.',
    'page.roomOverview.description': 'Overview of available training rooms.',
    'page.roomEquipment.description': 'Equipment and amenities of our training rooms.',
    'page.supportServices.description': 'Lunch and refreshments for your training and conferences.',
    'page.pricing.description': 'Pricing for training room rentals.',
    'page.photoGallery.description': 'Photo gallery of our facilities.',
    'page.contact.description': 'Contact us for reservations or inquiries.',
    'page.parking.description': 'Parking information for NIKAR Training Center.',

    // Gallery categories
    'gallery.category.premises': 'PREMISES',
    'gallery.category.saleExhibition': 'SALE EXHIBITION',
    'gallery.category.exhibition': 'EXHIBITION',
    'gallery.category.opening': 'OPENING',

    // Album pages
    'album.backToGallery': 'Back to Gallery',
    'album.photosCount': 'photos',
    'album.photoAlt': '{title} – photo {n} of {total}',

    // Lightbox
    'lightbox.label': 'Photo viewer',
    'lightbox.close': 'Close',
    'lightbox.prev': 'Previous photo',
    'lightbox.next': 'Next photo',

    // Home page
    'home.intro': 'Professional Training Room Rental in Bratislava | NIKAR Training Center',
    'home.introDetail': 'Nikar Training Center offers professional training facilities for rent in a strategic location in Bratislava. Our goal is to create an environment that supports efficiency, education, and maximum focus for you and your clients.',
    'home.slogan.for': 'For',
    'home.slogan.training': 'Training',
    'home.slogan.excellence': 'Excellence',
    'home.featuredGallery': 'From Our Gallery',
    'home.cta.rooms': 'Explore Our Rooms',
    'home.cta.pricing': 'View Pricing',
    'home.partners': 'Partners',
    'home.about.title': 'Why Choose Our Facilities?',
    'home.about.intro': 'Looking for the ideal venue for your next course, workshop, or corporate meeting? Our modern training rooms are designed to meet the demands of even the most discerning trainers.',
    'home.about.rooms.label': 'Fully equipped rooms:',
    'home.about.rooms.text': 'Each room features modern audiovisual technology, high-speed Wi-Fi, and air conditioning.',
    'home.about.capacity.label': 'Flexible capacity:',
    'home.about.capacity.text': 'We offer a selection of rooms (Brown, Green, Yellow, Blue) that can be adapted to your number of participants.',
    'home.about.access.label': 'Accessibility and parking:',
    'home.about.access.text': 'Located on Liptovská Street with excellent access and secure parking for organizers and guests.',
    'home.about.service.label': 'Complete service:',
    'home.about.service.text': 'We provide catering, coffee break refreshments, and lunch menus so your event runs without worries.',
    'home.services.title': 'Conference Facilities for Every Occasion',
    'home.services.text': 'Our conference facilities in Bratislava are suitable for a wide range of events — from professional IT courses and certification training to soft skills and strategic workshops. With the professional approach of NIKAR Training Center, you gain a partner who understands the needs of modern education. Your satisfaction and the success of your training are our priority.',
    'home.heroAlt': 'Business meeting on the green terrace of NIKAR Training Center',
    'home.gallery.teamBuildingAlt': 'Team-building activity with training participants on the terrace',
    'home.gallery.trainerAlt': 'Trainer presenting on an interactive screen during a training session',
    'home.gallery.workshopAlt': 'Workshop participants in discussion around a table in a training room',
    'home.partner.kcckbAlt': 'Competence and Certification Center for Cyber Security',

    // Pricing page
    'pricing.roomRentals': 'Room Rentals',
    'pricing.catering': 'Catering & Refreshments',
    'pricing.intro': 'We offer flexible pricing options for training room rentals and additional services.',
    'pricing.table.room': 'Training Room',
    'pricing.table.size': 'Room size',
    'pricing.table.seating': 'U-shape seating',
    'pricing.table.pricePerDay': 'Price per day (8:00-17:00)*',
    'pricing.catering.item': 'Lunch and Refreshments',
    'pricing.catering.price': 'Price',
    'pricing.catering.note': '*Option to arrange individual refreshment packages',
    'pricing.disclaimer.vat': 'All prices are listed without VAT.',
    'pricing.disclaimer.hours': '* Price per day applies from 8:00 AM to 5:00 PM.',
    'pricing.disclaimer.individual': 'Individual arrangements are possible for use outside these hours.',
    'pricing.year': 'Price list valid for 2026.',

    // Room Overview page
    'roomOverview.intro': 'We offer various room sizes for training sessions, seminars, and corporate meetings. Choose the space that best suits your needs.',
    'roomOverview.equipmentTable': 'Room Equipment Comparison',
    'roomOverview.comparison': 'Room Comparison',
    'roomOverview.cta': 'For current prices, visit our',
    'roomOverview.pricingLink': 'pricing page',
    'roomOverview.floorplans': 'Floor Plans',
    'roomOverview.floorplan.floor1': '1st Floor',
    'roomOverview.floorplan.floor2': '2nd Floor',
    'roomOverview.floorplan.cafeteria': 'Cafeteria',

    // Room details
    'room.backToOverview': 'Back to Room Overview',
    'room.otherRooms': 'Other rooms',
    'room.metaDescription': '{name} - {size} m², capacity {capacity}',
    'room.equipmentHeading': '{color} training room equipment',
    'room.capacityLabel': 'Capacity (U-shape seating)',
    'room.seats': '{n} seats',
    'room.photoAlt.main': '{name} – main photo',
    'room.photoAlt.photo': '{name} – photo {n}',
    'room.photoAlt.floorplan': '{name} – floor plan',
    // Room colour as used in 'room.equipmentHeading'
    'room.color.brown': 'Brown',
    'room.color.green': 'Green',
    'room.color.yellow': 'Yellow',
    'room.color.blue': 'Blue',

    // Room feature labels
    'room.feature.label': 'Feature',
    'room.feature.size': 'Size',
    'room.feature.capacity': 'Capacity',
    'room.feature.smartTV': 'Smart TV',
    'room.feature.tvScreen': 'TV Screen',
    'room.feature.secondaryScreen': 'Secondary Screen',
    'room.feature.flipchart': 'Flipchart',
    'room.feature.wifi': 'WiFi',
    'room.feature.extraTrainingSpace': 'Option for extra training space',
    'room.feature.terraceAccess': 'Direct terrace access',
    'room.feature.barrierFree': 'Barrier-free access',
    'room.feature.airConditioning': 'Air Conditioning',
    'room.feature.audioSystem': 'Audio System',

    // Room Equipment page
    'roomEquipment.intro': 'All our rooms are equipped with modern equipment for professional training and presentations.',
    'roomEquipment.additionalNote': 'Additional Equipment on Request',
    'roomEquipment.additionalText': 'For special requirements, please contact us. We will be happy to prepare the room according to your specific needs.',
    'roomEquipment.brandLogoAlt': '{brand} logo',

    // Support Services page
    'supportServices.refreshments': 'Refreshments',
    'supportServices.refreshments.water': 'Mineral water 2x0.7l',
    'supportServices.refreshments.hotDrinks': 'Hot drinks 2x',
    'supportServices.refreshments.coffee': 'Coffee',
    'supportServices.refreshments.cappuccino': 'Cappuccino',
    'supportServices.refreshments.coffeeChocolate': 'Coffee with chocolate',
    'supportServices.refreshments.chocolate': 'Chocolate',
    'supportServices.refreshments.chocomilk': 'Chocomilk',
    'supportServices.refreshments.tea': 'Tea',
    'supportServices.refreshments.biscuits': 'Biscuits',
    'supportServices.refreshments.fruits': 'Fruits',
    'supportServices.dining': 'Dining',
    'supportServices.dining.soup': 'Soup',
    'supportServices.dining.mainMeals': 'Main meals',
    'supportServices.dining.meatVeggie': 'meat and veggie option',
    'supportServices.dining.salad': 'Side dish salad',
    'supportServices.dining.dessert': 'Dessert',
    'supportServices.dining.softDrinks': 'Soft drinks',
    'supportServices.dining.glutenFree': 'Gluten-free diet lunch and refreshments we arrange upon request.',
    'supportServices.pricingNote': 'Complete service pricing available on our',
    'supportServices.pricingLink': 'Pricing page',

    // Contact page
    'contact.intro': 'Interested in renting our facilities? Contact us for a non-binding quote or reservation.',
    'contact.addressLabel': 'Address',
    'contact.address': 'NIKAR s.r.o. \nLiptovská 10, \n821 09 Bratislava',
    'contact.phoneLabel': 'Phone',
    'contact.phone': '+421 254 642 652',
    'contact.emailLabel': 'Email',
    'contact.email': 'info@nikar.sk',
    'contact.hoursLabel': 'Opening Hours',
    'contact.hours': 'Monday - Friday: 8:00 AM - 5:00 PM',
    'contact.mapTitle': 'Find us',

    // Cookie consent
    'cookie.message': 'This website uses cookies for traffic analysis and to display Google Maps. Cookies help us improve our services.',
    'cookie.accept': 'Accept',
    'cookie.reject': 'Reject',
    'cookie.privacyNote': 'Analytics cookies are loaded only with your consent.',
    'cookie.settings': 'Cookie settings',
    'cookie.map.consentNeeded': 'The Google map is shown once you accept cookies.',
    'cookie.map.show': 'Accept cookies and show map',
    'cookie.map.open': 'Open in Google Maps',

    // Google reviews
    'reviews.title': 'What our clients say',
    'reviews.titleRatingOnly': 'Our rating on Google',
    'reviews.label.excellent': 'Excellent',
    'reviews.label.veryGood': 'Very good',
    'reviews.label.good': 'Good',
    'reviews.basedOn.one': 'based on {count} review',
    'reviews.basedOn.other': 'based on {count} reviews',
    'reviews.starsLabel': 'Rated {rating} out of 5 stars',
    'reviews.seeAll': 'All reviews on Google',
    'reviews.write': 'Write a review',
    'reviews.listLabel': 'Google reviews',
    'reviews.prev': 'Previous reviews',
    'reviews.next': 'More reviews',
    'reviews.readMore': 'Read more',
    'reviews.readLess': 'Show less',
    'reviews.translated': 'Translated by Google',
    'reviews.ratingOnly': 'This reviewer left a rating only.'
  }
} as const;

// Slug mappings between languages
export const slugs = {
  sk: {
    'index': '',
    'room-overview': 'prehlad-miestnosti',
    'room-equipment': 'zariadenie-miestnosti',
    'support-services': 'obed-a-obcerstvenie',
    'pricing': 'cennik',
    'photo-gallery': 'fotogaleria',
    'contact': 'kontakt',
    'parking': 'parkovanie'
  },
  en: {
    'index': '',
    'room-overview': 'room-overview',
    'room-equipment': 'room-equipment',
    'support-services': 'lunch-and-refreshments',
    'pricing': 'pricing',
    'photo-gallery': 'photo-gallery',
    'contact': 'contact',
    'parking': 'parking'
  }
} as const;
