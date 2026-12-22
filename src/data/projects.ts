import type {
  BeforeAfterItem,
  InstagramGalleryItem,
  PortfolioItem,
  ServiceOffering,
} from '../types';

export const IMAGES = {
  heroCnc: '/src/assets/images/woodcast_hero_cnc_1797958624501.jpg',
  cncMachine: '/src/assets/images/woodcast_cnc_machine_1797958624126.jpg',
  carvingDetail: '/src/assets/images/woodcast_carving_detail_1797958624209.jpg',
  woodenJali: '/src/assets/images/woodcast_wooden_jali_1797958624951.jpg',
  beforeRaw: '/src/assets/images/woodcast_before_raw_1797958623933.jpg',
  afterPanels: '/src/assets/images/woodcast_after_panels_1797958626083.jpg',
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
      en: 'Precision CNC routing for custom MDF patterns, fluted profiles, wall panels, and decorative interior elements.',
      gu: 'કસ્ટમ MDF પેટર્ન, ફ્લુટેડ પ્રોફાઇલ્સ, વોલ પેનલ્સ અને ડેકોરેટિવ ઇન્ટિરિયર એલિમેન્ટ્સ માટે સચોટ CNC રાઉટિંગ.',
      hi: 'कस्टम MDF पैटर्न, फ्लूटेड प्रोफाइल, वॉल पैनल और सजावटी इंटीरियर एलिमेंट्स के लिए सटीक CNC राउटिंग।',
    },
    deliverables: {
      en: ['Custom geometric patterns', 'Clean edge routing', 'Fluted & slatted sheet profiles', 'Ready-to-finish MDF panels'],
      gu: ['કસ્ટમ જિયોમેટ્રિક પેટર્ન', 'સ્વચ્છ એજ રાઉટિંગ', 'ફ્લુટેડ અને સ્લેટેડ પ્રોફાઇલ્સ', 'ફિનિશિંગ માટે તૈયાર MDF પેનલ્સ'],
      hi: ['कस्टम जियोमेट्रिक पैटर्न', 'साफ एज राउटिंग', 'फ्लूटेड व स्लेटेड प्रोफाइल', 'फिनिशिंग के लिए तैयार MDF पैनल'],
    },
    image: IMAGES.cncMachine,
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
    image: IMAGES.carvingDetail,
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
      en: 'Intricate 2D and 3D sculptural wood carving tailored for main doors, mandir backdrops, bed headboards, and art panels.',
      gu: 'મેઈન ડોર, મંદિર બેકડ્રોપ, હેડબોર્ડ અને આર્ટ પેનલ્સ માટે બારીક 2D અને 3D CNC વુડ કાર્વિંગ.',
      hi: 'मेन डोर, मंदिर बैकड्रॉप, हेडबोर्ड और आर्ट पैनल के लिए बारीक 2D और 3D CNC वुड कार्विंग।',
    },
    deliverables: {
      en: ['3D relief & floral motifs', 'Main door carving panels', 'Custom headboard textures', 'Balanced depth finishing'],
      gu: ['3D રિલીફ અને ફ્લોરલ મોટિફ્સ', 'મેઈન ડોર કાર્વિંગ પેનલ્સ', 'કસ્ટમ હેડબોર્ડ ટેક્સચર', 'સંતુલિત ડેપ્થ ફિનિશિંગ'],
      hi: ['3D रिलीफ व फ्लोरल मोटिफ्स', 'मेन डोर कार्विंग पैनल', 'कस्टम हेडबोर्ड टेक्सचर', 'संतुलित डेप्थ फिनिशिंग'],
    },
    image: IMAGES.carvingDetail,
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
      en: 'Architectural fluted, grooved, and backlit feature wall panels designed to add warmth, depth, and rhythm to modern interiors.',
      gu: 'આધુનિક ઇન્ટિરિયરમાં હૂંફ અને ઊંડાણ ઉમેરતી ફ્લુટેડ, ગ્રૂવ્ડ અને બેકલિટ ડેકોરેટિવ વુડન વોલ પેનલ્સ.',
      hi: 'आधुनिक इंटीरियर में गहराई और सौम्य भव्यता जोड़ने वाले फ्लूटेड, ग्रूव्ड और बैकलिट वुडन वॉल पैनल।',
    },
    deliverables: {
      en: ['Living room TV feature walls', 'Double-height foyer paneling', 'Cove & backlit panel grooves', 'Seamless modular panel joints'],
      gu: ['લિવિંગ રૂમ TV ફીચર વોલ્સ', 'ફોયર અને લોબી પેનલિંગ', 'બેકલિટ પેનલ ગ્રૂવ્સ', 'સીમલેસ મોડ્યુલર પેનલ જોઇન્ટ્સ'],
      hi: ['लिविंग रूम TV फीचर वॉल', 'फ़ोयर व लॉबी पैनलिंग', 'बैकलिट पैनल ग्रूव्स', 'सीमलेस मॉड्यूलर पैनल जॉइंट्स'],
    },
    image: IMAGES.afterPanels,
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
      en: 'Fine-detail decorative laser cutting concepts for delicate motifs, signage accents, lighting screens, and architectural inlays.',
      gu: 'બારીક મોટિફ્સ, સાઇનેજ એક્સેન્ટ્સ, લાઇટિંગ સ્ક્રીન્સ અને આર્કિટેક્ચરલ ઇનલે માટે સૂક્ષ્મ લેઝર કટિંગ ડિઝાઇન્સ.',
      hi: 'बारीक मोटिफ्स, साइनेज एक्सेंट, लाइटिंग स्क्रीन और आर्किटेक्चरल इनले के लिए सूक्ष्म लेज़र कटिंग डिज़ाइन।',
    },
    deliverables: {
      en: ['Ultra-fine geometric cutwork', 'Decorative screen inserts', 'Custom motif templates', 'Clean precision contours'],
      gu: ['અત્યંત બારીક જિયોમેટ્રિક કટવર્ક', 'ડેકોરેટિવ સ્ક્રીન ઇન્સર્ટ્સ', 'કસ્ટમ મોટિફ ટેમ્પલેટ્સ', 'સ્વચ્છ અને સચોટ કટિંગ'],
      hi: ['अत्यंत बारीक जियोमेट्रिक कटवर्क', 'डेकोरेटिव स्क्रीन इंसर्ट', 'कस्टम मोटिफ टेम्पलेट', 'स्वच्छ व सटीक कटिंग'],
    },
    image: IMAGES.woodenJali,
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
      en: 'Contemporary and traditional wooden jali partitions, ceiling inserts, and pooja room screens that filter light with elegance.',
      gu: 'પ્રકાશને સુંદર રીતે ગાળીને સ્પેસને અલગ પાડતા આધુનિક અને પરંપરાગત વુડન જાલી પાર્ટીશન, સીલિંગ અને પૂજા રૂમ સ્ક્રીન.',
      hi: 'रोशनी को सौम्यता से छानने वाले आधुनिक व पारंपरिक वुडन जाली पार्टीशन, सीलिंग और पूजा रूम स्क्रीन।',
    },
    deliverables: {
      en: ['Living & dining room partitions', 'Backlit mandir jali backdrops', 'False ceiling wooden screens', 'Custom pattern scaling'],
      gu: ['લિવિંગ અને ડાઇનિંગ પાર્ટીશન', 'બેકલિટ મંદિર જાલી બેકડ્રોપ', 'ફોલ્સ સીલિંગ વુડન સ્ક્રીન્સ', 'કસ્ટમ પેટર્ન સ્કેલિંગ'],
      hi: ['लिविंग व डाइनिंग पार्टीशन', 'बैकलिट मंदिर जाली बैकड्रॉप', 'फॉल्स सीलिंग वुडन स्क्रीन', 'कस्टम पैटर्न स्केलिंग'],
    },
    image: IMAGES.woodenJali,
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
      en: 'Structured wooden louvers, ceiling baffles, column cladding, and elevation accents designed to complement architectural lines.',
      gu: 'આર્કિટેક્ચરલ લાઇન્સને અનુરૂપ વુડન લૂવર્સ, સીલિંગ બેફલ્સ, કોલમ ક્લેડિંગ અને એલિવેશન એક્સેન્ટ્સ.',
      hi: 'आर्किटेक्चरल लाइनों के अनुरूप वुडन लूवर्स, सीलिंग बैफल्स, कॉलम क्लैडिंग और एलिवेशन एक्सेंट।',
    },
    deliverables: {
      en: ['Vertical louver systems', 'Ceiling slat features', 'Column & doorway framing', 'CAD-aligned panel drawings'],
      gu: ['વર્ટિકલ લૂવર સિસ્ટમ્સ', 'સીલિંગ સ્લેટ ફીચર્સ', 'કોલમ અને ડોરવે ફ્રેમિંગ', 'CAD-અલાઈન્ડ પેનલ ડ્રોઇંગ્સ'],
      hi: ['वर्टिकल लूवर सिस्टम', 'सीलिंग स्लैट फीचर्स', 'कॉलम व डोरवे फ्रेमिंग', 'CAD-अलाइन्ड पैनल ड्रॉइंग्स'],
    },
    image: IMAGES.heroCnc,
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
      en: ['Feature TV & console surrounds', 'Bespoke reception backdrops', 'Decorative wardrobe shutters', 'Custom finish coordination'],
      gu: ['ફીચર TV અને કન્સોલ સરાઉન્ડ્સ', 'રિસેપ્શન બેકડ્રોપ્સ', 'ડેકોરેટિવ વોર્ડરોબ શટર્સ', 'કસ્ટમ ફિનિશ કોઓર્ડિનેશન'],
      hi: ['फीचर TV व कंसोल सराउंड', 'रिसेप्शन बैकड्रॉप', 'डेकोरेटिव वार्डरोब शटर', 'कस्टम फिनिश समन्वय'],
    },
    image: IMAGES.heroCnc,
  },
];

