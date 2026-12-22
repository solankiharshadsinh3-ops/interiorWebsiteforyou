import type {
  BeforeAfterItem,
  InstagramGalleryItem,
  PortfolioItem,
  SacredArtItem,
  ServiceOffering,
} from '../types';

export const IMAGES = {
  // Architectural & concept visuals
  heroCnc: '/src/assets/images/woodcast_hero_cnc_1797958624501.jpg',
  beforeRaw: '/src/assets/images/woodcast_before_raw_1797958623933.jpg',
  afterPanels: '/src/assets/images/woodcast_after_panels_1797958626083.jpg',

  // Real Woodcast Design Workshop & CNC Creations (13 items)
  jaliStrips: '/assets/aistudio/image_6c40e373.png',
  octagonalFrame: '/assets/aistudio/image_8648ad1a.png',
  archedStarJali: '/assets/aistudio/image_36dc30a0.png',
  elephantCorbel: '/assets/aistudio/image_78b7640d.png',
  flutedSamples: '/assets/aistudio/image_89fe7e94.png',
  redCarvedMotifs: '/assets/aistudio/image_d3d6581e.png',
  butterflyCutouts: '/assets/aistudio/image_d7a2e80c.png',
  stagWallArt: '/assets/aistudio/image_060457a0.png',
  archedLeafPanel: '/assets/aistudio/image_2034e9c8.png',
  mandalaHandHeld: '/assets/aistudio/image_dba52bdb.png',
  cncCuttingActive: '/assets/aistudio/image_2a80b956.png',
  litMandalaWall: '/assets/aistudio/image_ca62cc53.png',
  treeOfLifeSign: '/assets/aistudio/image_f50c28ad.png',

  // Real Woodcast Design Sacred, Deity & Temple Artworks (10 items)
  shivaMainDoor: '/assets/aistudio/image_01eb9f72.png',
  shivaRelief3d: '/assets/aistudio/image_3d2937f4.png',
  krishnaFlutePanel: '/assets/aistudio/image_5304311b.png',
  shrinathjiPainted: '/assets/aistudio/image_fa9db15f.png',
  shrinathjiEngraved: '/assets/aistudio/image_06e88e31.png',
  hanumanFramed3d: '/assets/aistudio/image_4282353c.png',
  ganeshMandirDoors: '/assets/aistudio/image_f8a933ec.png',
  shubhLabhDoors: '/assets/aistudio/image_1a1b0c0d.png',
  omMandirBackdrop: '/assets/aistudio/image_c6ab966b.png',
  buddhaTreeArt: '/assets/aistudio/image_a1a4864b.png',
} as const;

