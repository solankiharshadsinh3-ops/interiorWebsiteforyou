import type { Language } from '../types';

export interface TranslationBundle {
  nav: {
    about: string;
    services: string;
    portfolio: string;
    transformations: string;
    process: string;
    contact: string;
    bookConsultation: string;
    allServices: string;
    serviceItems: string[];
  };
  hero: {
    locationLine: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    body: string;
    pillars: { label: string; value: string }[];
  };
  servicesOverview: {
    kicker: string;
    title: string;
    subtitle: string;
    editableNote: string;
    exploreCta: string;
  };
  dedicatedSections: {
    tags: string[];
    inquireService: string;
    keyFocus: string;
  };
  portfolio: {
    kicker: string;
    title: string;
    subtitle: string;
    placeholderNote: string;
    filters: {
      all: string;
      cncCutting: string;
      mdfDesigns: string;
      woodCarving: string;
      decorativePanels: string;
      interiorWoodwork: string;
    };
    viewDetails: string;
    closeLightbox: string;
    inquireStyle: string;
    previous: string;
    next: string;
  };
  sacredArt: {
    kicker: string;
    title: string;
    subtitle: string;
    respectNote: string;
    filters: {
      all: string;
      deityCarvings: string;
      templeDoors: string;
      spiritualArt: string;
    };
    viewDetails: string;
    inquirePiece: string;
    closeLightbox: string;
    previous: string;
    next: string;
  };
  beforeAfter: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    sliderView: string;
    splitView: string;
    draftBadge: string;
    draftCaption: string;
    highlightsTitle: string;
    inquireTransform: string;
  };
  whyChoose: {
    kicker: string;
    title: string;
    items: { number: string; title: string; description: string }[];
  };
  process: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: { number: string; title: string; description: string }[];
  };
  reviews: {
    kicker: string;
    title: string;
    businessCategory: string;
    reviewCountLabel: string;
    addressLabel: string;
    phoneLabel: string;
    callNowCta: string;
    directionsCta: string;
    viewProfileCta: string;
    disclaimer: string;
  };
  instagram: {
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    previewNote: string;
  };
  faq: {
    kicker: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      serviceLabel: string;
      serviceOptions: string[];
      detailsLabel: string;
      detailsPlaceholder: string;
      submitBtn: string;
      whatsappBtn: string;
      callBtn: string;
      successTitle: string;
      successBody: string;
      backendNote: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        phoneInvalid: string;
        emailInvalid: string;
        detailsRequired: string;
      };
    };
  };
  location: {
    kicker: string;
    title: string;
    addressTitle: string;
    contactTitle: string;
    visitNoteTitle: string;
    visitNote: string;
    callNow: string;
    whatsappChat: string;
    openMaps: string;
    instagramLink: string;
    mapFallbackNote: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    servicesTitle: string;
    studioTitle: string;
    rights: string;
    openMaps: string;
    followInstagram: string;
  };
  floating: {
    whatsappTooltip: string;
    whatsappPrefill: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      portfolio: 'Gallery',
      transformations: 'Before & After',
      process: 'Process',
      contact: 'Contact',
      bookConsultation: 'Get in Touch',
      allServices: 'All Woodworking Services',
      serviceItems: [
        'CNC MDF Cutting',
        'HDHMR CNC Cutting',
        'CNC Wood Carving',
        'Decorative Wooden Wall Panels',
        'Laser Cutting Designs',
        'Custom Wooden Jali Designs',
        'Architectural Woodwork',
        'Custom Interior Woodwork',
      ],
    },
    hero: {
      locationLine: 'Bhuvaladi, Ahmedabad · 5.0 ★ (177 Google Reviews)',
      headline: 'Crafting Designs. Shaping Spaces.',
      subheadline:
        'Precision craftsmanship, creative woodwork and innovative design solutions that bring architectural ideas to life.',
      primaryCta: 'EXPLORE OUR WORK',
      secondaryCta: 'GET IN TOUCH',
      scrollLabel: 'Scroll to explore',
    },
    about: {
      kicker: 'About Woodcast Design',
      title: 'Where Creativity Meets Craftsmanship.',
      lead: 'Woodcast Design brings creativity, precision and thoughtful craftsmanship together to create distinctive wooden design solutions and architectural details.',
      body: 'Based in Satya Industrial Park-2, Bhuvaladi, Ahmedabad, we focus on clean geometry, refined proportions, and customized CNC and decorative woodworking tailored to modern residential and commercial interiors.',
      pillars: [
        { label: 'Category', value: 'Interior Designer' },
        { label: 'Location', value: 'Bhuvaladi, Ahmedabad' },
        { label: 'Google Rating', value: '5.0 / 5 (177 Reviews)' },
        { label: 'Specialization', value: 'CNC & Woodwork' },
      ],
    },
    servicesOverview: {
      kicker: 'Our Capabilities',
      title: 'CNC Woodworking & Design Services',
      subtitle:
        'Thoughtfully structured woodwork offerings spanning precision sheet cutting, intricate carving, decorative wall panels, and custom architectural details.',
      editableNote: 'Service scope is customizable to your project drawings, material preferences, and site dimensions.',
      exploreCta: 'Spotlight',
    },
    dedicatedSections: {
      tags: [
        '01 · CNC MDF Cutting',
        '03 · CNC Wood Carving',
        '04 · Decorative Wooden Wall Panels',
        '06 · Custom Wooden Jali Designs',
      ],
      inquireService: 'Inquire About This Service',
      keyFocus: 'Key Craft Focus',
    },
    portfolio: {
      kicker: 'Design Gallery',
      title: 'Our Craftsmanship. Your Inspiration.',
      subtitle:
        'Explore genuine Woodcast Design workshop pieces across CNC cutting, MDF designs, 3D wood carving, decorative wall panels, and architectural woodwork.',
      placeholderNote:
        'All gallery items above showcase real Woodcast Design workshop photographs. Tap any piece to inspect details up close or inquire via WhatsApp.',
      filters: {
        all: 'All Designs',
        cncCutting: 'CNC Cutting',
        mdfDesigns: 'MDF Designs',
        woodCarving: 'Wood Carving',
        decorativePanels: 'Decorative Panels',
        interiorWoodwork: 'Interior Woodwork',
      },
      viewDetails: 'Inspect Design',
      closeLightbox: 'Close viewer',
      inquireStyle: 'Ask About This Design',
      previous: 'Previous',
      next: 'Next',
    },
    sacredArt: {
      kicker: 'Sacred & Temple Collection',
      title: 'Devotional Carvings & Mandir Woodwork',
      subtitle:
        'Dedicated, respectfully framed showcase of our handcrafted deity carvings, backlit mandir doors, and spiritual wooden artworks.',
      respectNote:
        'Every sacred artwork is displayed uncropped in full frame. Tap any piece to view fine carving details closely.',
      filters: {
        all: 'All Sacred Works',
        deityCarvings: 'Deity Carvings',
        templeDoors: 'Mandir & Doors',
        spiritualArt: 'Spiritual Art',
      },
      viewDetails: 'View Full Artwork',
      inquirePiece: 'Inquire for Custom Temple Piece',
      closeLightbox: 'Close viewer',
      previous: 'Previous',
      next: 'Next',
    },
    beforeAfter: {
      kicker: 'Interactive Transformation Showcase',
      title: 'From Raw Board to Refined Architecture',
      subtitle:
        'Drag the divider to compare starting framing or CAD pattern drafts against finished decorative panel and wood carving concepts.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      dragHint: 'Drag slider or use arrow keys',
      sliderView: 'Interactive Slider',
      splitView: 'Side-by-Side',
      draftBadge: 'CAD Pattern & Elevation Draft',
      draftCaption: 'Pre-machining vector grid & routing depth layout reference',
      highlightsTitle: 'Craft Highlights',
      inquireTransform: 'Discuss a Custom Wall',
    },
    whyChoose: {
      kicker: 'Why Woodcast Design',
      title: 'Built on Precision, Creativity & Care',
      items: [
        {
          number: '01',
          title: 'Precision Craftsmanship',
          description:
            'Carefully calibrated CNC routing and clean edge detailing across MDF, HDHMR, and wooden panels.',
        },
        {
          number: '02',
          title: 'Creative Design Solutions',
          description:
            'Balanced geometric motifs, contemporary fluted profiles, and adaptable screen designs for diverse spaces.',
        },
        {
          number: '03',
          title: 'Attention to Detail',
          description:
            'Thoughtful spacing, groove depth, border margins, and proportional alignment on every panel.',
        },
        {
          number: '04',
          title: 'Modern Design Concepts',
          description:
            'Clean architectural forms designed to pair effortlessly with warm lighting, veneers, laminates, and stone.',
        },
        {
          number: '05',
          title: 'Customized Woodwork',
          description:
            'Made-to-measure patterns and panel compositions scaled specifically to your wall, door, or partition dimensions.',
        },
        {
          number: '06',
          title: 'Quality-Focused Approach',
          description:
            'Consistent preparation and structured review at each step from initial drawing approval to final finish.',
        },
      ],
    },
    process: {
      kicker: 'Our Design Process',
      title: 'Six Clear Steps From Idea to Woodwork',
      subtitle:
        'A transparent workflow ensuring every cut, groove, and finish aligns with your design vision.',
      steps: [
        {
          number: '01',
          title: 'Understanding Requirements',
          description: 'Discuss your space, dimensions, design direction, and functional expectations.',
        },
        {
          number: '02',
          title: 'Design Concept & Planning',
          description: 'Explore suitable pattern styles, panel proportions, and architectural placement.',
        },
        {
          number: '03',
          title: 'Design Development',
          description: 'Refine CAD drawings, repeat scales, borders, and machining toolpath layouts.',
        },
        {
          number: '04',
          title: 'Material & Detail Selection',
          description: 'Select appropriate MDF, HDHMR, thickness, carving depth, and finish readiness.',
        },
        {
          number: '05',
          title: 'CNC Cutting & Craftsmanship',
          description: 'Execute precision cutting, carving, routing, and careful edge inspection.',
        },
        {
          number: '06',
          title: 'Final Finishing & Delivery',
          description: 'Complete quality checks, protective handling, and readiness for site installation.',
        },
      ],
    },
    reviews: {
      kicker: 'Google Business Profile',
      title: 'Trusted by 177 Reviewers on Google',
      businessCategory: 'Interior Designer',
      reviewCountLabel: '177 Google Reviews',
      addressLabel: 'Business Address',
      phoneLabel: 'Contact Number',
      callNowCta: 'Call Now',
      directionsCta: 'Get Directions',
      viewProfileCta: 'View Google Business Profile',
      disclaimer: 'Verified rating count provided for WOODCAST DESIGN · No fabricated testimonials displayed.',
    },
    instagram: {
      kicker: 'Instagram · @woodcast_design',
      title: 'Explore Our Creative World.',
      subtitle:
        'Discover real woodworking details, CNC patterns, decorative panels, and fresh design inspiration on our official Instagram profile.',
      cta: 'FOLLOW US ON INSTAGRAM',
      previewNote:
        'Featured Woodcast Design pieces shown above. Tap any photo or the button to visit @woodcast_design on Instagram.',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      title: 'Helpful Answers Before You Start',
      items: [
        {
          question: 'What CNC woodworking services can I inquire about at Woodcast Design?',
          answer:
            'You can inquire about CNC MDF cutting, HDHMR CNC cutting, 2D/3D CNC wood carving, decorative wooden wall panels, laser cutting designs, custom wooden jali partitions, architectural woodwork, and custom interior woodwork.',
        },
        {
          question: 'Where is Woodcast Design located in Ahmedabad?',
          answer:
            'Our workshop and business location is Satya Industrial Park-2, E-93, Bhuvaladi, Ahmedabad, Gujarat 382430, India.',
        },
        {
          question: 'Can designs be customized to exact wall or door measurements?',
          answer:
            'Yes. Share your site measurements, sketches, or reference ideas and we can tailor panel patterns, border margins, groove spacing, and thicknesses accordingly.',
        },
        {
          question: 'How do I get in touch or visit Woodcast Design?',
          answer:
            'Call us directly at 093758 07378, start a WhatsApp chat, or open our Google Maps location to plan your visit and confirm timing beforehand.',
        },
        {
          question: 'Where can I see updates and woodwork ideas from Woodcast Design?',
          answer:
            'Follow us on Instagram at @woodcast_design or check our Google Business Profile for our latest location details and 5.0-star rating across 177 reviews.',
        },
      ],
    },
    contact: {
      kicker: 'Start a Conversation',
      title: "Let's Create Something Extraordinary.",
      subtitle:
        'Share your woodworking, CNC design, or decorative panel requirements. Use the form to prepare your inquiry and send it directly via WhatsApp or phone.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your full name',
        phoneLabel: 'Phone Number',
        phonePlaceholder: '093758 07378',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        serviceLabel: 'Service Required',
        serviceOptions: [
          'CNC MDF Cutting',
          'HDHMR CNC Cutting',
          'CNC Wood Carving',
          'Decorative Wooden Wall Panels',
          'Laser Cutting Designs',
          'Custom Wooden Jali Designs',
          'Architectural Woodwork',
          'Custom Interior Woodwork',
        ],
        detailsLabel: 'Project Details',
        detailsPlaceholder: 'Share approximate size, board type (MDF/HDHMR), pattern idea, or timeline...',
        submitBtn: 'Prepare Inquiry',
        whatsappBtn: 'Send via WhatsApp',
        callBtn: 'Call Now',
        successTitle: 'Inquiry Summary Ready',
        successBody:
          'Your project details are formatted and ready to share. Tap below to send this message directly to Woodcast Design on WhatsApp or call us now.',
        backendNote:
          'Note: This website does not store or automatically deliver form submissions to a server. Please send via WhatsApp or call 093758 07378 to reach us.',
        sendAnother: 'Edit or Create Another',
        errors: {
          nameRequired: 'Please enter your full name.',
          phoneInvalid: 'Please enter a valid 10-digit phone number.',
          emailInvalid: 'Please enter a valid email address.',
          detailsRequired: 'Please share a brief note about your project details.',
        },
      },
    },
    location: {
      kicker: 'Find Us in Ahmedabad',
      title: 'Bhuvaladi Workshop & Google Maps',
      addressTitle: 'Full Business Address',
      contactTitle: 'Direct Contact',
      visitNoteTitle: 'Visit & Consultation',
      visitNote:
        'Please call or message us on WhatsApp before visiting to confirm availability and discuss your project requirements.',
      callNow: 'Call Now',
      whatsappChat: 'WhatsApp',
      openMaps: 'Get Directions',
      instagramLink: 'Instagram',
      mapFallbackNote: 'Satya Industrial Park-2, E-93, Bhuvaladi, Ahmedabad, Gujarat 382430, India.',
    },
    footer: {
      tagline: 'Premium Woodworking & Design Solutions.',
      quickLinksTitle: 'Navigation',
      servicesTitle: 'Services',
      studioTitle: 'Contact & Location',
      rights: 'All rights reserved.',
      openMaps: 'Open in Google Maps',
      followInstagram: 'Follow @woodcast_design',
    },
    floating: {
      whatsappTooltip: 'WhatsApp Woodcast Design',
      whatsappPrefill:
        'Hello Woodcast Design, I would like to inquire about CNC woodworking / decorative wooden panel designs in Ahmedabad.',
      backToTop: 'Back to top',
    },
  },
  gu: {
    nav: {
      about: 'અમારા વિશે',
      services: 'સેવાઓ',
      portfolio: 'ગેલેરી',
      transformations: 'બિફોર & આફ્ટર',
      process: 'પ્રક્રિયા',
      contact: 'સંપર્ક',
      bookConsultation: 'સંપર્ક કરો',
      allServices: 'બધી વુડવર્કિંગ સેવાઓ',
      serviceItems: [
        'CNC MDF કટિંગ',
        'HDHMR CNC કટિંગ',
        'CNC વુડ કાર્વિંગ',
        'ડેકોરેટિવ વુડન વોલ પેનલ્સ',
        'લેઝર કટિંગ ડિઝાઇન્સ',
        'કસ્ટમ વુડન જાલી ડિઝાઇન્સ',
        'આર્કિટેક્ચરલ વુડવર્ક',
        'કસ્ટમ ઇન્ટિરિયર વુડવર્ક',
      ],
    },
    hero: {
      locationLine: 'ભુવલડી, અમદાવાદ · 5.0 ★ (177 ગૂગલ રિવ્યુ)',
      headline: 'Crafting Designs. Shaping Spaces.',
      subheadline:
        'સચોટ કારીગરી, સર્જનાત્મક વુડવર્ક અને નવીન ડિઝાઇન સોલ્યુશન્સ જે આર્કિટેક્ચરલ વિચારોને જીવંત બનાવે છે.',
      primaryCta: 'અમારું કામ જુઓ',
      secondaryCta: 'સંપર્ક કરો',
      scrollLabel: 'વધુ જોવા સ્ક્રોલ કરો',
    },
    about: {
      kicker: 'Woodcast Design વિશે',
      title: 'જ્યાં સર્જનાત્મકતા અને કારીગરી મળે છે.',
      lead: 'Woodcast Design વિશિષ્ટ વુડન ડિઝાઇન સોલ્યુશન્સ અને આર્કિટેક્ચરલ ડિટેલ્સ બનાવવા માટે સર્જનાત્મકતા, ચોકસાઈ અને કુશળ કારીગરીને એક સાથે લાવે છે.',
      body: 'સત્ય ઇન્ડસ્ટ્રિયલ પાર્ક-2, ભુવલડી, અમદાવાદમાં સ્થિત, અમે આધુનિક રેસિડેન્શિયલ અને કોમર્શિયલ ઇન્ટિરિયર માટે કસ્ટમાઇઝ્ડ CNC અને ડેકોરેટિવ વુડવર્કિંગ પર ધ્યાન કેન્દ્રિત કરીએ છીએ.',
      pillars: [
        { label: 'કેટેગરી', value: 'ઇન્ટિરિયર ડિઝાઇનર' },
        { label: 'સ્થાન', value: 'ભુવલડી, અમદાવાદ' },
        { label: 'ગૂગલ રેટિંગ', value: '5.0 / 5 (177 રિવ્યુ)' },
        { label: 'વિશેષતા', value: 'CNC અને વુડવર્ક' },
      ],
    },
    servicesOverview: {
      kicker: 'અમારી ક્ષમતાઓ',
      title: 'CNC વુડવર્કિંગ અને ડિઝાઇન સેવાઓ',
      subtitle:
        'સચોટ શીટ કટિંગ, બારીક કાર્વિંગ, ડેકોરેટિવ વોલ પેનલ્સ અને કસ્ટમ આર્કિટેક્ચરલ ડિટેલ્સ માટેની સુવ્યવસ્થિત સેવાઓ.',
      editableNote: 'તમારા પ્રોજેક્ટ ડ્રોઇંગ્સ, મટીરીયલ પસંદગી અને સાઇટ માપ મુજબ સેવાઓ કસ્ટમાઇઝ કરી શકાય છે.',
      exploreCta: 'વિગતો',
    },
    dedicatedSections: {
      tags: [
        '01 · CNC MDF કટિંગ',
        '03 · CNC વુડ કાર્વિંગ',
        '04 · ડેકોરેટિવ વુડન વોલ પેનલ્સ',
        '06 · કસ્ટમ વુડન જાલી ડિઝાઇન્સ',
      ],
      inquireService: 'આ સેવા વિશે પૂછપરછ કરો',
      keyFocus: 'મુખ્ય કારીગરી ફોકસ',
    },
    portfolio: {
      kicker: 'ડિઝાઇન ગેલેરી',
      title: 'અમારી કારીગરી. તમારી પ્રેરણા.',
      subtitle:
        'CNC કટિંગ, MDF ડિઝાઇન્સ, 3D વુડ કાર્વિંગ, ડેકોરેટિવ પેનલ્સ અને આર્કિટેક્ચરલ વુડવર્કના અસલ વુડકાસ્ટ ડિઝાઇન ફોટા જુઓ.',
      placeholderNote:
        'ઉપરની ગેલેરીમાં Woodcast Design ના અસલ વર્કશોપ ફોટા દર્શાવ્યા છે. વિગતવાર જોવા અથવા WhatsApp પર પૂછપરછ કરવા કોઈપણ ડિઝાઇન પર ક્લિક કરો.',
      filters: {
        all: 'બધી ડિઝાઇન્સ',
        cncCutting: 'CNC કટિંગ',
        mdfDesigns: 'MDF ડિઝાઇન્સ',
        woodCarving: 'વુડ કાર્વિંગ',
        decorativePanels: 'ડેકોરેટિવ પેનલ્સ',
        interiorWoodwork: 'ઇન્ટિરિયર વુડવર્ક',
      },
      viewDetails: 'ડિઝાઇન જુઓ',
      closeLightbox: 'બંધ કરો',
      inquireStyle: 'આ ડિઝાઇન વિશે પૂછો',
      previous: 'પાછળ',
      next: 'આગળ',
    },
    sacredArt: {
      kicker: 'પવિત્ર અને મંદિર કલેક્શન',
      title: 'ભગવાનની કોતરણી અને મંદિર વુડવર્ક',
      subtitle:
        'ભગવાનની કાર્વિંગ, બેકલિટ મંદિર દરવાજા અને આધ્યાત્મિક વુડન કલાકૃતિઓનું આદરપૂર્વક અને સંપૂર્ણ ફ્રેમમાં પ્રદર્શન.',
      respectNote:
        'દરેક પવિત્ર કલાકૃતિને કોઈપણ કટિંગ વગર સંપૂર્ણ ફ્રેમમાં દર્શાવવામાં આવી છે. બારીક કોતરણી જોવા માટે ક્લિક કરો.',
      filters: {
        all: 'બધી પવિત્ર કૃતિઓ',
        deityCarvings: 'ભગવાનની કોતરણી',
        templeDoors: 'મંદિર અને દરવાજા',
        spiritualArt: 'આધ્યાત્મિક આર્ટ',
      },
      viewDetails: 'સંપૂર્ણ ફોટો જુઓ',
      inquirePiece: 'કસ્ટમ મંદિર ડિઝાઇન માટે પૂછો',
      closeLightbox: 'બંધ કરો',
      previous: 'પાછળ',
      next: 'આગળ',
    },
    beforeAfter: {
      kicker: 'ઇન્ટરેક્ટિવ ટ્રાન્સફોર્મેશન શોકેસ',
      title: 'રો બોર્ડથી રિફાઇન્ડ આર્કિટેક્ચર સુધી',
      subtitle:
        'શરૂઆતના ફ્રેમિંગ કે CAD પેટર્ન ડ્રાફ્ટની તૈયાર ડેકોરેટિવ પેનલ અને વુડ કાર્વિંગ કોન્સેપ્ટ સાથે સરખામણી કરવા સ્લાઇડર ખસેડો.',
      beforeLabel: 'પહેલાં (Before)',
      afterLabel: 'પછી (After)',
      dragHint: 'સ્લાઇડર ખસેડો અથવા એરો કી વાપરો',
      sliderView: 'ઇન્ટરેક્ટિવ સ્લાઇડર',
      splitView: 'બાજુ-બાજુ વ્યૂ',
      draftBadge: 'CAD પેટર્ન અને એલિવેશન ડ્રાફ્ટ',
      draftCaption: 'મશીનિંગ પહેલાંનું વેક્ટર ગ્રીડ અને ડેપ્થ લેઆઉટ રેફરન્સ',
      highlightsTitle: 'કારીગરીના મુખ્ય અંશો',
      inquireTransform: 'કસ્ટમ વોલ વિશે ચર્ચા કરો',
    },
    whyChoose: {
      kicker: 'શા માટે Woodcast Design',
      title: 'ચોકસાઈ, સર્જનાત્મકતા અને ગુણવત્તાનો સંગમ',
      items: [
        {
          number: '01',
          title: 'સચોટ કારીગરી',
          description: 'MDF, HDHMR અને વુડન પેનલ્સ પર સચોટ CNC રાઉટિંગ અને સ્વચ્છ એજ ડિટેલિંગ.',
        },
        {
          number: '02',
          title: 'સર્જનાત્મક ડિઝાઇન સોલ્યુશન્સ',
          description: 'વિવિધ સ્પેસને અનુરૂપ સંતુલિત જિયોમેટ્રિક મોટિફ્સ, ફ્લુટેડ પ્રોફાઇલ્સ અને સ્ક્રીન ડિઝાઇન્સ.',
        },
        {
          number: '03',
          title: 'ડિટેલ પર ધ્યાન',
          description: 'દરેક પેનલમાં સ્પેસિંગ, ગ્રૂવ ડેપ્થ, બોર્ડર માર્જિન અને પ્રમાણની ખાસ કાળજી.',
        },
        {
          number: '04',
          title: 'આધુનિક ડિઝાઇન કોન્સેપ્ટ્સ',
          description: 'વોર્મ લાઇટિંગ, વિનિયર, લેમિનેટ અને સ્ટોન સાથે સરળતાથી મેળ ખાતી સ્વચ્છ ડિઝાઇન.',
        },
        {
          number: '05',
          title: 'કસ્ટમાઇઝ્ડ વુડવર્ક',
          description: 'તમારી દીવાલ, દરવાજા કે પાર્ટીશનના ચોક્કસ માપ મુજબ તૈયાર થતા પેટર્ન અને પેનલ.',
        },
        {
          number: '06',
          title: 'ગુણવત્તા-કેન્દ્રિત અભિગમ',
          description: 'પ્રારંભિક ડ્રોઇંગ મંજૂરીથી ફાઇનલ ફિનિશ સુધી દરેક તબક્કે સુવ્યવસ્થિત ચકાસણી.',
        },
      ],
    },
    process: {
      kicker: 'અમારી ડિઝાઇન પ્રક્રિયા',
      title: 'વિચારથી વુડવર્ક સુધીના છ સરળ તબક્કા',
      subtitle: 'દરેક કટ, ગ્રૂવ અને ફિનિશ તમારા વિઝન મુજબ રહે તે માટે પારદર્શક પ્રક્રિયા.',
      steps: [
        {
          number: '01',
          title: 'જરૂરિયાતોની સમજ',
          description: 'તમારી સ્પેસ, માપ, ડિઝાઇન પસંદગી અને જરૂરિયાતોની વિગતવાર ચર્ચા.',
        },
        {
          number: '02',
          title: 'ડિઝાઇન કોન્સેપ્ટ અને પ્લાનિંગ',
          description: 'યોગ્ય પેટર્ન સ્ટાઇલ, પેનલ પ્રમાણ અને પ્લેસમેન્ટની પસંદગી.',
        },
        {
          number: '03',
          title: 'ડિઝાઇન ડેવલપમેન્ટ',
          description: 'CAD ડ્રોઇંગ્સ, રિપીટ સ્કેલ, બોર્ડર અને ટૂલપાથ લેઆઉટને આખરી ઓપ.',
        },
        {
          number: '04',
          title: 'મટીરીયલ અને ડિટેલ પસંદગી',
          description: 'યોગ્ય MDF, HDHMR, જાડાઈ, કાર્વિંગ ડેપ્થ અને ફિનિશની પસંદગી.',
        },
        {
          number: '05',
          title: 'CNC કટિંગ અને કારીગરી',
          description: 'સચોટ કટિંગ, કાર્વિંગ, રાઉટિંગ અને એજ ઇન્સ્પેક્શન.',
        },
        {
          number: '06',
          title: 'ફાઇનલ ફિનિશિંગ અને ડિલિવરી',
          description: 'ક્વોલિટી ચેક, સુરક્ષિત હેન્ડલિંગ અને ઇન્સ્ટોલેશન માટે તૈયારી.',
        },
      ],
    },
    reviews: {
      kicker: 'ગૂગલ બિઝનેસ પ્રોફાઇલ',
      title: 'ગૂગલ પર 177 રિવ્યુ સાથે વિશ્વાસપાત્ર',
      businessCategory: 'ઇન્ટિરિયર ડિઝાઇનર',
      reviewCountLabel: '177 ગૂગલ રિવ્યુ',
      addressLabel: 'બિઝનેસ સરનામું',
      phoneLabel: 'સંપર્ક નંબર',
      callNowCta: 'હવે કૉલ કરો',
      directionsCta: 'દિશા નિર્દેશ મેળવો',
      viewProfileCta: 'ગૂગલ બિઝનેસ પ્રોફાઇલ જુઓ',
      disclaimer: 'WOODCAST DESIGN માટે ચકાસાયેલ રેટિંગ સંખ્યા · કોઈ બનાવટી રિવ્યુ દર્શાવવામાં આવ્યા નથી.',
    },
    instagram: {
      kicker: 'Instagram · @woodcast_design',
      title: 'અમારી સર્જનાત્મક દુનિયા નિહાળો.',
      subtitle:
        'અમારા ઓફિશિયલ Instagram પ્રોફાઇલ પર અસલ વુડવર્કિંગ ડિટેલ્સ, CNC પેટર્ન, ડેકોરેટિવ પેનલ્સ અને નવી ડિઝાઇન પ્રેરણા જુઓ.',
      cta: 'INSTAGRAM પર ફોલો કરો',
      previewNote:
        'ઉપર Woodcast Design ના અસલ ફોટા બતાવ્યા છે. @woodcast_design ની મુલાકાત લેવા નીચે ક્લિક કરો.',
    },
    faq: {
      kicker: 'સામાન્ય પ્રશ્નો',
      title: 'શરૂઆત કરતાં પહેલાંના ઉપયોગી જવાબો',
      items: [
        {
          question: 'Woodcast Design માં કઈ CNC વુડવર્કિંગ સેવાઓ માટે પૂછપરછ કરી શકાય?',
          answer:
            'તમે CNC MDF કટિંગ, HDHMR CNC કટિંગ, 2D/3D CNC વુડ કાર્વિંગ, ડેકોરેટિવ વુડન વોલ પેનલ્સ, લેઝર કટિંગ ડિઝાઇન્સ, કસ્ટમ વુડન જાલી, આર્કિટેક્ચરલ અને ઇન્ટિરિયર વુડવર્ક માટે પૂછપરછ કરી શકો છો.',
        },
        {
          question: 'અમદાવાદમાં Woodcast Design ક્યાં આવેલું છે?',
          answer:
            'અમારું સરનામું સત્ય ઇન્ડસ્ટ્રિયલ પાર્ક-2, E-93, ભુવલડી, અમદાવાદ, ગુજરાત 382430, ભારત છે.',
        },
        {
          question: 'શું દીવાલ કે દરવાજાના માપ મુજબ ડિઝાઇન કસ્ટમાઇઝ થાય છે?',
          answer:
            'હા, તમારા સાઇટ માપ, સ્કેચ અથવા રેફરન્સ આઇડિયા શેર કરો અને અમે પેટર્ન, બોર્ડર અને ગ્રૂવ સ્પેસિંગ તે મુજબ તૈયાર કરી શકીએ છીએ.',
        },
        {
          question: 'સંપર્ક કે મુલાકાત કેવી રીતે કરવી?',
          answer:
            '093758 07378 પર સીધો કૉલ કરો, WhatsApp મેસેજ મોકલો અથવા મુલાકાત પહેલાં સમય નક્કી કરવા ગૂગલ મેપ્સ લોકેશન ખોલો.',
        },
        {
          question: 'Woodcast Design ના તાજા અપડેટ્સ ક્યાં જોવા મળે?',
          answer:
            'Instagram પર @woodcast_design ને ફોલો કરો અથવા અમારી ગૂગલ બિઝનેસ પ્રોફાઇલ જુઓ.',
        },
      ],
    },
    contact: {
      kicker: 'વાતચીત શરૂ કરો',
      title: 'ચાલો કંઈક અનોખું બનાવીએ.',
      subtitle:
        'તમારી વુડવર્કિંગ, CNC ડિઝાઇન અથવા ડેકોરેટિવ પેનલની જરૂરિયાતો શેર કરો. ફોર્મ દ્વારા મેસેજ તૈયાર કરી સીધો WhatsApp કે કૉલ કરો.',
      form: {
        nameLabel: 'પૂરું નામ',
        namePlaceholder: 'તમારું પૂરું નામ લખો',
        phoneLabel: 'ફોન નંબર',
        phonePlaceholder: '093758 07378',
        emailLabel: 'ઈમેલ સરનામું',
        emailPlaceholder: 'you@example.com',
        serviceLabel: 'જરૂરી સેવા',
        serviceOptions: [
          'CNC MDF કટિંગ',
          'HDHMR CNC કટિંગ',
          'CNC વુડ કાર્વિંગ',
          'ડેકોરેટિવ વુડન વોલ પેનલ્સ',
          'લેઝર કટિંગ ડિઝાઇન્સ',
          'કસ્ટમ વુડન જાલી ડિઝાઇન્સ',
          'આર્કિટેક્ચરલ વુડવર્ક',
          'કસ્ટમ ઇન્ટિરિયર વુડવર્ક',
        ],
        detailsLabel: 'પ્રોજેક્ટ વિગતો',
        detailsPlaceholder: 'અંદાજિત માપ, બોર્ડ પ્રકાર (MDF/HDHMR), પેટર્ન આઇડિયા લખો...',
        submitBtn: 'ઇન્ક્વાયરી તૈયાર કરો',
        whatsappBtn: 'WhatsApp પર મોકલો',
        callBtn: 'હવે કૉલ કરો',
        successTitle: 'ઇન્ક્વાયરી સારાંશ તૈયાર છે',
        successBody:
          'તમારી પ્રોજેક્ટ વિગતો શેર કરવા માટે તૈયાર છે. નીચે ક્લિક કરીને સીધો WhatsApp મેસેજ મોકલો અથવા કૉલ કરો.',
        backendNote:
          'નોંધ: આ વેબસાઇટ ફોર્મની વિગતો સર્વર પર આપમેળે મોકલતી નથી. સંપર્ક માટે કૃપા કરીને WhatsApp અથવા 093758 07378 પર કૉલ કરો.',
        sendAnother: 'ફેરફાર કરો / નવી ઇન્ક્વાયરી',
        errors: {
          nameRequired: 'કૃપા કરીને તમારું પૂરું નામ લખો.',
          phoneInvalid: 'કૃપા કરીને માન્ય 10-અંકનો ફોન નંબર દાખલ કરો.',
          emailInvalid: 'કૃપા કરીને માન્ય ઈમેલ સરનામું લખો.',
          detailsRequired: 'કૃપા કરીને તમારા પ્રોજેક્ટની ટૂંકી વિગત લખો.',
        },
      },
    },
    location: {
      kicker: 'અમદાવાદમાં અમારું સ્થાન',
      title: 'ભુવલડી વર્કશોપ અને ગૂગલ મેપ્સ',
      addressTitle: 'સંપૂર્ણ સરનામું',
      contactTitle: 'સીધો સંપર્ક',
      visitNoteTitle: 'મુલાકાત અને ચર્ચા',
      visitNote:
        'મુલાકાત પહેલાં ઉપલબ્ધતાની ખાતરી કરવા અને તમારા પ્રોજેક્ટ વિશે ચર્ચા કરવા કૉલ કે WhatsApp કરો.',
      callNow: 'હવે કૉલ કરો',
      whatsappChat: 'WhatsApp',
      openMaps: 'દિશા નિર્દેશ',
      instagramLink: 'Instagram',
      mapFallbackNote: 'સત્ય ઇન્ડસ્ટ્રિયલ પાર્ક-2, E-93, ભુવલડી, અમદાવાદ, ગુજરાત 382430, ભારત.',
    },
    footer: {
      tagline: 'પ્રીમિયમ વુડવર્કિંગ અને ડિઝાઇન સોલ્યુશન્સ.',
      quickLinksTitle: 'નેવિગેશન',
      servicesTitle: 'સેવાઓ',
      studioTitle: 'સંપર્ક અને સ્થાન',
      rights: 'સર્વ હકો સુરક્ષિત.',
      openMaps: 'ગૂગલ મેપ્સમાં ખોલો',
      followInstagram: '@woodcast_design ફોલો કરો',
    },
    floating: {
      whatsappTooltip: 'WhatsApp Woodcast Design',
      whatsappPrefill:
        'નમસ્તે Woodcast Design, હું અમદાવાદમાં CNC વુડવર્કિંગ / ડેકોરેટિવ વુડન પેનલ ડિઝાઇન્સ વિશે પૂછપરછ કરવા માંગુ છું.',
      backToTop: 'ઉપર જાઓ',
    },
  },
  hi: {
    nav: {
      about: 'हमारे बारे में',
      services: 'सेवाएँ',
      portfolio: 'गैलरी',
      transformations: 'बिफोर & आफ्टर',
      process: 'प्रक्रिया',
      contact: 'संपर्क',
      bookConsultation: 'संपर्क करें',
      allServices: 'सभी वुडवर्किंग सेवाएँ',
      serviceItems: [
        'CNC MDF कटिंग',
        'HDHMR CNC कटिंग',
        'CNC वुड कार्विंग',
        'डेकोरेटिव वुडन वॉल पैनल',
        'लेज़र कटिंग डिज़ाइन',
        'कस्टम वुडन जाली डिज़ाइन',
        'आर्किटेक्चरल वुडवर्क',
        'कस्टम इंटीरियर वुडवर्क',
      ],
    },
    hero: {
      locationLine: 'भुवलडी, अहमदाबाद · 5.0 ★ (177 गूगल रिव्यू)',
      headline: 'Crafting Designs. Shaping Spaces.',
      subheadline:
        'सटीक कारीगरी, रचनात्मक वुडवर्क और नवाचार से भरे डिज़ाइन समाधान जो आर्किटेक्चरल विचारों को साकार करते हैं।',
      primaryCta: 'हमारा काम देखें',
      secondaryCta: 'संपर्क करें',
      scrollLabel: 'अधिक देखने स्क्रॉल करें',
    },
    about: {
      kicker: 'Woodcast Design के बारे में',
      title: 'जहाँ रचनात्मकता और कारीगरी मिलती है।',
      lead: 'Woodcast Design विशिष्ट वुडन डिज़ाइन समाधान और आर्किटेक्चरल डिटेल्स बनाने के लिए रचनात्मकता, सटीकता और बारीक कारीगरी को एक साथ लाता है।',
      body: 'सत्य इंडस्ट्रियल पार्क-2, भुवलडी, अहमदाबाद में स्थित, हम आधुनिक रेजिडेंशियल और कमर्शियल इंटीरियर्स के लिए कस्टमाइज़्ड CNC और डेकोरेटिव वुडवर्किंग पर काम करते हैं।',
      pillars: [
        { label: 'श्रेणी', value: 'इंटीरियर डिज़ाइनर' },
        { label: 'स्थान', value: 'भुवलडी, अहमदाबाद' },
        { label: 'गूगल रेटिंग', value: '5.0 / 5 (177 रिव्यू)' },
        { label: 'विशेषज्ञता', value: 'CNC व वुडवर्क' },
      ],
    },
    servicesOverview: {
      kicker: 'हमारी क्षमताएँ',
      title: 'CNC वुडवर्किंग व डिज़ाइन सेवाएँ',
      subtitle:
        'सटीक शीट कटिंग, बारीक कार्विंग, डेकोरेटिव वॉल पैनल और कस्टम आर्किटेक्चरल डिटेल्स के लिए सुव्यवस्थित सेवाएँ।',
      editableNote: 'आपकी प्रोजेक्ट ड्रॉइंग्स, मटीरियल पसंद और साइट माप के अनुसार सेवाओं को कस्टमाइज़ किया जा सकता है।',
      exploreCta: 'विवरण',
    },
    dedicatedSections: {
      tags: [
        '01 · CNC MDF कटिंग',
        '03 · CNC वुड कार्विंग',
        '04 · डेकोरेटिव वुडन वॉल पैनल',
        '06 · कस्टम वुडन जाली डिज़ाइन',
      ],
      inquireService: 'इस सेवा के बारे में पूछें',
      keyFocus: 'मुख्य कारीगरी फोकस',
    },
    portfolio: {
      kicker: 'डिज़ाइन गैलरी',
      title: 'हमारी कारीगरी. आपकी प्रेरणा.',
      subtitle:
        'CNC कटिंग, MDF डिज़ाइन, 3D वुड कार्विंग, डेकोरेटिव पैनल और आर्किटेक्चरल वुडवर्क की वास्तविक वुडकास्ट डिज़ाइन फ़ोटो देखें।',
      placeholderNote:
        'ऊपर गैलरी में Woodcast Design की वास्तविक वर्कशॉप फ़ोटो दिखाई गई हैं। बारीकी से देखने या WhatsApp पर पूछताछ के लिए किसी भी डिज़ाइन पर टैप करें।',
      filters: {
        all: 'सभी डिज़ाइन',
        cncCutting: 'CNC कटिंग',
        mdfDesigns: 'MDF डिज़ाइन',
        woodCarving: 'वुड कार्विंग',
        decorativePanels: 'डेकोरेटिव पैनल',
        interiorWoodwork: 'इंटीरियर वुडवर्क',
      },
      viewDetails: 'डिज़ाइन देखें',
      closeLightbox: 'बंद करें',
      inquireStyle: 'इस डिज़ाइन के बारे में पूछें',
      previous: 'पिछला',
      next: 'अगला',
    },
    sacredArt: {
      kicker: 'पावन एवं मंदिर संग्रह',
      title: 'देव मूर्ति नक्काशी और मंदिर वुडवर्क',
      subtitle:
        'भगवान की कार्विंग, बैकलिट मंदिर दरवाज़े और आध्यात्मिक वुडन कलाकृतियों का सम्मानपूर्वक एवं पूर्ण फ्रेम में प्रदर्शन।',
      respectNote:
        'प्रत्येक पवित्र कलाकृति को बिना किसी कटिंग के पूर्ण फ्रेम में दिखाया गया है। बारीक नक्काशी देखने के लिए टैप करें।',
      filters: {
        all: 'सभी पावन कृतियाँ',
        deityCarvings: 'देव नक्काशी',
        templeDoors: 'मंदिर व दरवाज़े',
        spiritualArt: 'आध्यात्मिक कला',
      },
      viewDetails: 'पूर्ण चित्र देखें',
      inquirePiece: 'कस्टम मंदिर डिज़ाइन पूछें',
      closeLightbox: 'बंद करें',
      previous: 'पिछला',
      next: 'अगला',
    },
    beforeAfter: {
      kicker: 'इंटरैक्टिव ट्रांसफॉर्मेशन शोकेस',
      title: 'रॉ बोर्ड से रिफाइंड आर्किटेक्चर तक',
      subtitle:
        'शुरुआती फ्रेमिंग या CAD पैटर्न ड्राफ्ट की तैयार डेकोरेटिव पैनल व वुड कार्विंग कॉन्सेप्ट से तुलना करने के लिए स्लाइडर खींचें।',
      beforeLabel: 'पहले (Before)',
      afterLabel: 'बाद में (After)',
      dragHint: 'स्लाइडर खींचें या एरो की दबाएँ',
      sliderView: 'इंटरैक्टिव स्लाइडर',
      splitView: 'साइड-बाई-साइड',
      draftBadge: 'CAD पैटर्न व एलिवेशन ड्राफ्ट',
      draftCaption: 'मशीनिंग से पहले वेक्टर ग्रिड और डेप्थ लेआउट संदर्भ',
      highlightsTitle: 'कारीगरी के मुख्य बिंदु',
      inquireTransform: 'कस्टम वॉल पर चर्चा करें',
    },
    whyChoose: {
      kicker: 'क्यों चुनें Woodcast Design',
      title: 'सटीकता, रचनात्मकता और देखभाल का संगम',
      items: [
        {
          number: '01',
          title: 'सटीक कारीगरी',
          description: 'MDF, HDHMR और वुडन पैनल पर सटीक CNC राउटिंग और स्वच्छ एज डिटेलिंग।',
        },
        {
          number: '02',
          title: 'रचनात्मक डिज़ाइन समाधान',
          description: 'विभिन्न स्पेस के अनुरूप संतुलित जियोमेट्रिक मोटिफ्स, फ्लूटेड प्रोफाइल और स्क्रीन डिज़ाइन।',
        },
        {
          number: '03',
          title: 'बारीक विवरण पर ध्यान',
          description: 'हर पैनल में स्पेसिंग, ग्रूव डेप्थ, बॉर्डर मार्जिन और अनुपात की विशेष देखभाल।',
        },
        {
          number: '04',
          title: 'आधुनिक डिज़ाइन कॉन्सेप्ट्स',
          description: 'वॉर्म लाइटिंग, विनीयर, लैमिनेट और स्टोन के साथ सहजता से मेल खाने वाले स्वच्छ डिज़ाइन।',
        },
        {
          number: '05',
          title: 'कस्टमाइज़्ड वुडवर्क',
          description: 'आपकी दीवार, दरवाजे या पार्टीशन के सटीक माप के अनुसार तैयार पैटर्न और पैनल।',
        },
        {
          number: '06',
          title: 'गुणवत्ता-केंद्रित दृष्टिकोण',
          description: 'प्रारंभिक ड्रॉइंग स्वीकृति से अंतिम फिनिश तक हर चरण में सुव्यवस्थित समीक्षा।',
        },
      ],
    },
    process: {
      kicker: 'हमारी डिज़ाइन प्रक्रिया',
      title: 'विचार से वुडवर्क तक छह स्पष्ट चरण',
      subtitle: 'हर कट, ग्रूव और फिनिश आपकी दृष्टि के अनुरूप रहे, इसके लिए पारदर्शी कार्यप्रणाली।',
      steps: [
        {
          number: '01',
          title: 'आवश्यकताओं को समझना',
          description: 'आपकी स्पेस, माप, डिज़ाइन दिशा और जरूरतों पर विस्तृत चर्चा।',
        },
        {
          number: '02',
          title: 'डिज़ाइन कॉन्सेप्ट व प्लानिंग',
          description: 'उपयुक्त पैटर्न शैली, पैनल अनुपात और स्थान का चयन।',
        },
        {
          number: '03',
          title: 'डिज़ाइन डेवलपमेंट',
          description: 'CAD ड्रॉइंग्स, रिपीट स्केल, बॉर्डर और टूलपाथ लेआउट को अंतिम रूप देना।',
        },
        {
          number: '04',
          title: 'मटीरियल व डिटेल चयन',
          description: 'उपयुक्त MDF, HDHMR, मोटाई, कार्विंग डेप्थ और फिनिश का चयन।',
        },
        {
          number: '05',
          title: 'CNC कटिंग व कारीगरी',
          description: 'सटीक कटिंग, कार्विंग, राउटिंग और एज निरीक्षण।',
        },
        {
          number: '06',
          title: 'अंतिम फिनिशिंग व डिलीवरी',
          description: 'गुणवत्ता जांच, सुरक्षित पैकिंग और इंस्टॉलेशन के लिए तैयारी।',
        },
      ],
    },
    reviews: {
      kicker: 'गूगल बिज़नेस प्रोफाइल',
      title: 'गूगल पर 177 रिव्यू के साथ विश्वसनीय',
      businessCategory: 'इंटीरियर डिज़ाइनर',
      reviewCountLabel: '177 गूगल रिव्यू',
      addressLabel: 'बिज़नेस पता',
      phoneLabel: 'संपर्क नंबर',
      callNowCta: 'अभी कॉल करें',
      directionsCta: 'दिशा-निर्देश पाएँ',
      viewProfileCta: 'गूगल बिज़नेस प्रोफाइल देखें',
      disclaimer: 'WOODCAST DESIGN के लिए प्रमाणित रेटिंग संख्या · कोई काल्पनिक समीक्षा नहीं दिखाई गई है।',
    },
    instagram: {
      kicker: 'Instagram · @woodcast_design',
      title: 'हमारी रचनात्मक दुनिया देखें।',
      subtitle:
        'हमारे आधिकारिक Instagram प्रोफाइल पर वास्तविक वुडवर्किंग डिटेल्स, CNC पैटर्न, डेकोरेटिव पैनल और ताज़ा डिज़ाइन प्रेरणा देखें।',
      cta: 'INSTAGRAM पर फॉलो करें',
      previewNote:
        'ऊपर Woodcast Design की वास्तविक कृतियाँ दिखाई गई हैं। @woodcast_design देखने के लिए नीचे क्लिक करें।',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      title: 'शुरुआत से पहले उपयोगी उत्तर',
      items: [
        {
          question: 'Woodcast Design में किन CNC वुडवर्किंग सेवाओं के लिए पूछताछ की जा सकती है?',
          answer:
            'आप CNC MDF कटिंग, HDHMR CNC कटिंग, 2D/3D CNC वुड कार्विंग, डेकोरेटिव वुडन वॉल पैनल, लेज़र कटिंग डिज़ाइन, कस्टम वुडन जाली, आर्किटेक्चरल और इंटीरियर वुडवर्क के लिए पूछताछ कर सकते हैं।',
        },
        {
          question: 'अहमदाबाद में Woodcast Design कहाँ स्थित है?',
          answer:
            'हमारा पता सत्य इंडस्ट्रियल पार्क-2, E-93, भुवलडी, अहमदाबाद, गुजरात 382430, भारत है।',
        },
        {
          question: 'क्या दीवार या दरवाज़े के माप के अनुसार डिज़ाइन कस्टमाइज़ होते हैं?',
          answer:
            'हाँ, अपने साइट माप, स्केच या रेफरेंस आइडिया साझा करें और हम पैटर्न, बॉर्डर और ग्रूव स्पेसिंग उसी अनुसार तैयार कर सकते हैं।',
        },
        {
          question: 'संपर्क या विज़िट कैसे करें?',
          answer:
            '093758 07378 पर सीधे कॉल करें, WhatsApp संदेश भेजें या विज़िट से पहले समय तय करने के लिए गूगल मैप्स लोकेशन खोलें।',
        },
        {
          question: 'Woodcast Design के ताज़ा अपडेट्स कहाँ देखें?',
          answer:
            'Instagram पर @woodcast_design को फॉलो करें या हमारी गूगल बिज़नेस प्रोफाइल देखें।',
        },
      ],
    },
    contact: {
      kicker: 'बातचीत शुरू करें',
      title: 'आइए कुछ असाधारण बनाएँ।',
      subtitle:
        'अपनी वुडवर्किंग, CNC डिज़ाइन या डेकोरेटिव पैनल आवश्यकताओं को साझा करें। फ़ॉर्म से विवरण तैयार करें और सीधे WhatsApp या कॉल के माध्यम से भेजें।',
      form: {
        nameLabel: 'पूरा नाम',
        namePlaceholder: 'अपना पूरा नाम लिखें',
        phoneLabel: 'फ़ोन नंबर',
        phonePlaceholder: '093758 07378',
        emailLabel: 'ईमेल पता',
        emailPlaceholder: 'you@example.com',
        serviceLabel: 'आवश्यक सेवा',
        serviceOptions: [
          'CNC MDF कटिंग',
          'HDHMR CNC कटिंग',
          'CNC वुड कार्विंग',
          'डेकोरेटिव वुडन वॉल पैनल',
          'लेज़र कटिंग डिज़ाइन',
          'कस्टम वुडन जाली डिज़ाइन',
          'आर्किटेक्चरल वुडवर्क',
          'कस्टम इंटीरियर वुडवर्क',
        ],
        detailsLabel: 'प्रोजेक्ट विवरण',
        detailsPlaceholder: 'अनुमानित आकार, बोर्ड प्रकार (MDF/HDHMR), पैटर्न विचार लिखें...',
        submitBtn: 'पूछताछ तैयार करें',
        whatsappBtn: 'WhatsApp पर भेजें',
        callBtn: 'अभी कॉल करें',
        successTitle: 'पूछताछ सारांश तैयार है',
        successBody:
          'आपका प्रोजेक्ट विवरण साझा करने के लिए तैयार है। नीचे टैप करके WhatsApp पर भेजें या अभी कॉल करें।',
        backendNote:
          'नोट: यह वेबसाइट फ़ॉर्म डेटा को सर्वर पर स्वतः नहीं भेजती। कृपया हमसे जुड़ने के लिए WhatsApp या 093758 07378 पर कॉल करें।',
        sendAnother: 'संपादित करें / नई पूछताछ',
        errors: {
          nameRequired: 'कृपया अपना पूरा नाम लिखें।',
          phoneInvalid: 'कृपया मान्य 10-अंकों का फ़ोन नंबर दर्ज करें।',
          emailInvalid: 'कृपया मान्य ईमेल पता लिखें।',
          detailsRequired: 'कृपया अपने प्रोजेक्ट का संक्षिप्त विवरण लिखें।',
        },
      },
    },
    location: {
      kicker: 'अहमदाबाद में हमारा स्थान',
      title: 'भुवलडी वर्कशॉप व गूगल मैप्स',
      addressTitle: 'पूरा पता',
      contactTitle: 'सीधा संपर्क',
      visitNoteTitle: 'विज़िट व चर्चा',
      visitNote:
        'आने से पहले उपलब्धता सुनिश्चित करने और प्रोजेक्ट पर चर्चा के लिए कृपया कॉल या WhatsApp करें।',
      callNow: 'अभी कॉल करें',
      whatsappChat: 'WhatsApp',
      openMaps: 'दिशा-निर्देश',
      instagramLink: 'Instagram',
      mapFallbackNote: 'सत्य इंडस्ट्रियल पार्क-2, E-93, भुवलडी, अहमदाबाद, गुजरात 382430, भारत।',
    },
    footer: {
      tagline: 'प्रीमियम वुडवर्किंग और डिज़ाइन समाधान।',
      quickLinksTitle: 'नेविगेशन',
      servicesTitle: 'सेवाएँ',
      studioTitle: 'संपर्क व स्थान',
      rights: 'सर्वाधिकार सुरक्षित।',
      openMaps: 'गूगल मैप्स में खोलें',
      followInstagram: '@woodcast_design फॉलो करें',
    },
    floating: {
      whatsappTooltip: 'WhatsApp Woodcast Design',
      whatsappPrefill:
        'नमस्ते Woodcast Design, मैं अहमदाबाद में CNC वुडवर्किंग / डेकोरेटिव वुडन पैनल डिज़ाइन के बारे में पूछताछ करना चाहता हूँ।',
      backToTop: 'ऊपर जाएँ',
    },
  },
};