// Editable concept gallery — visual reference imagery until real Woodcast Design project photos are added
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'woodcast-fluted-wall-concept',
    category: 'decorative-panels',
    title: {
      en: 'Fluted Walnut & Backlit Jali Feature Wall',
      gu: 'ફ્લુટેડ વોલનટ અને બેકલિટ જાલી ફીચર વોલ',
      hi: 'फ्लूटेड वॉलनट और बैकलिट जाली फीचर वॉल',
    },
    subtitle: {
      en: 'Reference Concept · Decorative Panels',
      gu: 'રેફરન્સ કોન્સેપ્ટ · ડેકોરેટિવ પેનલ્સ',
      hi: 'रेफरेंस कॉन्सेप्ट · डेकोरेटिव पैनल',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Custom Scale',
    palette: {
      en: 'Walnut Flutes · Warm Backlight · Architectural Trim',
      gu: 'વોલનટ ફ્લુટ્સ · વોર્મ બેકલાઇટ · આર્કિટેક્ચરલ ટ્રિમ',
      hi: 'वॉलनट फ्लूट्स · वॉर्म बैकलाइट · आर्किटेक्चरल ट्रिम',
    },
    description: {
      en: 'Floor-to-ceiling fluted wooden slats framing a backlit geometric CNC jali centerpiece designed to add depth and warm ambience.',
      gu: 'ફ્લોર-ટુ-સીલિંગ ફ્લુટેડ વુડન સ્લેટ્સ અને તેની વચ્ચે બેકલિટ જિયોમેટ્રિક CNC જાલીનું ભવ્ય સંયોજન.',
      hi: 'फ्लोर-टू-सीलिंग फ्लूटेड वुडन स्लैट्स के बीच बैकलिट जियोमेट्रिक CNC जाली का संतुलित संयोजन।',
    },
    image: IMAGES.heroCnc,
    aspectClass: 'lg:col-span-7 lg:row-span-2',
  },
  {
    id: 'woodcast-cnc-router-mdf',
    category: 'cnc-cutting',
    title: {
      en: 'Precision CNC MDF Geometric Routing',
      gu: 'સચોટ CNC MDF જિયોમેટ્રિક રાઉટિંગ',
      hi: 'सटीक CNC MDF जियोमेट्रिक राउटिंग',
    },
    subtitle: {
      en: 'Reference Concept · CNC Cutting',
      gu: 'રેફરન્સ કોન્સેપ્ટ · CNC કટિંગ',
      hi: 'रेफरेंस कॉन्सेप्ट · CNC कटिंग',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Custom Sheet',
    palette: {
      en: 'MDF / HDHMR · Crisp Groove Edges · CAD Pattern',
      gu: 'MDF / HDHMR · શાર્પ ગ્રૂવ એજ · CAD પેટર્ન',
      hi: 'MDF / HDHMR · शार्प ग्रूव एज · CAD पैटर्न',
    },
    description: {
      en: 'Clean architectural pattern routing prepared from digital CAD drawings for wall cladding, partitions, and modular shutters.',
      gu: 'વોલ ક્લેડિંગ, પાર્ટીશન અને મોડ્યુલર શટર્સ માટે ડિજિટલ CAD ડ્રોઇંગ્સ પરથી તૈયાર થતું સ્વચ્છ CNC કટિંગ.',
      hi: 'वॉल क्लैडिंग, पार्टीशन और मॉड्यूलर शटर के लिए डिजिटल CAD ड्रॉइंग्स से तैयार स्वच्छ CNC कटिंग।',
    },
    image: IMAGES.cncMachine,
    aspectClass: 'lg:col-span-5',
  },
  {
    id: 'woodcast-3d-relief-carving',
    category: 'wood-carving',
    title: {
      en: '3D Relief Carving & Fluted HDHMR Study',
      gu: '3D રિલીફ કાર્વિંગ અને ફ્લુટેડ HDHMR સ્ટડી',
      hi: '3D रिलीफ कार्विंग और फ्लूटेड HDHMR स्टडी',
    },
    subtitle: {
      en: 'Reference Concept · Wood Carving',
      gu: 'રેફરન્સ કોન્સેપ્ટ · વુડ કાર્વિંગ',
      hi: 'रेफरेंस कॉन्सेप्ट · वुड कार्विंग',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Bespoke Relief',
    palette: {
      en: 'Walnut Tone · Charcoal HDHMR · Sculpted Depth',
      gu: 'વોલનટ ટોન · ચારકોલ HDHMR · સ્કલ્પ્ટેડ ડેપ્થ',
      hi: 'वॉलनट टोन · चारकोल HDHMR · स्कल्प्टेड डेप्थ',
    },
    description: {
      en: 'Layered contour carving showcasing clean ridges and tactile timber texture suited for statement doors, headboards, and focal walls.',
      gu: 'મેઈન ડોર, હેડબોર્ડ અને ફોકલ વોલ માટે યોગ્ય ઊંડાણ અને બારીક ટેક્સચર ધરાવતું 3D રિલીફ વુડ કાર્વિંગ.',
      hi: 'मेन डोर, हेडबोर्ड और फोकल वॉल के लिए उपयुक्त गहराई व बारीक टेक्सचर वाली 3D रिलीफ वुड कार्विंग।',
    },
    image: IMAGES.carvingDetail,
    aspectClass: 'lg:col-span-5',
  },
  {
    id: 'woodcast-jali-partition',
    category: 'mdf-designs',
    title: {
      en: 'Architectural Geometric Wooden Jali Partition',
      gu: 'આર્કિટેક્ચરલ જિયોમેટ્રિક વુડન જાલી પાર્ટીશન',
      hi: 'आर्किटेक्चरल जियोमेट्रिक वुडन जाली पार्टीशन',
    },
    subtitle: {
      en: 'Reference Concept · MDF & Jali Designs',
      gu: 'રેફરન્સ કોન્સેપ્ટ · MDF અને જાલી ડિઝાઇન્સ',
      hi: 'रेफरेंस कॉन्सेप्ट · MDF व जाली डिज़ाइन',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Full-Height',
    palette: {
      en: 'Custom Cutwork · Daylight Shadow Play · Framed Trim',
      gu: 'કસ્ટમ કટવર્ક · નેચરલ શેડો પ્લે · ફ્રેમ્ડ ટ્રિમ',
      hi: 'कस्टम कटवर्क · नेचुरल शैडो प्ले · फ्रेम्ड ट्रिम',
    },
    description: {
      en: 'Precision-cut open screen divider balancing spatial separation with light flow and crisp repeating geometry.',
      gu: 'પ્રકાશની અવરજવર અને સુંદર જિયોમેટ્રિક પેટર્ન સાથે સ્પેસને અલગ કરતું કસ્ટમ વુડન જાલી પાર્ટીશન.',
      hi: 'रोशनी के प्रवाह और सटीक जियोमेट्रिक पैटर्न के साथ स्पेस को विभाजित करने वाला कस्टम वुडन जाली पार्टीशन।',
    },
    image: IMAGES.woodenJali,
    aspectClass: 'lg:col-span-6',
  },
  {
    id: 'woodcast-interior-feature-wall',
    category: 'interior-woodwork',
    title: {
      en: 'Backlit Paneling & Interior Woodwork Suite',
      gu: 'બેકલિટ પેનલિંગ અને ઇન્ટિરિયર વુડવર્ક',
      hi: 'बैकलिट पैनलिंग और इंटीरियर वुडवर्क',
    },
    subtitle: {
      en: 'Reference Concept · Interior Woodwork',
      gu: 'રેફરન્સ કોન્સેપ્ટ · ઇન્ટિરિયર વુડવર્ક',
      hi: 'रेफरेंस कॉन्सेप्ट · इंटीरियर वुडवर्क',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Made-to-Order',
    palette: {
      en: 'Fluted Timber · Central CNC Panel · Concealed LED',
      gu: 'ફ્લુટેડ ટિમ્બર · સેન્ટ્રલ CNC પેનલ · કન્સીલ્ડ LED',
      hi: 'फ्लूटेड टिम्बर · सेंट्रल CNC पैनल · कंसील्ड LED',
    },
    description: {
      en: 'Cohesive architectural wall composition uniting vertical fluted framing, recessed warm lighting, and bespoke CNC focal detailing.',
      gu: 'વર્ટિકલ ફ્લુટેડ ફ્રેમિંગ, વોર્મ કન્સીલ્ડ લાઇટિંગ અને CNC ફોકલ ડિટેલિંગ સાથેનું આકર્ષક વોલ કમ્પોઝિશન.',
      hi: 'वर्टिकल फ्लूटेड फ्रेमिंग, वॉर्म कंसील्ड लाइटिंग और CNC फोकल डिटेलिंग के साथ आकर्षक वॉल डिज़ाइन।',
    },
    image: IMAGES.afterPanels,
    aspectClass: 'lg:col-span-6',
  },
  {
    id: 'woodcast-cnc-detail-groove',
    category: 'cnc-cutting',
    title: {
      en: 'Linear Groove & Custom Shutter Pattern',
      gu: 'લીનિયર ગ્રૂવ અને કસ્ટમ શટર પેટર્ન',
      hi: 'लीनियर ग्रूव और कस्टम शटर पैटर्न',
    },
    subtitle: {
      en: 'Reference Concept · CNC Cutting & MDF',
      gu: 'રેફરન્સ કોન્સેપ્ટ · CNC કટિંગ અને MDF',
      hi: 'रेफरेंस कॉन्सेप्ट · CNC कटिंग व MDF',
    },
    locationLabel: {
      en: 'Visual Reference · Replaceable Gallery Image',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવી ગેલેરી ઇમેજ',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य गैलरी इमेज',
    },
    dimensions: 'Modular Fit',
    palette: {
      en: 'HDHMR / MDF · Uniform Channel Depth · Paint-Ready',
      gu: 'HDHMR / MDF · સમાન ચેનલ ડેપ્થ · પેઈન્ટ-રેડી',
      hi: 'HDHMR / MDF · समान चैनल डेप्थ · पेंट-रेडी',
    },
    description: {
      en: 'Precision-spaced vertical and geometric grooves designed for contemporary wardrobes, console doors, and acoustic wall accents.',
      gu: 'આધુનિક વોર્ડરોબ, કન્સોલ ડોર અને વોલ એક્સેન્ટ્સ માટે સમાન અંતરે તૈયાર થતા સચોટ ગ્રૂવ પેટર્ન.',
      hi: 'आधुनिक वार्डरोब, कंसोल डोर और वॉल एक्सेंट के लिए समान दूरी पर तैयार सटीक ग्रूव पैटर्न।',
    },
    image: IMAGES.carvingDetail,
    aspectClass: 'lg:col-span-6',
  },
];

// Editable Before & After Showcase items — swap images or add new items freely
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
      en: 'Woodwork Transformation · Decorative Wall Concept',
      gu: 'વુડવર્ક ટ્રાન્સફોર્મેશન · ડેકોરેટિવ વોલ કોન્સેપ્ટ',
      hi: 'वुडवर्क रूपांतरण · डेकोरेटिव वॉल कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Visual Reference · Replaceable Before/After Concept Imagery',
      gu: 'વિઝ્યુઅલ રેફરન્સ · બદલી શકાય તેવા બિફોર/આફ્ટર કોન્સેપ્ટ ફોટા',
      hi: 'विज़ुअल रेफरेंस · बदलने योग्य बिफोर/आफ्टर कॉन्सेप्ट फ़ोटो',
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
    id: 'transformation-cad-to-jali',
    category: 'mdf-designs',
    title: {
      en: 'CAD Pattern Draft to Custom Wooden Jali Screen',
      gu: 'CAD પેટર્ન ડ્રાફ્ટથી કસ્ટમ વુડન જાલી સ્ક્રીન',
      hi: 'CAD पैटर्न ड्राफ्ट से कस्टम वुडन जाली स्क्रीन',
    },
    subtitle: {
      en: 'Vector Blueprint to Cutwork · Jali Concept',
      gu: 'વેક્ટર બ્લુપ્રિન્ટથી કટવર્ક · જાલી કોન્સેપ્ટ',
      hi: 'वेक्टर ब्लूप्रिंट से कटवर्क · जाली कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Design Draft vs. Concept Finish',
      gu: 'ડિઝાઇન ડ્રાફ્ટ વિરુદ્ધ કોન્સેપ્ટ ફિનિશ',
      hi: 'डिज़ाइन ड्राफ्ट बनाम कॉन्सेप्ट फिनिश',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.woodenJali,
    highlights: {
      en: [
        'Scaled vector geometry for balanced light flow',
        'Consistent border margin for structural framing',
        'Clean precision CNC / laser cutting contours',
      ],
      gu: [
        'સંતુલિત પ્રકાશ માટે સ્કેલ્ડ વેક્ટર જિયોમેટ્રી',
        'સ્ટ્રક્ચરલ ફ્રેમિંગ માટે સમાન બોર્ડર માર્જિન',
        'સ્વચ્છ CNC / લેઝર કટિંગ કોન્ટૂર',
      ],
      hi: [
        'संतुलित रोशनी के लिए स्केल्ड वेक्टर जियोमेट्री',
        'स्ट्रक्चरल फ्रेमिंग के लिए समान बॉर्डर मार्जिन',
        'स्वच्छ CNC / लेज़र कटिंग कॉन्टूर',
      ],
    },
  },
  {
    id: 'transformation-cad-to-carving',
    category: 'wood-carving',
    title: {
      en: 'Elevation Grid to 3D CNC Relief Wood Carving',
      gu: 'એલિવેશન ગ્રીડથી 3D CNC રિલીફ વુડ કાર્વિંગ',
      hi: 'एलिवेशन ग्रिड से 3D CNC रिलीफ वुड कार्विंग',
    },
    subtitle: {
      en: 'Depth Planning to Finished Texture · Carving Concept',
      gu: 'ડેપ્થ પ્લાનિંગથી ફિનિશ્ડ ટેક્સચર · કાર્વિંગ કોન્સેપ્ટ',
      hi: 'डेप्थ प्लानिंग से तैयार टेक्सचर · कार्विंग कॉन्सेप्ट',
    },
    scopeNote: {
      en: 'Elevation Study vs. Concept Detail',
      gu: 'એલિવેશન સ્ટડી વિરુદ્ધ કોન્સેપ્ટ ડિટેલ',
      hi: 'एलिवेशन स्टडी बनाम कॉन्सेप्ट डिटेल',
    },
    beforeMode: 'architectural-draft',
    afterImage: IMAGES.carvingDetail,
    highlights: {
      en: [
        'Calibrated flute spacing & toolpath relief depth',
        'High-density HDHMR crisp surface finish',
        'Ready for veneer, polish, or matte PU coating',
      ],
      gu: [
        'સચોટ ફ્લુટ સ્પેસિંગ અને ટૂલપાથ રિલીફ ડેપ્થ',
        'હાઈ-ડેન્સિટી HDHMR શાર્પ સરફેસ ફિનિશ',
        'વિનિયર, પોલિશ અથવા મેટ PU કોટિંગ માટે તૈયાર',
      ],
      hi: [
        'सटीक फ्लूट स्पेसिंग व टूलपाथ रिलीफ डेप्थ',
        'हाई-डेंसिटी HDHMR शार्प सरफेस फिनिश',
        'विनीयर, पॉलिश या मैट PU कोटिंग के लिए तैयार',
      ],
    },
  },
];

// Curated visual preview tiles linked to Woodcast Design's official Instagram profile
export const INSTAGRAM_GALLERY_ITEMS: InstagramGalleryItem[] = [
  {
    id: 'ig-1',
    image: IMAGES.heroCnc,
    caption: {
      en: 'Fluted Wall Panel & Backlit Jali Study',
      gu: 'ફ્લુટેડ વોલ પેનલ અને બેકલિટ જાલી સ્ટડી',
      hi: 'फ्लूटेड वॉल पैनल व बैकलिट जाली स्टडी',
    },
  },
  {
    id: 'ig-2',
    image: IMAGES.cncMachine,
    caption: {
      en: 'Precision CNC MDF Routing Process',
      gu: 'સચોટ CNC MDF રાઉટિંગ પ્રક્રિયા',
      hi: 'सटीक CNC MDF राउटिंग प्रक्रिया',
    },
  },
  {
    id: 'ig-3',
    image: IMAGES.carvingDetail,
    caption: {
      en: '3D Relief Carving & Fluted HDHMR Detail',
      gu: '3D રિલીફ કાર્વિંગ અને ફ્લુટેડ HDHMR ડિટેલ',
      hi: '3D रिलीफ कार्विंग व फ्लूटेड HDHMR डिटेल',
    },
  },
  {
    id: 'ig-4',
    image: IMAGES.woodenJali,
    caption: {
      en: 'Geometric Wooden Jali Light & Shadow',
      gu: 'જિયોમેટ્રિક વુડન જાલી પ્રકાશ અને છાંયો',
      hi: 'जियोमेट्रिक वुडन जाली रोशनी व छाया',
    },
  },
  {
    id: 'ig-5',
    image: IMAGES.afterPanels,
    caption: {
      en: 'Architectural Feature Wall Composition',
      gu: 'આર્કિટેક્ચરલ ફીચર વોલ કમ્પોઝિશન',
      hi: 'आर्किटेक्चरल फीचर वॉल डिज़ाइन',
    },
  },
  {
    id: 'ig-6',
    image: IMAGES.beforeRaw,
    caption: {
      en: 'MDF Framing & Site Preparation Stage',
      gu: 'MDF ફ્રેમિંગ અને સાઇટ તૈયારીનો તબક્કો',
      hi: 'MDF फ्रेमिंग व साइट तैयारी चरण',
    },
  },
];