// Editable service catalog — customize titles, deliverables, and photography freely
export const EDITABLE_SERVICES: ServiceOffering[] = [
  {
    id: 'cnc-mdf-cutting',
    number: '01',
    anchorId: 'service-cnc-mdf',
    spotlight: true,
    title: {
      en: 'CNC MDF Cutting',
      gu: 'CNC MDF કટિંગ',
      hi: 'CNC MDF कटिंग',
    },
    summary: {
      en: 'Precision CNC routing for custom MDF patterns, concentric designs, fluted profiles, and decorative interior elements.',
      gu: 'કસ્ટમ MDF પેટર્ન, ગોળાકાર ડિઝાઇન, ફ્લુટેડ પ્રોફાઇલ્સ અને ડેકોરેટિવ ઇન્ટિરિયર એલિમેન્ટ્સ માટે સચોટ CNC રાઉટિંગ.',
      hi: 'कस्टम MDF पैटर्न, गोलाकार डिज़ाइन, फ्लूटेड प्रोफाइल और सजावटी इंटीरियर एलिमेंट्स के लिए सटीक CNC राउटिंग।',
    },
    deliverables: {
      en: ['Custom geometric patterns', 'Clean edge routing', 'Fluted & slatted sheet profiles', 'Ready-to-finish MDF panels'],
      gu: ['કસ્ટમ જિયોમેટ્રિક પેટર્ન', 'સ્વચ્છ એજ રાઉટિંગ', 'ફ્લુટેડ અને સ્લેટેડ પ્રોફાઇલ્સ', 'ફિનિશિંગ માટે તૈયાર MDF પેનલ્સ'],
      hi: ['कस्टम जियोमेट्रिक पैटर्न', 'साफ एज राउटिंग', 'फ्लूटेड व स्लेटेड प्रोफाइल', 'फिनिशिंग के लिए तैयार MDF पैनल'],
    },
    image: IMAGES.cncCuttingActive,
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'hdhmr-cnc-cutting',
    number: '02',
    anchorId: 'service-hdhmr',
    title: {
      en: 'HDHMR CNC Cutting',
      gu: 'HDHMR CNC કટિંગ',
      hi: 'HDHMR CNC कटिंग',
    },
    summary: {
      en: 'High-density moisture-resistant HDHMR board routing for durable feature walls, door designs, and structured cabinetry.',
      gu: 'ટકાઉ ફીચર વોલ્સ, ડોર ડિઝાઇન્સ અને સ્ટ્રક્ચર્ડ કેબિનેટરી માટે HDHMR બોર્ડનું સચોટ CNC કટિંગ.',
      hi: 'टिकाऊ फीचर वॉल, डोर डिज़ाइन और कैबिनेटरी के लिए हाई-डेंसिटी HDHMR बोर्ड पर सटीक CNC कटिंग।',
    },
    deliverables: {
      en: ['3D wave & fluted textures', 'Door & wardrobe front designs', 'Sharp groove detailing', 'Custom thickness cutting'],
      gu: ['3D વેવ અને ફ્લુટેડ ટેક્સચર', 'ડોર અને વોર્ડરોબ ફ્રન્ટ ડિઝાઇન્સ', 'શાર્પ ગ્રૂવ ડિટેલિંગ', 'કસ્ટમ થિકનેસ કટિંગ'],
      hi: ['3D वेव व फ्लूटेड टेक्सचर', 'डोर व वार्डरोब फ्रंट डिज़ाइन', 'शार्प ग्रूव डिटेलिंग', 'कस्टम थिकनेस कटिंग'],
    },
    image: IMAGES.flutedSamples,
  },
  {
    id: 'cnc-wood-carving',
    number: '03',
    anchorId: 'service-wood-carving',
    spotlight: true,
    title: {
      en: 'CNC Wood Carving',
      gu: 'CNC વુડ કાર્વિંગ',
      hi: 'CNC वुड कार्विंग',
    },
    summary: {
      en: 'Intricate 2D and 3D sculptural wood carving tailored for mandalas, main doors, corbels, mandir backdrops, and art panels.',
      gu: 'મંડલા, મેઈન ડોર, કોર્બેલ્સ, મંદિર બેકડ્રોપ અને આર્ટ પેનલ્સ માટે બારીક 2D અને 3D CNC વુડ કાર્વિંગ.',
      hi: 'मंडला, मेन डोर, कॉर्बेल, मंदिर बैकड्रॉप और आर्ट पैनल के लिए बारीक 2D और 3D CNC वुड कार्विंग।',
    },
    deliverables: {
      en: ['3D relief & floral motifs', 'Main door & sacred carvings', 'Custom corbels & appliques', 'Balanced depth finishing'],
      gu: ['3D રિલીફ અને ફ્લોરલ મોટિફ્સ', 'મેઈન ડોર અને ધાર્મિક કાર્વિંગ', 'કસ્ટમ કોર્બેલ્સ અને મોટિફ્સ', 'સંતુલિત ડેપ્થ ફિનિશિંગ'],
      hi: ['3D रिलीफ व फ्लोरल मोटिफ्स', 'मेन डोर व धार्मिक कार्विंग', 'कस्टम कॉर्बेल व मोटिफ्स', 'संतुलित डेप्थ फिनिशिंग'],
    },
    image: IMAGES.mandalaHandHeld,
    objectFit: 'cover',
    objectPosition: '50% 48%',
  },
  {
    id: 'decorative-wall-panels',
    number: '04',
    anchorId: 'service-wall-panels',
    spotlight: true,
    title: {
      en: 'Decorative Wooden Wall Panels',
      gu: 'ડેકોરેટિવ વુડન વોલ પેનલ્સ',
      hi: 'डेकोरेटिव वुडन वॉल पैनल',
    },
    summary: {
      en: 'Architectural fluted, arched botanical, and backlit feature wall panels designed to add warmth, depth, and rhythm to modern interiors.',
      gu: 'આધુનિક ઇન્ટિરિયરમાં હૂંફ અને ઊંડાણ ઉમેરતી ફ્લુટેડ, આર્ચ્ડ બોટેનિકલ અને ડેકોરેટિવ વુડન વોલ પેનલ્સ.',
      hi: 'आधुनिक इंटीरियर में गहराई और सौम्य भव्यता जोड़ने वाले फ्लूटेड, आर्च्ड बॉटनिकल और डेकोरेटिव वुडन वॉल पैनल।',
    },
    deliverables: {
      en: ['Arched fluted feature panels', 'Custom ribbed & wave profiles', 'Backlit layered wall art', 'Seamless modular panel joints'],
      gu: ['આર્ચ્ડ ફ્લુટેડ ફીચર પેનલ્સ', 'કસ્ટમ રિબ્ડ અને વેવ પ્રોફાઇલ્સ', 'બેકલિટ લેયર્ડ વોલ આર્ટ', 'સીમલેસ મોડ્યુલર પેનલ જોઇન્ટ્સ'],
      hi: ['आर्च्ड फ्लूटेड फीचर पैनल', 'कस्टम रिब्ड व वेव प्रोफाइल', 'बैकलिट लेयर्ड वॉल आर्ट', 'सीमलेस मॉड्यूलर पैनल जॉइंट्स'],
    },
    image: IMAGES.archedLeafPanel,
    objectFit: 'cover',
    objectPosition: '50% 52%',
  },
  {
    id: 'laser-cutting-designs',
    number: '05',
    anchorId: 'service-laser-cutting',
    title: {
      en: 'Laser Cutting Designs',
      gu: 'લેઝર કટિંગ ડિઝાઇન્સ',
      hi: 'लेज़र कटिंग डिज़ाइन',
    },
    summary: {
      en: 'Fine-detail decorative cutting concepts for delicate motifs, wildlife silhouettes, wall cutouts, lighting screens, and inlays.',
      gu: 'બારીક મોટિફ્સ, સિલુએટ વોલ આર્ટ, કટઆઉટ્સ, લાઇટિંગ સ્ક્રીન્સ અને ઇનલે માટે સૂક્ષ્મ લેઝર કટિંગ ડિઝાઇન્સ.',
      hi: 'बारीक मोटिफ्स, सिलुएट वॉल आर्ट, कटआउट्स, लाइटिंग स्क्रीन और इनले के लिए सूक्ष्म लेज़र कटिंग डिज़ाइन।',
    },
    deliverables: {
      en: ['Ultra-fine geometric cutwork', 'Decorative silhouette cutouts', 'Custom motif templates', 'Clean precision contours'],
      gu: ['અત્યંત બારીક જિયોમેટ્રિક કટવર્ક', 'ડેકોરેટિવ સિલુએટ કટઆઉટ્સ', 'કસ્ટમ મોટિફ ટેમ્પલેટ્સ', 'સ્વચ્છ અને સચોટ કટિંગ'],
      hi: ['अत्यंत बारीक जियोमेट्रिक कटवर्क', 'डेकोरेटिव सिलुएट कटआउट्स', 'कस्टम मोटिफ टेम्पलेट', 'स्वच्छ व सटीक कटिंग'],
    },
    image: IMAGES.stagWallArt,
  },
  {
    id: 'custom-wooden-jali',
    number: '06',
    anchorId: 'service-wooden-jali',
    spotlight: true,
    title: {
      en: 'Custom Wooden Jali Designs',
      gu: 'કસ્ટમ વુડન જાલી ડિઝાઇન્સ',
      hi: 'कस्टम वुडन जाली डिज़ाइन',
    },
    summary: {
      en: 'Contemporary and traditional wooden jali partitions, arched dividers, ceiling inserts, and temple screens that filter light with elegance.',
      gu: 'પ્રકાશને સુંદર રીતે ગાળીને સ્પેસને અલગ પાડતા આધુનિક અને પરંપરાગત વુડન જાલી પાર્ટીશન, આર્ચ અને મંદિર સ્ક્રીન.',
      hi: 'रोशनी को सौम्यता से छानने वाले आधुनिक व पारंपरिक वुडन जाली पार्टीशन, आर्च और मंदिर स्क्रीन।',
    },
    deliverables: {
      en: ['Arched star & floral jali', 'Living & dining partitions', 'Backlit mandir jali backdrops', 'Custom pattern scaling'],
      gu: ['આર્ચ્ડ સ્ટાર અને ફ્લોરલ જાલી', 'લિવિંગ અને ડાઇનિંગ પાર્ટીશન', 'બેકલિટ મંદિર જાલી બેકડ્રોપ', 'કસ્ટમ પેટર્ન સ્કેલિંગ'],
      hi: ['आर्च्ड स्टार व फ्लोरल जाली', 'लिविंग व डाइनिंग पार्टीशन', 'बैकलिट मंदिर जाली बैकड्रॉप', 'कस्टम पैटर्न स्केलिंग'],
    },
    image: IMAGES.archedStarJali,
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'architectural-woodwork',
    number: '07',
    anchorId: 'service-architectural-woodwork',
    title: {
      en: 'Architectural Woodwork',
      gu: 'આર્કિટેક્ચરલ વુડવર્ક',
      hi: 'आर्किटेक्चरल वुडवर्क',
    },
    summary: {
      en: 'Structured octagonal moldings, ceiling trims, door brackets, corbels, and elevation accents designed to complement architectural lines.',
      gu: 'આર્કિટેક્ચરલ લાઇન્સને અનુરૂપ ઓક્ટાગોનલ મોલ્ડિંગ, સીલિંગ ટ્રિમ્સ, કોર્બેલ્સ અને એલિવેશન એક્સેન્ટ્સ.',
      hi: 'आर्किटेक्चरल लाइनों के अनुरूप ऑक्टागोनल मोल्डिंग, सीलिंग ट्रिम, कॉर्बेल और एलिवेशन एक्सेंट।',
    },
    deliverables: {
      en: ['Stepped ceiling frames', 'Carved arch corbels', 'Corner & doorway appliques', 'CAD-aligned panel drawings'],
      gu: ['સ્ટેપ્ડ સીલિંગ ફ્રેમ્સ', 'કાર્વ્ડ આર્ચ કોર્બેલ્સ', 'કોર્નર અને ડોરવે મોટિફ્સ', 'CAD-અલાઈન્ડ પેનલ ડ્રોઇંગ્સ'],
      hi: ['स्टेप्ड सीलिंग फ्रेम्स', 'कार्व्ड आर्च कॉर्बेल', 'कॉर्नर व डोरवे मोटिफ्स', 'CAD-अलाइन्ड पैनल ड्रॉइंग्स'],
    },
    image: IMAGES.octagonalFrame,
  },
  {
    id: 'custom-interior-woodwork',
    number: '08',
    anchorId: 'service-interior-woodwork',
    title: {
      en: 'Custom Interior Woodwork',
      gu: 'કસ્ટમ ઇન્ટિરિયર વુડવર્ક',
      hi: 'कस्टम इंटीरियर वुडवर्क',
    },
    summary: {
      en: 'Tailored wooden concepts for residential and commercial spaces — crafted to align with your chosen finishes, proportions, and lighting.',
      gu: 'રેસિડેન્શિયલ અને કોમર્શિયલ સ્પેસ માટે તમારા ફિનિશ, માપ અને લાઇટિંગ મુજબ કસ્ટમાઇઝ્ડ વુડન ડિઝાઇન સોલ્યુશન્સ.',
      hi: 'रेजिडेंशियल व कमर्शियल स्पेस के लिए आपके फिनिश, माप और लाइटिंग के अनुरूप कस्टमाइज़्ड वुडन डिज़ाइन समाधान।',
    },
    deliverables: {
      en: ['Feature wall & backlit art', 'Bespoke temple cabinetry', 'Decorative wardrobe shutters', 'Custom finish coordination'],
      gu: ['ફીચર વોલ અને બેકલિટ આર્ટ', 'કસ્ટમ મંદિર કેબિનેટરી', 'ડેકોરેટિવ વોર્ડરોબ શટર્સ', 'કસ્ટમ ફિનિશ કોઓર્ડિનેશન'],
      hi: ['फीचर वॉल व बैकलिट आर्ट', 'कस्टम मंदिर कैबिनेटरी', 'डेकोरेटिव वार्डरोब शटर', 'कस्टम फिनिश समन्वय'],
    },
    image: IMAGES.litMandalaWall,
  },
];

