import type { BeforeAfterItem, PortfolioItem, ServiceOffering } from '../types';

export const IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_1797007847445.jpg',
  modularKitchen: '/src/assets/images/modular_kitchen_champagne_1797007847356.jpg',
  masterBedroom: '/src/assets/images/master_bedroom_suite_1797007847084.jpg',
  executiveOffice: '/src/assets/images/executive_office_studio_1797007848000.jpg',
  beforeShell: '/src/assets/images/before_living_shell_1797007846782.jpg',
  afterLiving: '/src/assets/images/after_living_luxury_1797007848557.jpg',
} as const;

// Editable service catalog — customize titles, deliverables, and photography freely
export const EDITABLE_SERVICES: ServiceOffering[] = [
  {
    id: 'residential',
    number: '01',
    anchorId: 'service-residential',
    title: {
      en: 'Residential Interior Design',
      gu: 'રેસિડેન્શિયલ ઇન્ટિરિયર ડિઝાઇન',
      hi: 'रेजिडेंशियल इंटीरियर डिज़ाइन',
    },
    summary: {
      en: 'Complete spatial planning, material curation, and bespoke millwork tailored for modern apartments, villas, and bungalows.',
      gu: 'આધુનિક એપાર્ટમેન્ટ્સ, વિલા અને બંગલા માટે સંપૂર્ણ સ્પેસ પ્લાનિંગ, મટીરીયલ પસંદગી અને કસ્ટમ ફર્નિચર ડિઝાઇન.',
      hi: 'आधुनिक अपार्टमेंट, विला और बंगलों के लिए संपूर्ण स्पेस प्लानिंग, मटीरियल चयन और कस्टम वुडवर्क डिज़ाइन।',
    },
    deliverables: {
      en: ['Space layout & circulation', '3D visual concepts', 'Lighting & ceiling design', 'Custom furniture & finishes'],
      gu: ['સ્પેસ લેઆઉટ અને પ્લાનિંગ', '3D વિઝ્યુઅલ કોન્સેપ્ટ', 'લાઇટિંગ અને સીલિંગ ડિઝાઇન', 'કસ્ટમ ફર્નિચર અને ફિનિશિંગ'],
      hi: ['स्पेस लेआउट व प्लानिंग', '3D विज़ुअल कॉन्सेप्ट', 'लाइटिंग व सीलिंग डिज़ाइन', 'कस्टम फर्नीचर व फिनिशिंग'],
    },
    image: IMAGES.heroLiving,
  },
  {
    id: 'kitchen',
    number: '02',
    anchorId: 'service-kitchen',
    title: {
      en: 'Modular Kitchen Design',
      gu: 'મોડ્યુલર કિચન ડિઝાઇન',
      hi: 'मॉड्यूलर किचन डिज़ाइन',
    },
    summary: {
      en: 'Ergonomic L-shape, U-shape, parallel, and island kitchens crafted with durable hardware, stone worktops, and concealed storage.',
      gu: 'ટકાઉ હાર્ડવેર, સ્ટોન કાઉન્ટરટોપ્સ અને સ્માર્ટ સ્ટોરેજ સાથે L-શેપ, U-શેપ, પેરેલલ અને આઇલેન્ડ મોડ્યુલર કિચન.',
      hi: 'टिकाऊ हार्डवेयर, स्टोन काउंटरटॉप और स्मार्ट स्टोरेज के साथ L-शेप, U-शेप, पैरेलल और आइलैंड मॉड्यूलर किचन।',
    },
    deliverables: {
      en: ['Ergonomic work triangle', 'Soft-close cabinetry systems', 'Stone countertop & backsplash', 'Under-cabinet task lighting'],
      gu: ['અર્ગોનોમિક વર્ક ટ્રાયંગલ', 'સોફ્ટ-ક્લોઝ કેબિનેટરી', 'સ્ટોન કાઉન્ટરટોપ અને બેકસ્પ્લેશ', 'કેબિનેટ ટાસ્ક લાઇટિંગ'],
      hi: ['एर्गोनॉमिक वर्क ट्रायंगल', 'सॉफ्ट-क्लोज़ कैबिनेटरी', 'स्टोन काउंटरटॉप व बैकस्प्लैश', 'अंडर-कैबिनेट टास्क लाइटिंग'],
    },
    image: IMAGES.modularKitchen,
  },
  {
    id: 'bedroom-living',
    number: '03',
    anchorId: 'service-bedroom-living',
    title: {
      en: 'Bedroom & Living Room Interiors',
      gu: 'બેડરૂમ અને લિવિંગ રૂમ ઇન્ટિરિયર્સ',
      hi: 'बेडरूम और लिविंग रूम इंटीरियर',
    },
    summary: {
      en: 'Serene private suites and welcoming living lounges balancing natural textures, fluted woodwork, acoustic comfort, and warm lighting.',
      gu: 'કુદરતી ટેક્સચર, ફ્લુટેડ વુડવર્ક અને હૂંફાળી લાઇટિંગ સાથે શાંત બેડરૂમ અને ભવ્ય લિવિંગ રૂમ.',
      hi: 'प्राकृतिक टेक्सचर, फ्लूटेड वुडवर्क और सौम्य लाइटिंग के साथ शांत बेडरूम और भव्य लिविंग रूम।',
    },
    deliverables: {
      en: ['Wardrobes & walk-in closets', 'Feature walls & media consoles', 'Upholstery & drapery pairing', 'Layered ambient illumination'],
      gu: ['વોર્ડરોબ અને વોક-ઇન ક્લોઝેટ', 'ફીચર વોલ અને મીડિયા કન્સોલ', 'અપહોલ્સ્ટરી અને પડદાની પસંદગી', 'લેયર્ડ એમ્બિયન્ટ લાઇટિંગ'],
      hi: ['वार्डरोब व वॉक-इन क्लॉज़ेट', 'फीचर वॉल व मीडिया कंसोल', 'अपहोल्स्ट्री व पर्दों का चयन', 'लेयर्ड एम्बिएंट लाइटिंग'],
    },
    image: IMAGES.masterBedroom,
  },
  {
    id: 'commercial',
    number: '04',
    anchorId: 'service-commercial',
    title: {
      en: 'Office & Commercial Interiors',
      gu: 'ઓફિસ અને કોમર્શિયલ ઇન્ટિરિયર્સ',
      hi: 'ऑफिस और कमर्शियल इंटीरियर',
    },
    summary: {
      en: 'Purpose-built reception lounges, executive cabins, and retail environments designed for brand presence, acoustics, and daily workflow.',
      gu: 'બ્રાન્ડ ઓળખ, એકોસ્ટિક કમ્ફર્ટ અને કાર્યક્ષમતા માટે તૈયાર કરાયેલા રિસેપ્શન, એક્ઝિક્યુટિવ કેબિન અને કોમર્શિયલ સ્પેસ.',
      hi: 'ब्रांड पहचान, एकॉस्टिक आराम और कार्यक्षमता के लिए तैयार रिसेप्शन लाउंज, एग्जीक्यूटिव केबिन और कमर्शियल स्पेस।',
    },
    deliverables: {
      en: ['Reception & client lounges', 'Executive cabins & meeting rooms', 'Acoustic paneling & partitions', 'Workflow-first desk layouts'],
      gu: ['રિસેપ્શન અને ક્લાયન્ટ લાઉન્જ', 'એક્ઝિક્યુટિવ કેબિન અને મીટિંગ રૂમ', 'એકોસ્ટિક પેનલિંગ અને પાર્ટીશન', 'વર્કફ્લો-ફર્સ્ટ ડેસ્ક લેઆઉટ'],
      hi: ['रिसेप्शन व क्लाइंट लाउंज', 'एग्जीक्यूटिव केबिन व मीटिंग रूम', 'एकॉस्टिक पैनलिंग व पार्टीशन', 'वर्कफ़्लो-आधारित डेस्क लेआउट'],
    },
    image: IMAGES.executiveOffice,
  },
];

// Editable concept portfolio showcase — swap image paths and titles when client photos are added
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'concept-ivory-pavilion',
    category: 'residential',
    title: {
      en: 'Ivory & Walnut Living Pavilion',
      gu: 'આઇવરી અને વોલનટ લિવિંગ પેવેલિયન',
      hi: 'आइवरी और वॉलनट लिविंग पैवेलियन',
    },
    subtitle: {
      en: 'Concept Showcase · Living & Lounge',
      gu: 'કોન્સેપ્ટ શોકેસ · લિવિંગ અને લાઉન્જ',
      hi: 'कॉन्सेप्ट शोकेस · लिविंग व लाउंज',
    },
    locationLabel: {
      en: 'Studio Concept · Editable Gallery',
      gu: 'સ્ટુડિયો કોન્સેપ્ટ · એડિટેબલ ગેલેરી',
      hi: 'स्टूडियो कॉन्सेप्ट · संपादन योग्य गैलरी',
    },
    dimensions: '480 sq.ft',
    palette: {
      en: 'Limewash Ivory · Travertine · Walnut',
      gu: 'લાઇમવોશ આઇવરી · ટ્રાવર્ટાઇન · વોલનટ',
      hi: 'लाइमवॉश आइवरी · ट्रावर्टीन · वॉलनट',
    },
    description: {
      en: 'An airy residence lounge pairing floor-to-ceiling linen drapery, curved bouclé seating, and custom fluted walnut shelving with warm brass accents.',
      gu: 'ફ્લોર-ટુ-સીલિંગ લિનન પડદા, કર્વ્ડ બુક્લે સોફા અને બ્રાસ એક્સેન્ટ સાથે ફ્લુટેડ વોલનટ શેલ્વિંગનું સુંદર સંયોજન.',
      hi: 'फ्लोर-टू-सीलिंग लिनेन पर्दों, कर्व्ड बुक्ले सोफा और ब्रास एक्सेंट के साथ फ्लूटेड वॉलनट शेल्विंग का संतुलित संयोजन।',
    },
    image: IMAGES.heroLiving,
    aspectClass: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'concept-champagne-kitchen',
    category: 'kitchen',
    title: {
      en: 'Champagne Quartzite Culinary Island',
      gu: 'શેમ્પેન ક્વાર્ટઝાઇટ મોડ્યુલર કિચન',
      hi: 'शैम्पेन क्वार्ट्ज़ाइट मॉड्यूलर किचन',
    },
    subtitle: {
      en: 'Concept Showcase · Modular Kitchen',
      gu: 'કોન્સેપ્ટ શોકેસ · મોડ્યુલર કિચન',
      hi: 'कॉन्सेप्ट शोकेस · मॉड्यूलर किचन',
    },
    locationLabel: {
      en: 'Studio Concept · Editable Gallery',
      gu: 'સ્ટુડિયો કોન્સેપ્ટ · એડિટેબલ ગેલેરી',
      hi: 'स्टूडियो कॉन्सेप्ट · संपादन योग्य गैलरी',
    },
    dimensions: '210 sq.ft',
    palette: {
      en: 'Matte Champagne · Quartzite · Brass',
      gu: 'મેટ શેમ્પેન · ક્વાર્ટઝાઇટ · બ્રાસ',
      hi: 'मैट शैम्पेन · क्वार्ट्ज़ाइट · ब्रास',
    },
    description: {
      en: 'Handleless tall pantry towers, waterfall stone island, and concealed linear cove lighting built for clean daily functionality.',
      gu: 'હેન્ડલલેસ ટોલ પેન્ટ્રી, વોટરફોલ સ્ટોન આઇલેન્ડ અને અંડર-કેબિનેટ લીનિયર લાઇટિંગ સાથેનું મોડ્યુલર કિચન.',
      hi: 'हैंडललेस टॉल पैंट्री, वॉटरफॉल स्टोन आइलैंड और अंडर-कैबिनेट लीनियर लाइटिंग के साथ आधुनिक मॉड्यूलर किचन।',
    },
    image: IMAGES.modularKitchen,
    aspectClass: 'lg:col-span-5',
  },
  {
    id: 'concept-limestone-suite',
    category: 'bedroom-living',
    title: {
      en: 'Limestone & Oak Master Suite',
      gu: 'લાઇમસ્ટોન અને ઓક માસ્ટર સ્યુટ',
      hi: 'लाइमस्टोन और ओक मास्टर सुइट',
    },
    subtitle: {
      en: 'Concept Showcase · Master Bedroom',
      gu: 'કોન્સેપ્ટ શોકેસ · માસ્ટર બેડરૂમ',
      hi: 'कॉन्सेप्ट शोकेस · मास्टर बेडरूम',
    },
    locationLabel: {
      en: 'Studio Concept · Editable Gallery',
      gu: 'સ્ટુડિયો કોન્સેપ્ટ · એડિટેબલ ગેલેરી',
      hi: 'स्टूडियो कॉन्सेप्ट · संपादन योग्य गैलरी',
    },
    dimensions: '320 sq.ft',
    palette: {
      en: 'Champagne Linen · Limestone · Oak',
      gu: 'શેમ્પેન લિનન · લાઇમસ્ટોન · ઓક',
      hi: 'शैम्पेन लिनेन · लाइमस्टोन · ओक',
    },
    description: {
      en: 'Textured split-face stone meets horizontal walnut battens, floating bedside joinery, and alabaster pendant lamps.',
      gu: 'ટેક્સચર્ડ સ્ટોન વોલ, હોરીઝોન્ટલ વોલનટ બેટન્સ, ફ્લોટિંગ બેડસાઇડ અને અલાબાસ્ટર પેન્ડન્ટ લેમ્પ્સ.',
      hi: 'टेक्सचर्ड स्टोन वॉल, हॉरिज़ॉन्टल वॉलनट पैनलिंग, फ्लोटिंग बेडसाइड और अलबस्टर पेंडेंट लैंप्स।',
    },
    image: IMAGES.masterBedroom,
    aspectClass: 'lg:col-span-5',
  },
  {
    id: 'concept-atelier-office',
    category: 'commercial',
    title: {
      en: 'Travertine Reception & Studio Lounge',
      gu: 'ટ્રાવર્ટાઇન રિસેપ્શન અને સ્ટુડિયો લાઉન્જ',
      hi: 'ट्रावर्टीन रिसेप्शन और स्टूडियो लाउंज',
    },
    subtitle: {
      en: 'Concept Showcase · Commercial Space',
      gu: 'કોન્સેપ્ટ શોકેસ · કોમર્શિયલ સ્પેસ',
      hi: 'कॉन्सेप्ट शोकेस · कमर्शियल स्पेस',
    },
    locationLabel: {
      en: 'Studio Concept · Editable Gallery',
      gu: 'સ્ટુડિયો કોન્સેપ્ટ · એડિટેબલ ગેલેરી',
      hi: 'स्टूडियो कॉन्सेप्ट · संपादन योग्य गैलरी',
    },
    dimensions: '1,150 sq.ft',
    palette: {
      en: 'Charcoal · Bronze Glass · Travertine',
      gu: 'ચારકોલ · બ્રોન્ઝ ગ્લાસ · ટ્રાવર્ટાઇન',
      hi: 'चारकोल · ब्रॉन्ज़ ग्लास · ट्रावर्टीन',
    },
    description: {
      en: 'Sculpted stone reception desk framed by charcoal acoustic slats, fluted bronze glass dividers, and warm ceiling timber.',
      gu: 'ચારકોલ એકોસ્ટિક સ્લેટ્સ, ફ્લુટેડ બ્રોન્ઝ ગ્લાસ પાર્ટીશન અને હૂંફાળા લાકડાની સીલિંગ સાથેનું રિસેપ્શન.',
      hi: 'चारकोल एकॉस्टिक स्लैट्स, फ्लूटेड ब्रॉन्ज़ ग्लास डिवाइडर और वुडन सीलिंग के साथ आधुनिक रिसेप्शन।',
    },
    image: IMAGES.executiveOffice,
    aspectClass: 'lg:col-span-6',
  },
  {
    id: 'concept-gallery-living',
    category: 'bedroom-living',
    title: {
      en: 'Minimalist Marble Media Living Room',
      gu: 'મિનિમલિસ્ટ માર્બલ મીડિયા લિવિંગ રૂમ',
      hi: 'मिनिमलिस्ट मार्बल मीडिया लिविंग रूम',
    },
    subtitle: {
      en: 'Concept Showcase · Living Room',
      gu: 'કોન્સેપ્ટ શોકેસ · લિવિંગ રૂમ',
      hi: 'कॉन्सेप्ट शोकेस · लिविंग रूम',
    },
    locationLabel: {
      en: 'Studio Concept · Editable Gallery',
      gu: 'સ્ટુડિયો કોન્સેપ્ટ · એડિટેબલ ગેલેરી',
      hi: 'स्टूडियो कॉन्सेप्ट · संपादन योग्य गैलरी',
    },
    dimensions: '410 sq.ft',
    palette: {
      en: 'Warm White · Veined Marble · Bouclé',
      gu: 'વોર્મ વ્હાઇટ · વેઇન્ડ માર્બલ · બુક્લે',
      hi: 'वॉर्म व्हाइट · वेन्ड मार्बल · बुक्ले',
    },
    description: {
      en: 'Clean architectural symmetry with floating marble ledges, curved upholstered seating, and soft daylight diffusion.',
      gu: 'ફ્લોટિંગ માર્બલ લેજ, કર્વ્ડ અપહોલ્સ્ટર્ડ સીટિંગ અને નેચરલ ડેલાઇટ સાથેની સ્વચ્છ આર્કિટેક્ચરલ ડિઝાઇન.',
      hi: 'फ्लोटिंग मार्बल लेज, कर्व्ड सीटिंग और प्राकृतिक रोशनी के साथ संतुलित आर्किटेक्चरल डिज़ाइन।',
    },
    image: IMAGES.afterLiving,
    aspectClass: 'lg:col-span-6',
  },
];