// Dedicated Sacred, Deity & Temple Woodwork Collection (ALL 10 devotional images framed respectfully without cropping)
export const SACRED_ART_ITEMS: SacredArtItem[] = [
  {
    id: 'sacred-shiva-main-door',
    subCategory: 'temple-doors',
    deityLabel: {
      en: 'Lord Shiva · Main Door Carving',
      gu: 'ભગવાન શિવ · મેઈન ડોર કાર્વિંગ',
      hi: 'भगवान शिव · मेन डोर कार्विंग',
    },
    title: {
      en: 'Mahadev Carved Wooden Main Door',
      gu: 'મહાદેવ કાર્વ્ડ વુડન મેઈન ડોર',
      hi: 'महादेव कार्व्ड वुडन मेन डोर',
    },
    material: {
      en: 'Solid Wood CNC Relief Carving',
      gu: 'સોલિડ વુડ CNC રિલીફ કાર્વિંગ',
      hi: 'सॉलिड वुड CNC रिलीफ कार्विंग',
    },
    description: {
      en: 'Full-height wooden door adorned with a serene Lord Shiva carving, hanging temple bells, floral arch, and twin peacock urns.',
      gu: 'શાંત ભગવાન શિવની કોતરણી, લટકતા ઘંટ, ફ્લોરલ આર્ચ અને મોર-કળશ સાથેનો ભવ્ય સોલિડ વુડ મેઈન ડોર.',
      hi: 'शांत भगवान शिव की नक्काशी, लटकती घंटियाँ, फ्लोरल आर्च और मोर-कलश के साथ भव्य सॉलिड वुड मेन डोर।',
    },
    image: IMAGES.shivaMainDoor,
    objectPosition: '50% 42%',
  },
  {
    id: 'sacred-shiva-relief-3d',
    subCategory: 'deity-carvings',
    deityLabel: {
      en: 'Lord Shiva · 3D CNC Relief',
      gu: 'ભગવાન શિવ · 3D CNC રિલીફ',
      hi: 'भगवान शिव · 3D CNC रिलीफ',
    },
    title: {
      en: '3D Carved Mahadev with Trishul',
      gu: 'ત્રિશૂળ સાથે 3D કાર્વ્ડ મહાદેવ',
      hi: 'त्रिशूल सहित 3D कार्व्ड महादेव',
    },
    material: {
      en: 'Deep 3D HDHMR / MDF Carving',
      gu: 'ડીપ 3D HDHMR / MDF કાર્વિંગ',
      hi: 'डीप 3D HDHMR / MDF कार्विंग',
    },
    description: {
      en: 'High-depth 3D CNC sculptural relief capturing Lord Shiva with Trishul, crescent moon, and sacred serpent in crisp tactile detail.',
      gu: 'ત્રિશૂળ, ચંદ્ર અને નાગ સાથે ભગવાન શિવની બારીક 3D શિલ્પ કોતરણી — મંદિર અને ફોયર માટે ઉત્તમ.',
      hi: 'त्रिशूल, चंद्रमा और नाग के साथ भगवान शिव की बारीक 3D मूर्ति नक्काशी — मंदिर व प्रवेश द्वार के लिए उपयुक्त।',
    },
    image: IMAGES.shivaRelief3d,
    objectPosition: '50% 18%',
  },
  {
    id: 'sacred-krishna-flute',
    subCategory: 'deity-carvings',
    deityLabel: {
      en: 'Lord Krishna · Backlit Cutwork',
      gu: 'ભગવાન શ્રીકૃષ્ણ · બેકલિટ કટવર્ક',
      hi: 'भगवान श्रीकृष्ण · बैकलिट कटवर्क',
    },
    title: {
      en: 'Arched Teak Flute Krishna Panel',
      gu: 'આર્ચ્ડ ટીક વુડ વાંસળી કૃષ્ણ પેનલ',
      hi: 'आर्च्ड टीक वुड बांसुरी कृष्ण पैनल',
    },
    material: {
      en: 'Teak Finish Backlit CNC Jali',
      gu: 'ટીક ફિનિશ બેકલિટ CNC જાલી',
      hi: 'टीक फिनिश बैकलिट CNC जाली',
    },
    description: {
      en: 'Graceful arched wooden wall panel featuring Lord Krishna playing the flute, silhouetted cleanly with warm ambient backlighting.',
      gu: 'વાંસળી વગાડતા ભગવાન શ્રીકૃષ્ણની સુંદર આર્ચ્ડ વુડન પેનલ — વોર્મ બેકલાઇટ સાથે અત્યંત આકર્ષક.',
      hi: 'बांसुरी बजाते भगवान श्रीकृष्ण का सुंदर आर्च्ड वुडन पैनल — सौम्य बैकलाइट के साथ अत्यंत आकर्षक।',
    },
    image: IMAGES.krishnaFlutePanel,
    objectPosition: '50% 35%',
  },
  {
    id: 'sacred-shrinathji-painted',
    subCategory: 'deity-carvings',
    deityLabel: {
      en: 'Shrinathji · Painted 3D Relief',
      gu: 'શ્રીનાથજી · હેન્ડ-પેઈન્ટેડ 3D રિલીફ',
      hi: 'श्रीनाथजी · हैंड-पेंटेड 3D रिलीफ',
    },
    title: {
      en: 'Vibrant Hand-Painted Shrinathji',
      gu: 'રંગબેરંગી હેન્ડ-પેઈન્ટેડ શ્રીનાથજી',
      hi: 'रंगीन हैंड-पेंटेड श्रीनाथजी',
    },
    material: {
      en: '3D CNC Carving · Hand Painted',
      gu: '3D CNC કાર્વિંગ · હેન્ડ પેઈન્ટેડ',
      hi: '3D CNC कार्विंग · हैंड पेंटेड',
    },
    description: {
      en: 'Expressive CNC-carved Shrinathji wall artwork finished with rich traditional gold, emerald, crimson, and lotus pink pigments.',
      gu: 'પરંપરાગત સોનેરી, લીલા, લાલ અને ગુલાબી રંગોથી સજ્જ બારીક CNC કોતરણીવાળી શ્રીનાથજીની મૂર્તિ કળા.',
      hi: 'पारंपरिक सुनहरे, हरे, लाल व गुलाबी रंगों से सज्जित बारीक CNC नक्काशी वाली श्रीनाथजी कलाकृति।',
    },
    image: IMAGES.shrinathjiPainted,
    objectPosition: '50% 42%',
  },
  {
    id: 'sacred-shrinathji-signature',
    subCategory: 'deity-carvings',
    deityLabel: {
      en: 'Shrinathji · Signature Board',
      gu: 'શ્રીનાથજી · સિગ્નેચર બોર્ડ',
      hi: 'श्रीनाथजी · सिग्नेचर बोर्ड',
    },
    title: {
      en: 'Shrinathji Engraved Woodcast Art',
      gu: 'શ્રીનાથજી એન્ગ્રેવ્ડ વુડકાસ્ટ આર્ટ',
      hi: 'श्रीनाथजी एंग्रेव्ड वुडकास्ट आर्ट',
    },
    material: {
      en: 'White-Faced MDF Precision Engraving',
      gu: 'વ્હાઇટ-ફેસ્ડ MDF પ્રિસિઝન એન્ગ્રેવિંગ',
      hi: 'व्हाइट-फेस्ड MDF प्रिसिज़न एंग्रेविंग',
    },
    description: {
      en: 'Signature Woodcast Design precision CNC engraving of Shrinathji on laminated board showcasing razor-sharp decorative linework.',
      gu: 'વુડકાસ્ટ ડિઝાઇનનું સિગ્નેચર CNC એન્ગ્રેવિંગ — સ્પષ્ટ અને સુંદર રેખાઓમાં શ્રીનાથજીની ભવ્ય કલાકૃતિ.',
      hi: 'वुडकास्ट डिज़ाइन की सिग्नेचर CNC एंग्रेविंग — स्पष्ट व बारीक रेखाओं में श्रीनाथजी की भव्य कलाकृति।',
    },
    image: IMAGES.shrinathjiEngraved,
    objectPosition: '50% 50%',
  },
  {
    id: 'sacred-hanuman-framed',
    subCategory: 'deity-carvings',
    deityLabel: {
      en: 'Lord Hanuman · Framed Relief',
      gu: 'ભગવાન હનુમાનજી · ફ્રેમ્ડ 3D રિલીફ',
      hi: 'भगवान हनुमानजी · फ्रेम्ड 3D रिलीफ',
    },
    title: {
      en: 'Gold-Framed 3D Hanumanji Panel',
      gu: 'ગોલ્ડ-ફ્રેમ્ડ 3D હનુમાનજી પેનલ',
      hi: 'गोल्ड-फ्रेम्ड 3D हनुमानजी पैनल',
    },
    material: {
      en: 'Carved 3D Relief · Gold Finish Frame',
      gu: 'કાર્વ્ડ 3D રિલીફ · ગોલ્ડ ફિનિશ ફ્રેમ',
      hi: 'कार्व्ड 3D रिलीफ · गोल्ड फिनिश फ्रेम',
    },
    description: {
      en: 'Ornate gold-framed devotional panel depicting Lord Hanuman with vanar sena, richly hand-painted for home mandirs and sacred walls.',
      gu: 'વાનર સેના સાથે ભગવાન હનુમાનજીની સોનેરી ફ્રેમમાં મઢેલી સુંદર 3D હેન્ડ-પેઈન્ટેડ ભક્તિ પેનલ.',
      hi: 'वानर सेना सहित भगवान हनुमानजी की सुनहरे फ्रेम में मढ़ी सुंदर 3D हैंड-पेंटेड भक्ति पैनल।',
    },
    image: IMAGES.hanumanFramed3d,
    objectPosition: '50% 48%',
  },
  {
    id: 'sacred-ganesh-mandir-doors',
    subCategory: 'temple-doors',
    deityLabel: {
      en: 'Ganesh Shloka · Mandir Cabinet',
      gu: 'ગણેશ શ્લોક · મંદિર કેબિનેટ',
      hi: 'गणेश श्लोक · मंदिर कैबिनेट',
    },
    title: {
      en: 'Backlit Mandir Doors with Shloka',
      gu: 'શ્લોક સાથે બેકલિટ મંદિર દરવાજા',
      hi: 'श्लोक सहित बैकलिट मंदिर दरवाज़े',
    },
    material: {
      en: 'CNC Cutout · Warm LED Backlight',
      gu: 'CNC કટઆઉટ · વોર્મ LED બેકલાઇટ',
      hi: 'CNC कटआउट · वॉर्म LED बैकलाइट',
    },
    description: {
      en: 'White backlit pooja unit doors featuring lotus mandala cutwork, hanging bells, and the engraved Sanskrit Ganesh mantra.',
      gu: 'કમળ મંડલા કટવર્ક, ઘંટ અને સંસ્કૃત ગણેશ શ્લોક (वक्रतुण्ड महाकाय...) સાથેના સુંદર બેકલિટ મંદિર દરવાજા.',
      hi: 'कमल मंडला कटवर्क, घंटियों और संस्कृत गणेश श्लोक (वक्रतुण्ड महाकाय...) के साथ सुंदर बैकलिट मंदिर दरवाज़े।',
    },
    image: IMAGES.ganeshMandirDoors,
    objectPosition: '50% 44%',
  },
  {
    id: 'sacred-shubh-labh-doors',
    subCategory: 'temple-doors',
    deityLabel: {
      en: 'Shubh Labh · Mandir Doors',
      gu: 'શુભ લાભ · મંદિર દરવાજા',
      hi: 'शुभ लाभ · मंदिर दरवाज़े',
    },
    title: {
      en: 'Shubh Labh Lotus Mandir Door Pair',
      gu: 'શુભ લાભ કમળ મંદિર ડોર જોડી',
      hi: 'शुभ लाभ कमल मंदिर डोर जोड़ी',
    },
    material: {
      en: 'Precision CNC Cut Laminated Panel',
      gu: 'સચોટ CNC કટ લેમિનેટેડ પેનલ',
      hi: 'सटीक CNC कट लैमिनेटेड पैनल',
    },
    description: {
      en: 'Matching twin temple cabinet doors cut with a radial lotus petal mandala, hanging bells, and traditional Gujarati "શુભ લાભ" lettering.',
      gu: 'કમળની પાંખડીઓના મંડલા, લટકતા ઘંટ અને પરંપરાગત ગુજરાતી "શુભ લાભ" અક્ષરો સાથેના આકર્ષક મંદિર દરવાજા.',
      hi: 'कमल पंखुड़ी मंडला, लटकती घंटियों और पारंपरिक गुजराती "શુભ લાભ" अक्षरों के साथ आकर्षक मंदिर दरवाज़े।',
    },
    image: IMAGES.shubhLabhDoors,
    objectPosition: '50% 48%',
  },
  {
    id: 'sacred-om-swastika-backdrop',
    subCategory: 'temple-doors',
    deityLabel: {
      en: 'Om & Swastika · Temple Backdrop',
      gu: 'ૐ અને સ્વસ્તિક · મંદિર બેકડ્રોપ',
      hi: 'ॐ व स्वस्तिक · मंदिर बैकड्रॉप',
    },
    title: {
      en: 'Om Mandala Pooja Room Backdrop',
      gu: 'ૐ મંડલા પૂજા રૂમ બેકડ્રોપ',
      hi: 'ॐ मंडला पूजा रूम बैकड्रॉप',
    },
    material: {
      en: 'Green HDHMR Moisture-Resistant CNC',
      gu: 'ગ્રીન HDHMR મોઈશ્ચર-રેઝિસ્ટન્ટ CNC',
      hi: 'ग्रीन HDHMR मॉइस्चर-रेज़िस्टेंट CNC',
    },
    description: {
      en: 'Traditional mandir back panel featuring an ornate Om and Swastika toran arch, radial bell cutwork, and rows of glowing diyas and kalash.',
      gu: 'ૐ અને સ્વસ્તિક તોરણ આર્ચ, લટકતા ઘંટ, દીવા અને કળશની કોતરણી સાથેનું ભવ્ય પૂજા રૂમ બેકડ્રોપ.',
      hi: 'ॐ व स्वस्तिक तोरण आर्च, लटकती घंटियाँ, दीपक व कलश की कटिंग वाला भव्य पूजा रूम बैकड्रॉप।',
    },
    image: IMAGES.omMandirBackdrop,
    objectPosition: '50% 45%',
  },
  {
    id: 'sacred-buddha-tree',
    subCategory: 'spiritual-art',
    deityLabel: {
      en: 'Lord Buddha · Spiritual Wall Art',
      gu: 'ભગવાન બુદ્ધ · આધ્યાત્મિક વોલ આર્ટ',
      hi: 'भगवान बुद्ध · आध्यात्मिक वॉल आर्ट',
    },
    title: {
      en: 'Meditating Buddha Tree of Life',
      gu: 'ધ્યાનસ્થ બુદ્ધ ટ્રી ઓફ લાઇફ',
      hi: 'ध्यानमग्न बुद्ध ट्री ऑफ लाइफ',
    },
    material: {
      en: 'Circular CNC Cut · Metallic Finish',
      gu: 'સર્ક્યુલર CNC કટ · મેટાલિક ફિનિશ',
      hi: 'सर्कुलर CNC कट · मैटेलिक फिनिश',
    },
    description: {
      en: 'Serene circular silhouette combining meditating Lord Buddha beneath the Bodhi Tree of Life — ideal for calm living or meditation corners.',
      gu: 'બોધિ વૃક્ષ નીચે ધ્યાનસ્થ ભગવાન બુદ્ધનું શાંત ગોળાકાર વોલ આર્ટ — લિવિંગ રૂમ કે મેડિટેશન કોર્નર માટે ઉત્તમ.',
      hi: 'बोधि वृक्ष के नीचे ध्यानमग्न भगवान बुद्ध का शांत गोलाकार वॉल आर्ट — लिविंग रूम व मेडिटेशन कॉर्नर के लिए उत्तम।',
    },
    image: IMAGES.buddhaTreeArt,
    objectPosition: '50% 48%',
  },
];