// Editable Before & After Showcase items — swap images or add new objects directly here
export const BEFORE_AFTER_PROJECTS: BeforeAfterItem[] = [
  {
    id: 'transformation-living-shell',
    category: 'residential',
    title: {
      en: 'Bare Concrete Shell to Bespoke Living & Dining',
      gu: 'બેઝિક કોંક્રીટ શેલથી લક્ઝરી લિવિંગ અને ડાઇનિંગ',
      hi: 'रॉ कंक्रीट शेल से लग्ज़री लिविंग और डाइनिंग',
    },
    subtitle: {
      en: 'Full Structural Finish · Living Room Concept',
      gu: 'સંપૂર્ણ ઇન્ટિરિયર ટ્રાન્સફોર્મેશન · લિવિંગ રૂમ કોન્સેપ્ટ',
      hi: 'पूर्ण इंटीरियर रूपांतरण · लिविंग रूम कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Concept Visual · Replaceable Before/After Photography',
      gu: 'કોન્સેપ્ટ વિઝ્યુઅલ · સરળતાથી બદલી શકાય તેવા ફોટા',
      hi: 'कॉन्सेप्ट विज़ुअल · आसानी से बदलने योग्य फ़ोटो',
    },
    beforeMode: 'photo',
    beforeImage: IMAGES.beforeShell,
    afterImage: IMAGES.afterLiving,
    highlights: {
      en: ['False ceiling & concealed HVAC', 'Fluted walnut & marble media wall', 'Sheer drapery & layered brass lighting'],
      gu: ['ફોલ્સ સીલિંગ અને કન્સીલ્ડ AC', 'ફ્લુટેડ વોલનટ અને માર્બલ મીડિયા વોલ', 'શીયર પડદા અને બ્રાસ લાઇટિંગ'],
      hi: ['फॉल्स सीलिंग व कंसील्ड AC', 'फ्लूटेड वॉलनट व मार्बल मीडिया वॉल', 'शीयर पर्दे व ब्रास लाइटिंग'],
    },
  },
  {
    id: 'transformation-kitchen-cad',
    category: 'kitchen',
    title: {
      en: 'Architectural Layout Study to Champagne Modular Kitchen',
      gu: 'આર્કિટેક્ચરલ લેઆઉટ સ્ટડીથી શેમ્પેન મોડ્યુલર કિચન',
      hi: 'आर्किटेक्चरल लेआउट से शैम्पेन मॉड्यूलर किचन',
    },
    subtitle: {
      en: 'Blueprint Elevation to Finished Space · Kitchen Concept',
      gu: 'બ્લુપ્રિન્ટ એલિવેશનથી ફિનિશ્ડ સ્પેસ · કિચન કોન્સેપ્ટ',
      hi: 'ब्लूप्रिंट एलिवेशन से तैयार स्पेस · किचन कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Elevation Study vs. Finished Concept',
      gu: 'એલિવેશન સ્ટડી વિરુદ્ધ ફિનિશ્ડ કોન્સેપ્ટ',
      hi: 'एलिवेशन स्टडी बनाम तैयार कॉन्सेप्ट',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.modularKitchen,
    highlights: {
      en: ['MEP & plumbing point alignment', 'Taj Mahal quartzite waterfall island', 'Soft-close tall appliance housing'],
      gu: ['MEP અને પ્લમ્બિંગ પોઇન્ટ પ્લાનિંગ', 'ક્વાર્ટઝાઇટ વોટરફોલ આઇલેન્ડ', 'સોફ્ટ-ક્લોઝ ટોલ એપ્લાયન્સ યુનિટ'],
      hi: ['MEP व प्लंबिंग पॉइंट प्लानिंग', 'क्वार्ट्ज़ाइट वॉटरफॉल आइलैंड', 'सॉफ्ट-क्लोज़ टॉल अप्लायंस यूनिट'],
    },
  },
  {
    id: 'transformation-bedroom-cad',
    category: 'bedroom-living',
    title: {
      en: 'Structural Framing Study to Serene Master Suite',
      gu: 'સ્ટ્રક્ચરલ ફ્રેમિંગ સ્ટડીથી શાંત માસ્ટર બેડરૂમ',
      hi: 'स्ट्रक्चरल फ्रेमिंग स्टडी से शांत मास्टर बेडरूम',
    },
    subtitle: {
      en: 'Elevation Grid to Finished Suite · Bedroom Concept',
      gu: 'એલિવેશન ગ્રીડથી ફિનિશ્ડ સ્યુટ · બેડરૂમ કોન્સેપ્ટ',
      hi: 'एलिवेशन ग्रिड से तैयार सुइट · बेडरूम कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Elevation Study vs. Finished Concept',
      gu: 'એલિવેશન સ્ટડી વિરુદ્ધ ફિનિશ્ડ કોન્સેપ્ટ',
      hi: 'एलिवेशन स्टडी बनाम तैयार कॉन्सेप्ट',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.masterBedroom,
    highlights: {
      en: ['Acoustic walnut slat & limestone partition', 'Floating veneer bedside drawers', 'Alabaster pendant ambient glow'],
      gu: ['એકોસ્ટિક વોલનટ અને લાઇમસ્ટોન વોલ', 'ફ્લોટિંગ વિનિયર બેડસાઇડ ડ્રોઅર', 'અલાબાસ્ટર પેન્ડન્ટ લાઇટિંગ'],
      hi: ['एकॉस्टिक वॉलनट व लाइमस्टोन वॉल', 'फ्लोटिंग विनीयर बेडसाइड ड्रॉअर', 'अलबस्टर पेंडेंट लाइटिंग'],
    },
  },
];