// ALL 13 Real Non-Deity Woodcast Design Workshop, CNC, Jali, Panel & Woodwork Creations
// Grouped by natural aspect ratio for zero letterboxing & museum-grade visual symmetry
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // Row 1: Featured 16:9 Landscape Showcase
  {
    id: 'wc-octagonal-molding-frame',
    category: 'interior-woodwork',
    layoutGroup: 'featured-wide',
    title: {
      en: 'Octagonal Stepped Ceiling & Dome Frame',
      gu: 'ઓક્ટાગોનલ સ્ટેપ્ડ સીલિંગ અને ડોમ ફ્રેમ',
      hi: 'ऑक्टागोनल स्टेप्ड सीलिंग व डोम फ्रेम',
    },
    subtitle: {
      en: 'Woodcast Design · Architectural Molding',
      gu: 'વુડકાસ્ટ ડિઝાઇન · આર્કિટેક્ચરલ મોલ્ડિંગ',
      hi: 'वुडकास्ट डिज़ाइन · आर्किटेक्चरल मोल्डिंग',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Grand Span',
    palette: {
      en: 'Multi-Step Beveled Profile · Pink & Green HDHMR',
      gu: 'મલ્ટી-સ્ટેપ બેવલ્ડ પ્રોફાઇલ · HDHMR',
      hi: 'मल्टी-स्टेप बेवेल्ड प्रोफाइल · HDHMR',
    },
    description: {
      en: 'Custom-milled large octagonal stepped cornice frame built for statement living room ceilings, skylights, or chandelier medallions.',
      gu: 'ભવ્ય લિવિંગ રૂમ સીલિંગ કે ઝુમ્મર ફ્રેમ માટે તૈયાર કરેલ વિશાળ ઓક્ટાગોનલ સ્ટેપ્ડ મોલ્ડિંગ ફ્રેમ.',
      hi: 'भव्य लिविंग रूम सीलिंग या झूमर फ्रेम के लिए तैयार विशाल ऑक्टागोनल स्टेप्ड मोल्डिंग फ्रेम।',
    },
    image: IMAGES.octagonalFrame,
    aspectClass: 'lg:col-span-12',
    objectFit: 'cover',
    objectPosition: '50% 55%',
  },

  // Row 2: 3 Square / 4:5 Signature Studio Pieces
  {
    id: 'wc-tree-of-life-signature',
    category: 'cnc-cutting',
    layoutGroup: 'square-feature',
    title: {
      en: 'Signature Arched Tree-of-Life Engraving',
      gu: 'સિગ્નેચર આર્ચ્ડ ટ્રી-ઓફ-લાઇફ એન્ગ્રેવિંગ',
      hi: 'सिग्नेचर आर्च्ड ट्री-ऑफ-लाइफ एंग्रेविंग',
    },
    subtitle: {
      en: 'Woodcast Design · CNC Engraving',
      gu: 'વુડકાસ્ટ ડિઝાઇન · CNC એન્ગ્રેવિંગ',
      hi: 'वुडकास्ट डिज़ाइन · CNC एंग्रेविंग',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Custom Size',
    palette: {
      en: 'Black Laminated MDF · Intricate Foliage Relief',
      gu: 'બ્લેક લેમિનેટેડ MDF · બારીક વૃક્ષ કોતરણી',
      hi: 'ब्लैक लैमिनेटेड MDF · बारीक वृक्ष नक्काशी',
    },
    description: {
      en: 'High-precision CNC engraved arched Tree-of-Life artwork photographed right on our CNC router bed at Woodcast Design.',
      gu: 'વુડકાસ્ટ ડિઝાઇનના CNC રાઉટર પર તૈયાર થયેલી અત્યંત બારીક આર્ચ્ડ ટ્રી-ઓફ-લાઇફ એન્ગ્રેવિંગ કલાકૃતિ.',
      hi: 'वुडकास्ट डिज़ाइन के CNC राउटर पर तैयार अत्यंत बारीक आर्च्ड ट्री-ऑफ-लाइफ एंग्रेविंग कलाकृति।',
    },
    image: IMAGES.treeOfLifeSign,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 55%',
  },
  {
    id: 'wc-mandala-hand-held',
    category: 'wood-carving',
    layoutGroup: 'square-feature',
    title: {
      en: 'Precision CNC Carved Round Mandala',
      gu: 'સચોટ CNC કાર્વ્ડ રાઉન્ડ મંડલા',
      hi: 'सटीक CNC कार्व्ड राउंड मंडला',
    },
    subtitle: {
      en: 'Woodcast Design · Fine Wood Carving',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ફાઈન વુડ કાર્વિંગ',
      hi: 'वुडकास्ट डिज़ाइन · फाइन वुड कार्विंग',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Custom Diameter',
    palette: {
      en: 'Natural Wood Grain · Symmetrical Lotus Relief',
      gu: 'નેચરલ વુડ ગ્રેઈન · સપ્રમાણ કમળ રિલીફ',
      hi: 'नेचुरल वुड ग्रेन · सममित कमल रिलीफ',
    },
    description: {
      en: 'Clean radial lotus mandala carved directly on our CNC router, highlighting crisp bevel edges and smooth natural wood grain.',
      gu: 'અમારા CNC રાઉટર પર તૈયાર થયેલ સુંદર કમળ મંડલા — સ્વચ્છ એજ અને કુદરતી લાકડાની નકશીકામ.',
      hi: 'हमारे CNC राउटर पर तैयार सुंदर कमल मंडला — स्वच्छ एज और प्राकृतिक लकड़ी की बारीक नक्काशी।',
    },
    image: IMAGES.mandalaHandHeld,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'wc-butterfly-cutouts',
    category: 'decorative-panels',
    layoutGroup: 'square-feature',
    title: {
      en: 'Dual-Tone CNC Butterfly Wall Cutouts',
      gu: 'ડ્યુઅલ-ટોન CNC બટરફ્લાય વોલ કટઆઉટ્સ',
      hi: 'ड्यूल-टोन CNC बटरफ्लाई वॉल कटआउट्स',
    },
    subtitle: {
      en: 'Woodcast Design · Accent Cutouts',
      gu: 'વુડકાસ્ટ ડિઝાઇન · એક્સેન્ટ કટઆઉટ્સ',
      hi: 'वुडकास्ट डिज़ाइन · एक्सेंट कटआउट्स',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Pair / Custom Set',
    palette: {
      en: 'Teal HDHMR Core · Natural Textured Face',
      gu: 'ટીલ HDHMR કોર · ટેક્સચર્ડ સરફેસ',
      hi: 'टील HDHMR कोर · टेक्सचर्ड सरफेस',
    },
    description: {
      en: 'Smooth scalloped-edge decorative butterfly cutouts routed from thick moisture-resistant HDHMR for kids rooms and playful feature walls.',
      gu: 'બાળકોના રૂમ અને ક્રિએટિવ દીવાલો માટે જાડા HDHMR માંથી કાપેલા સુંદર બટરફ્લાય વોલ કટઆઉટ્સ.',
      hi: 'बच्चों के कमरों व क्रिएटिव दीवारों के लिए मोटे HDHMR से कटे सुंदर बटरफ्लाई वॉल कटआउट्स।',
    },
    image: IMAGES.butterflyCutouts,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 50%',
  },

  // Rows 3–5: Symmetrical 3×3 Portrait Workshop Grid (all 9 natural 9:16 photos)
  {
    id: 'wc-arched-leaf-panel',
    category: 'decorative-panels',
    layoutGroup: 'portrait-grid',
    title: {
      en: '3D Fluted Arch & Botanical Leaf Panel',
      gu: '3D ફ્લુટેડ આર્ચ અને બોટેનિકલ લીફ પેનલ',
      hi: '3D फ्लूटेड आर्च व बॉटनिकल लीफ पैनल',
    },
    subtitle: {
      en: 'Woodcast Design · Decorative Wall Panel',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ડેકોરેટિવ વોલ પેનલ',
      hi: 'वुडकास्ट डिज़ाइन · डेकोरेटिव वॉल पैनल',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Full Wall Module',
    palette: {
      en: 'Green HDHMR · Framed Fluted Arch · Relief Leaf',
      gu: 'ગ્રીન HDHMR · ફ્રેમ્ડ ફ્લુટેડ આર્ચ · રિલીફ પાંદડું',
      hi: 'ग्रीन HDHMR · फ्रेम्ड फ्लूटेड आर्च · रिलीफ पत्ता',
    },
    description: {
      en: 'Contemporary framed wall panel combining clean curved fluting with an overlapping sculpted botanical leaf motif in moisture-resistant HDHMR.',
      gu: 'આધુનિક ફ્રેમ્ડ વોલ પેનલ જેમાં કર્વ્ડ ફ્લુટિંગ અને સુંદર પાંદડાની 3D કોતરણીનો અદ્ભુત સમન્વય છે.',
      hi: 'आधुनिक फ्रेम्ड वॉल पैनल जिसमें कर्व्ड फ्लूटिंग और आकर्षक पत्ते की 3D नक्काशी का संतुलित संगम है।',
    },
    image: IMAGES.archedLeafPanel,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 52%',
  },
  {
    id: 'wc-arched-star-jali',
    category: 'mdf-designs',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Arched Geometric Star Jali Partition',
      gu: 'આર્ચ્ડ જિયોમેટ્રિક સ્ટાર જાલી પાર્ટીશન',
      hi: 'आर्च्ड जियोमेट्रिक स्टार जाली पार्टीशन',
    },
    subtitle: {
      en: 'Woodcast Design · Custom Jali Cutwork',
      gu: 'વુડકાસ્ટ ડિઝાઇન · કસ્ટમ જાલી કટવર્ક',
      hi: 'वुडकास्ट डिज़ाइन · कस्टम जाली कटवर्क',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Full-Height Arch',
    palette: {
      en: 'Natural MDF / HDHMR · Precision Star Pattern',
      gu: 'નેચરલ MDF / HDHMR · સચોટ સ્ટાર પેટર્ન',
      hi: 'नेचुरल MDF / HDHMR · सटीक स्टार पैटर्न',
    },
    description: {
      en: 'Tall arched wooden jali divider featuring crisp interlocking geometric stars for elegant light filtering and spatial separation.',
      gu: 'સુંદર ઇન્ટરલોકિંગ સ્ટાર જિયોમેટ્રી ધરાવતું ઊંચું આર્ચ્ડ વુડન જાલી પાર્ટીશન.',
      hi: 'आकर्षक इंटरलॉकिंग स्टार जियोमेट्री वाला ऊँचा आर्च्ड वुडन जाली पार्टीशन।',
    },
    image: IMAGES.archedStarJali,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'wc-cnc-cutting-active',
    category: 'cnc-cutting',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Live CNC Router Concentric Ring Production',
      gu: 'લાઇવ CNC રાઉટર કોન્સેન્ટ્રિક રિંગ કટિંગ',
      hi: 'लाइव CNC राउटर रिंग कटिंग उत्पादन',
    },
    subtitle: {
      en: 'Woodcast Design · In-House Workshop',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ઇન-હાઉસ વર્કશોપ',
      hi: 'वुडकास्ट डिज़ाइन · इन-हाउस वर्कशॉप',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Batch Sheet Cutting',
    palette: {
      en: 'Wood-Finish Sheet · Uniform Precision Depth',
      gu: 'વુડ-ફિનિશ શીટ · સમાન સચોટ કટિંગ',
      hi: 'वुड-फिनिश शीट · समान सटीक कटिंग',
    },
    description: {
      en: 'Our in-house CNC spindle routing uniform concentric wooden rings across a full panel sheet for repeatable modular production.',
      gu: 'એકસરખા મોડ્યુલર ઉત્પાદન માટે અમારા CNC મશીન પર ફુલ શીટમાં સચોટ ગોળાકાર રિંગ કટિંગ.',
      hi: 'समान मॉड्यूलर उत्पादन के लिए हमारी CNC मशीन पर पूरी शीट में सटीक गोलाकार रिंग कटिंग।',
    },
    image: IMAGES.cncCuttingActive,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'wc-elephant-corbel',
    category: 'wood-carving',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Solid Wood Elephant & Lotus Corbel',
      gu: 'સોલિડ વુડ હાથી અને કમળ કોર્બેલ',
      hi: 'सॉलिड वुड हाथी व कमल कॉर्बेल',
    },
    subtitle: {
      en: 'Woodcast Design · Traditional Carving',
      gu: 'વુડકાસ્ટ ડિઝાઇન · પરંપરાગત કાર્વિંગ',
      hi: 'वुडकास्ट डिज़ाइन · पारंपरिक कार्विंग',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Doorway Bracket',
    palette: {
      en: 'Natural Teak / Timber · Sculpted Arch Corner',
      gu: 'નેચરલ સાગ / ટિમ્બર · આર્ચ કોર્નર',
      hi: 'नेचुरल सागौन / टिम्बर · आर्च कॉर्नर',
    },
    description: {
      en: 'Deeply carved solid timber doorway bracket featuring a royal elephant and flowing lotus scrollwork for heritage entrances.',
      gu: 'ભવ્ય પ્રવેશદ્વાર અને મંદિર આર્ચ માટે રાજવી હાથી અને કમળની વેલની કોતરણી ધરાવતું સોલિડ વુડ કોર્બેલ.',
      hi: 'भव्य प्रवेशद्वार व मंदिर आर्च के लिए शाही हाथी और कमल बेल की नक्काशी वाला सॉलिड वुड कॉर्बेल।',
    },
    image: IMAGES.elephantCorbel,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 56%',
  },
  {
    id: 'wc-jali-strips-hdhmr',
    category: 'mdf-designs',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'HDHMR Arch & Floral Border Jali Strips',
      gu: 'HDHMR આર્ચ અને ફ્લોરલ બોર્ડર જાલી',
      hi: 'HDHMR आर्च व फ्लोरल बॉर्डर जाली',
    },
    subtitle: {
      en: 'Woodcast Design · Decorative Borders',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ડેકોરેટિવ બોર્ડર્સ',
      hi: 'वुडकास्ट डिज़ाइन · डेकोरेटिव बॉर्डर्स',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Vertical Border Strips',
    palette: {
      en: 'Green HDHMR · Floral Cutout Geometry',
      gu: 'ગ્રીન HDHMR · ફ્લોરલ કટઆઉટ પેટર્ન',
      hi: 'ग्रीन HDHMR · फ्लोरल कटआउट पैटर्न',
    },
    description: {
      en: 'Matched vertical border strips and scalloped arch toran panels ready for temple frames, foyer openings, and partition trims.',
      gu: 'મંદિર ફ્રેમ, ફોયર અને પાર્ટીશન ટ્રિમ માટે તૈયાર ફ્લોરલ જાલી સ્ટ્રિપ્સ અને આર્ચ તોરણ પેનલ્સ.',
      hi: 'मंदिर फ्रेम, फ़ोयर व पार्टीशन ट्रिम के लिए तैयार फ्लोरल जाली स्ट्रिप्स व आर्च तोरण पैनल।',
    },
    image: IMAGES.jaliStrips,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 42%',
  },
  {
    id: 'wc-fluted-sample-board',
    category: 'decorative-panels',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Fluted & Scalloped Wall Panel Samples',
      gu: 'ફ્લુટેડ અને સ્કેલોપ્ડ વોલ પેનલ સેમ્પલ્સ',
      hi: 'फ्लूटेड व स्कैलॉप्ड वॉल पैनल सैंपल',
    },
    subtitle: {
      en: 'Woodcast Design · Texture Library',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ટેક્સચર લાઈબ્રેરી',
      hi: 'वुडकास्ट डिज़ाइन · टेक्सचर लाइब्रेरी',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: '8+ Profile Options',
    palette: {
      en: 'HDHMR / MDF · Ribs, Flutes & Concave Waves',
      gu: 'HDHMR / MDF · રિબ્સ, ફ્લુટ્સ અને વેવ પ્રોફાઇલ્સ',
      hi: 'HDHMR / MDF · रिब्स, फ्लूट्स व वेव प्रोफाइल',
    },
    description: {
      en: 'Curated sample display board comparing linear grooves, bold flutes, fine micro-slats, and concave scalloped profiles in MDF and HDHMR.',
      gu: 'MDF અને HDHMR માં વિવિધ ગ્રૂવ્સ, બોલ્ડ ફ્લુટ્સ અને વેવ પેટર્નની સરખામણી માટેનો સેમ્પલ ડિસ્પ્લે બોર્ડ.',
      hi: 'MDF व HDHMR में विभिन्न ग्रूव्स, बोल्ड फ्लूट्स व वेव पैटर्न की तुलना के लिए सैंपल डिस्प्ले बोर्ड।',
    },
    image: IMAGES.flutedSamples,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 48%',
  },
  {
    id: 'wc-red-carved-motifs',
    category: 'wood-carving',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Classical CNC Carved Corner Motifs',
      gu: 'ક્લાસિકલ CNC કાર્વ્ડ કોર્નર મોટિફ્સ',
      hi: 'क्लासिकल CNC कार्व्ड कॉर्नर मोटिफ्स',
    },
    subtitle: {
      en: 'Woodcast Design · Applique Collection',
      gu: 'વુડકાસ્ટ ડિઝાઇન · એપ્લિક કલેક્શન',
      hi: 'वुडकास्ट डिज़ाइन · एप्लिक कलेक्शन',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Assorted Set',
    palette: {
      en: 'Red HDHMR · Floral Scroll & Crown Accents',
      gu: 'રેડ HDHMR · ફ્લોરલ સ્ક્રોલ અને ક્રાઉન ડિઝાઇન',
      hi: 'रेड HDHMR · फ्लोरल स्क्रोल व क्राउन डिज़ाइन',
    },
    description: {
      en: 'Collection of nine classic baroque-inspired CNC-carved ornamental appliques suited for wardrobes, main doors, mirrors, and wall moldings.',
      gu: 'વોર્ડરોબ, મેઈન ડોર, મિરર અને વોલ મોલ્ડિંગને સજાવવા માટે 9 ક્લાસિકલ CNC કાર્વ્ડ મોટિફ્સનો સંગ્રહ.',
      hi: 'वार्डरोब, मेन डोर, मिरर व वॉल मोल्डिंग को सजाने के लिए 9 क्लासिकल CNC कार्व्ड मोटिफ्स का संग्रह।',
    },
    image: IMAGES.redCarvedMotifs,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 52%',
  },
  {
    id: 'wc-lit-mandala-wall',
    category: 'interior-woodwork',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'Warm-Lit Layered 3D Mandala Wall Art',
      gu: 'વોર્મ-લિટ લેયર્ડ 3D મંડલા વોલ આર્ટ',
      hi: 'वॉर्म-लिट लेयर्ड 3D मंडला वॉल आर्ट',
    },
    subtitle: {
      en: 'Woodcast Design · Installed Feature Art',
      gu: 'વુડકાસ્ટ ડિઝાઇન · ઇન્સ્ટોલ્ડ ફીચર આર્ટ',
      hi: 'वुडकास्ट डिज़ाइन · इंस्टॉल्ड फीचर आर्ट',
    },
    locationLabel: {
      en: 'Woodcast Design · Actual Photo',
      gu: 'વુડકાસ્ટ ડિઝાઇન · અસલ ફોટો',
      hi: 'वुडकास्ट डिज़ाइन · वास्तविक फ़ोटो',
    },
    dimensions: 'Layered Relief',
    palette: {
      en: 'Dark Wood Layers · Warm Spot Illumination',
      gu: 'ડાર્ક વુડ લેયર્સ · વોર્મ સ્પોટ લાઇટિંગ',
      hi: 'डार्क वुड लेयर्स · वॉर्म स्पॉट लाइटिंग',
    },
    description: {
      en: 'Multi-layered geometric mandala wall piece coming alive under a warm spotlight with dramatic recessed shadows and sculptural depth.',
      gu: 'વોર્મ સ્પોટલાઇટ નીચે સુંદર ઊંડાણ અને પડછાયા રચતું મલ્ટી-લેયર્ડ જિયોમેટ્રિક મંડલા વોલ આર્ટ.',
      hi: 'वॉर्म स्पॉटलाइट के नीचे आकर्षक गहराई और परछाइयाँ रचती मल्टी-लेयर्ड जियोमेट्रिक मंडला वॉल आर्ट।',
    },
    image: IMAGES.litMandalaWall,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 48%',
  },
  {
    id: 'wc-stag-wall-art',
    category: 'mdf-designs',
    layoutGroup: 'portrait-grid',
    title: {
      en: 'CNC Laser-Cut Stag Head Silhouette',
      gu: 'CNC લેઝર-કટ હરણ સિલુએટ વોલ આર્ટ',
      hi: 'CNC लेज़र-कट हिरण सिलुएट वॉल आर्ट',
    },
    subtitle: {
      en: 'Woodcast Design · Custom Cutout Art',
      gu: 'વુડકાસ્ટ ડિઝાઇન · કસ્ટમ કટઆઉટ આર્ટ',
      hi: 'वुडकास्ट डिज़ाइन · कस्टम कटआउट आर्ट',
    },
    locationLabel: {
      en: 'Bhuvaladi Workshop · Actual Photo',
      gu: 'ભુવલડી વર્કશોપ · અસલ ફોટો',
      hi: 'भुवलडी वर्कशॉप · वास्तविक फ़ोटो',
    },
    dimensions: 'Custom Scale',
    palette: {
      en: 'Precision Cut MDF · Antler Silhouette Detail',
      gu: 'સચોટ કટ MDF · હરણના શિંગડાની ડિટેલ',
      hi: 'सटीक कट MDF · शार्प सिलुएट डिटेल',
    },
    description: {
      en: 'Striking stylized stag head cutout crafted with sharp curving lines — perfect for modern lounges, cafés, offices, and accent walls.',
      gu: 'આધુનિક લાઉન્જ, કાફે, ઓફિસ અને ફીચર વોલ માટે આકર્ષક શાર્પ કટિંગવાળું સ્ટેગ હેડ વોલ આર્ટ.',
      hi: 'आधुनिक लाउंज, कैफे, ऑफिस व फीचर वॉल के लिए शार्प कटिंग वाला आकर्षक स्टैग हेड वॉल आर्ट।',
    },
    image: IMAGES.stagWallArt,
    aspectClass: 'lg:col-span-4',
    objectFit: 'cover',
    objectPosition: '50% 52%',
  },
];

// Editable Before & After Showcase items — ALL 3 use exact 16:9 widescreen photography for ZERO letterbox bars
export const BEFORE_AFTER_PROJECTS: BeforeAfterItem[] = [
  {
    id: 'transformation-mdf-to-cnc-wall',
    category: 'decorative-panels',
    title: {
      en: 'Raw MDF Wall Framing to Backlit CNC Feature Wall',
      gu: 'રો MDF વોલ ફ્રેમિંગથી બેકલિટ CNC ફીચર વોલ',
      hi: 'रॉ MDF वॉल फ्रेमिंग से बैकलिट CNC फीचर वॉल',
    },
    subtitle: {
      en: 'Woodwork Transformation · Concept Visualization',
      gu: 'વુડવર્ક ટ્રાન્સફોર્મેશન · કોન્સેપ્ટ વિઝ્યુઅલાઇઝેશન',
      hi: 'वुडवर्क रूपांतरण · कॉन्सेप्ट विज़ुअलाइज़ेशन',
    },
    scopeNote: {
      en: 'Concept Visual · Replaceable Before/After Imagery',
      gu: 'કોન્સેપ્ટ વિઝ્યુઅલ · બદલી શકાય તેવા બિફોર/આફ્ટર ફોટા',
      hi: 'कॉन्सेप्ट विज़ुअल · बदलने योग्य बिफोर/आफ्टर फ़ोटो',
    },
    beforeMode: 'photo',
    beforeImage: IMAGES.beforeRaw,
    afterImage: IMAGES.afterPanels,
    highlights: {
      en: [
        'Batten framing to seamless fluted walnut paneling',
        'Central backlit geometric CNC jali insert',
        'Precision edge alignment & recessed cove illumination',
      ],
      gu: [
        'બેટન ફ્રેમિંગથી સીમલેસ ફ્લુટેડ વોલનટ પેનલિંગ',
        'સેન્ટ્રલ બેકલિટ જિયોમેટ્રિક CNC જાલી ઇન્સર્ટ',
        'સચોટ એજ અલાઈનમેન્ટ અને કન્સીલ્ડ કોવ લાઇટિંગ',
      ],
      hi: [
        'बैटन फ्रेमिंग से सीमलेस फ्लूटेड वॉलनट पैनलिंग',
        'सेंट्रल बैकलिट जियोमेट्रिक CNC जाली इंसर्ट',
        'सटीक एज अलाइनमेंट और कंसील्ड कोव लाइटिंग',
      ],
    },
  },
  {
    id: 'transformation-cad-to-octagonal-frame',
    category: 'interior-woodwork',
    title: {
      en: 'CAD Elevation Draft to Octagonal Stepped Ceiling Frame',
      gu: 'CAD એલિવેશન ડ્રાફ્ટથી ઓક્ટાગોનલ સ્ટેપ્ડ સીલિંગ ફ્રેમ',
      hi: 'CAD एलिवेशन ड्राफ्ट से ऑक्टागोनल स्टेप्ड सीलिंग फ्रेम',
    },
    subtitle: {
      en: 'Blueprint Planning to Actual Woodcast Workshop Output',
      gu: 'બ્લુપ્રિન્ટ પ્લાનિંગથી અસલ વુડકાસ્ટ વર્કશોપ આઉટપુટ',
      hi: 'ब्लूप्रिंट प्लानिंग से वास्तविक वुडकास्ट वर्कशॉप आउटपुट',
    },
    scopeNote: {
      en: 'Design Draft vs. Actual Bhuvaladi Workshop Photo',
      gu: 'ડિઝાઇન ડ્રાફ્ટ વિરુદ્ધ અસલ ભુવલડી વર્કશોપ ફોટો',
      hi: 'डिज़ाइन ड्राफ्ट बनाम वास्तविक भुवलडी वर्कशॉप फ़ोटो',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.octagonalFrame,
    highlights: {
      en: [
        'Precision mitered octagonal stepped cornice',
        'Multi-profile routed edges in durable HDHMR',
        'Aligned mounting cleats ready for ceiling installation',
      ],
      gu: [
        'સચોટ માઇટર્ડ ઓક્ટાગોનલ સ્ટેપ્ડ કોર્નિસ',
        'ટકાઉ HDHMR માં મલ્ટી-પ્રોફાઇલ રાઉટેડ એજ',
        'સીલિંગ ઇન્સ્ટોલેશન માટે તૈયાર માઉન્ટિંગ ફ્રેમ',
      ],
      hi: [
        'सटीक माइटर्ड ऑक्टागोनल स्टेप्ड कॉर्निस',
        'टिकाऊ HDHMR में मल्टी-प्रोफाइल राउटेड एज',
        'सीलिंग इंस्टॉलेशन के लिए तैयार माउंटिंग फ्रेम',
      ],
    },
  },
  {
    id: 'transformation-cad-to-feature-lounge',
    category: 'decorative-panels',
    title: {
      en: 'Architectural Grid to Fluted & Backlit Jali Wall',
      gu: 'આર્કિટેક્ચરલ ગ્રીડથી ફ્લુટેડ અને બેકલિટ જાલી વોલ',
      hi: 'आर्किटेक्चरल ग्रिड से फ्लूटेड व बैकलिट जाली वॉल',
    },
    subtitle: {
      en: 'Elevation Study to Concept Interior Composition',
      gu: 'એલિવેશન સ્ટડીથી કોન્સેપ્ટ ઇન્ટિરિયર કમ્પોઝિશન',
      hi: 'एलिवेशन स्टडी से कॉन्सेप्ट इंटीरियर डिज़ाइन',
    },
    scopeNote: {
      en: 'Elevation Study vs. Concept Visualization',
      gu: 'એલિવેશન સ્ટડી વિરુદ્ધ કોન્સેપ્ટ વિઝ્યુઅલાઇઝેશન',
      hi: 'एलिवेशन स्टडी बनाम कॉन्सेप्ट विज़ुअलाइज़ेशन',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.heroCnc,
    highlights: {
      en: [
        'Full-height fluted vertical walnut battens',
        'Warm recessed backlighting behind geometric screen',
        'Cohesive shadow play & architectural symmetry',
      ],
      gu: [
        'ફુલ-હાઈટ ફ્લુટેડ વર્ટિકલ વોલનટ બેટન્સ',
        'જિયોમેટ્રિક સ્ક્રીન પાછળ વોર્મ બેકલાઇટિંગ',
        'સુંદર શેડો પ્લે અને આર્કિટેક્ચરલ સમપ્રમાણતા',
      ],
      hi: [
        'फुल-हाइट फ्लूटेड वर्टिकल वॉलनट बैटन',
        'जियोमेट्रिक स्क्रीन के पीछे वॉर्म बैकलाइटिंग',
        'आकर्षक शैडो प्ले व आर्किटेक्चरल संतुलन',
      ],
    },
  },
];

// Real Woodcast Design highlights linked to @woodcast_design on Instagram (uniform full-bleed 4:5 tiles)
export const INSTAGRAM_GALLERY_ITEMS: InstagramGalleryItem[] = [
  {
    id: 'ig-1',
    image: IMAGES.treeOfLifeSign,
    caption: {
      en: 'Woodcast Design Signature Tree-of-Life',
      gu: 'વુડકાસ્ટ ડિઝાઇન સિગ્નેચર ટ્રી-ઓફ-લાઇફ',
      hi: 'वुडकास्ट डिज़ाइन सिग्नेचर ट्री-ऑफ-लाइफ',
    },
    objectFit: 'cover',
    objectPosition: '50% 55%',
  },
  {
    id: 'ig-2',
    image: IMAGES.mandalaHandHeld,
    caption: {
      en: 'Precision CNC Carved Round Mandala',
      gu: 'સચોટ CNC કાર્વ્ડ રાઉન્ડ મંડલા',
      hi: 'सटीक CNC कार्व्ड राउंड मंडला',
    },
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'ig-3',
    image: IMAGES.archedLeafPanel,
    caption: {
      en: 'Fluted Arch & Botanical Leaf HDHMR Panel',
      gu: 'ફ્લુટેડ આર્ચ અને બોટેનિકલ લીફ HDHMR પેનલ',
      hi: 'फ्लूटेड आर्च व बॉटनिकल लीफ HDHMR पैनल',
    },
    objectFit: 'cover',
    objectPosition: '50% 52%',
  },
  {
    id: 'ig-4',
    image: IMAGES.archedStarJali,
    caption: {
      en: 'Arched Geometric Star Wooden Jali',
      gu: 'આર્ચ્ડ જિયોમેટ્રિક સ્ટાર વુડન જાલી',
      hi: 'आर्च्ड जियोमेट्रिक स्टार वुडन जाली',
    },
    objectFit: 'cover',
    objectPosition: '50% 45%',
  },
  {
    id: 'ig-5',
    image: IMAGES.flutedSamples,
    caption: {
      en: 'Fluted & Scalloped Wall Panel Samples',
      gu: 'ફ્લુટેડ અને સ્કેલોપ્ડ વોલ પેનલ સેમ્પલ્સ',
      hi: 'फ्लूटेड व स्कैलॉप्ड वॉल पैनल सैंपल',
    },
    objectFit: 'cover',
    objectPosition: '50% 48%',
  },
  {
    id: 'ig-6',
    image: IMAGES.litMandalaWall,
    caption: {
      en: 'Warm-Lit Layered 3D Mandala Wall Art',
      gu: 'વોર્મ-લિટ લેયર્ડ 3D મંડલા વોલ આર્ટ',
      hi: 'वॉर्म-लिट लेयर्ड 3D मंडला वॉल आर्ट',
    },
    objectFit: 'cover',
    objectPosition: '50% 48%',
  },
];
