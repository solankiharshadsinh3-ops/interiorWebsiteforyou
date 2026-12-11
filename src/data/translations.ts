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
    residential: string;
    kitchen: string;
    bedroomLiving: string;
    commercial: string;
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
    residentialTag: string;
    kitchenTag: string;
    bedroomTag: string;
    commercialTag: string;
    inquireService: string;
    keyFocus: string;
  };
  portfolio: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      residential: string;
      kitchen: string;
      bedroomLiving: string;
      commercial: string;
    };
    viewDetails: string;
    closeLightbox: string;
    inquireStyle: string;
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
    ratingLabel: string;
    reviewCountLabel: string;
    verifiedNote: string;
    shareFeedbackCta: string;
    disclaimer: string;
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
      spaceTypeLabel: string;
      spaceOptions: string[];
      areaLabel: string;
      areaPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      whatsappBtn: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        phoneInvalid: string;
        emailInvalid: string;
        messageRequired: string;
      };
    };
  };
  location: {
    kicker: string;
    title: string;
    addressTitle: string;
    hoursTitle: string;
    openNow: string;
    closedNow: string;
    callNow: string;
    whatsappChat: string;
    openMaps: string;
    days: string[];
    monFriHours: string;
    satHours: string;
    closedLabel: string;
    mapFallbackNote: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    servicesTitle: string;
    studioTitle: string;
    rights: string;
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
      portfolio: 'Portfolio',
      transformations: 'Before & After',
      process: 'Process',
      contact: 'Contact',
      bookConsultation: 'Book Consultation',
      allServices: 'All Design Services',
      residential: 'Residential Interiors',
      kitchen: 'Modular Kitchens',
      bedroomLiving: 'Bedroom & Living Room',
      commercial: 'Office & Commercial',
    },
    hero: {
      locationLine: 'Motera, Ahmedabad · 5.0 ★ Google Rating',
      headline: 'Architectural Calm, Tailored for Modern Living',
      subheadline:
        'KK Design Studio shapes warm, timeless residential and commercial interiors in Motera, Ahmedabad — uniting spatial clarity, tactile materials, and thoughtful craftsmanship.',
      primaryCta: 'Schedule a Studio Consultation',
      secondaryCta: 'Explore Transformations',
      scrollLabel: 'Scroll to explore',
    },
    about: {
      kicker: 'About KK Design Studio',
      title: 'Spaces Grounded in Proportion, Light, and Quiet Luxury',
      lead: 'Located in Motera, Ahmedabad, KK Design Studio approaches every interior as an enduring composition of natural light, functional flow, and curated finishes.',
      body: 'Rather than forcing fleeting trends onto a floor plan, we listen to how you live, cook, rest, and work. From bare-shell apartments and modular kitchens to serene bedrooms and executive workspaces, each detail is planned with clear drawings, transparent material palettes, and dedicated studio guidance.',
      pillars: [
        { label: 'Studio Location', value: 'Motera, Ahmedabad' },
        { label: 'Google Rating', value: '5.0 Stars (1 Review)' },
        { label: 'Design Scope', value: 'Residential & Commercial' },
        { label: 'Studio Hours', value: 'Mon–Sat · By Visit or Call' },
      ],
    },
    servicesOverview: {
      kicker: 'Design Capabilities',
      title: 'Tailored Interior Design Services',
      subtitle:
        'Structured around clarity at every step — from initial layout planning to material specification and styling.',
      editableNote: 'Customizable service scope tailored to your site requirements and budget.',
      exploreCta: 'View Details',
    },
    dedicatedSections: {
      residentialTag: '01 · Residential Interior Design',
      kitchenTag: '02 · Modular Kitchen Design',
      bedroomTag: '03 · Bedroom & Living Room Interiors',
      commercialTag: '04 · Office & Commercial Interiors',
      inquireService: 'Discuss This Space',
      keyFocus: 'Key Design Focus',
    },
    portfolio: {
      kicker: 'Curated Concept Gallery',
      title: 'Selected Interior Concepts',
      subtitle:
        'Explore our architectural moodboards and spatial concepts across living rooms, modular kitchens, master suites, and executive offices.',
      filters: {
        all: 'All Spaces',
        residential: 'Residential',
        kitchen: 'Modular Kitchens',
        bedroomLiving: 'Bedroom & Living',
        commercial: 'Commercial',
      },
      viewDetails: 'Inspect Concept',
      closeLightbox: 'Close viewer',
      inquireStyle: 'Inquire About This Style',
      previous: 'Previous',
      next: 'Next',
    },
    beforeAfter: {
      kicker: 'Interactive Transformation Showcase',
      title: 'From Raw Structure to Refined Living',
      subtitle:
        'Drag the divider across each project concept to compare the starting structural canvas with the finished interior vision.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      dragHint: 'Drag slider or use arrow keys',
      sliderView: 'Interactive Slider',
      splitView: 'Side-by-Side',
      draftBadge: 'Architectural Shell & Elevation Grid',
      draftCaption: 'Pre-finishing structural envelope & MEP alignment reference',
      highlightsTitle: 'Transformation Elements',
      inquireTransform: 'Plan a Renovation Like This',
    },
    whyChoose: {
      kicker: 'The KK Approach',
      title: 'Why Homeowners & Businesses Choose Us',
      items: [
        {
          number: '01',
          title: 'Clarity Before Execution',
          description:
            'Detailed spatial layouts, elevation references, and finish boards help you visualize every corner before work begins.',
        },
        {
          number: '02',
          title: 'Honest Material Curation',
          description:
            'Balanced palettes of natural stone, warm timber veneers, matte laminates, and brushed metals selected for durability in Ahmedabad’s climate.',
        },
        {
          number: '03',
          title: 'Space-Smart Ergonomics',
          description:
            'Every wardrobe, modular kitchen cabinet, and seating arrangement is proportioned for effortless daily movement and storage.',
        },
        {
          number: '04',
          title: 'Accessible Motera Studio',
          description:
            'Conveniently located behind Decathlon in Motera, making in-person material reviews and site coordination seamless across Ahmedabad.',
        },
      ],
    },
    process: {
      kicker: 'How We Work',
      title: 'A Structured Five-Stage Design Process',
      subtitle: 'Predictable milestones designed to keep your project calm, transparent, and well-coordinated.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Site Measurement',
          description: 'Understand your lifestyle, spatial needs, and timeline during a studio meet or site visit.',
        },
        {
          number: '02',
          title: 'Concept & Space Planning',
          description: 'Develop functional furniture layouts, circulation paths, and cohesive 3D visual directions.',
        },
        {
          number: '03',
          title: 'Materials, Lighting & Drawings',
          description: 'Curate stone, laminates, fabrics, hardware, and technical electrical/ceiling working drawings.',
        },
        {
          number: '04',
          title: 'Craftsmanship & Site Coordination',
          description: 'Coordinate carpentry, modular installation, surface finishes, and lighting alignment.',
        },
        {
          number: '05',
          title: 'Styling & Final Walkthrough',
          description: 'Inspect finishing details, place soft furnishings, and hand over a ready-to-live space.',
        },
      ],
    },
    reviews: {
      kicker: 'Client Trust',
      title: 'Rated 5.0 Stars on Google',
      ratingLabel: '5.0 out of 5.0',
      reviewCountLabel: 'Based on 1 Google Review',
      verifiedNote:
        'We publish only verified ratings and real client feedback. Client testimonials and completed project photographs are added directly as projects conclude.',
      shareFeedbackCta: 'Book Your Consultation',
      disclaimer: 'Verified studio rating · Motera, Ahmedabad',
    },
    faq: {
      kicker: 'Frequently Asked Questions',
      title: 'Answers Before You Begin',
      items: [
        {
          question: 'How do I book an initial consultation with KK Design Studio?',
          answer:
            'You can submit the project inquiry form below, call us directly at +91 95588 07736, or message us on WhatsApp to schedule a meeting at our Motera studio or your project site.',
        },
        {
          question: 'Which areas of Ahmedabad do you serve?',
          answer:
            'Our studio is based in Motera, Ahmedabad (behind Decathlon, opposite Manilal Party Plot), and we welcome residential and commercial inquiries across Ahmedabad and Gandhinagar.',
        },
        {
          question: 'Do you design both modular kitchens and complete home interiors?',
          answer:
            'Yes. You can engage us for a focused space such as a modular kitchen, master bedroom, or living room, or for a complete residential or commercial interior design scope.',
        },
        {
          question: 'What are your studio visiting hours?',
          answer:
            'We are open Monday to Friday from 9:00 AM to 7:00 PM, and Saturday from 9:00 AM to 3:00 PM. We are closed on Sundays.',
        },
        {
          question: 'Can I preview materials and layouts before site work starts?',
          answer:
            'Yes. Our design process includes space planning, 3D visual concepts, and hands-on material and finish selection so you feel confident in every decision beforehand.',
        },
      ],
    },
    contact: {
      kicker: 'Start Your Project',
      title: 'Request a Design Consultation',
      subtitle:
        'Share a few details about your home, kitchen, or workspace. We will respond promptly during studio hours.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your name',
        phoneLabel: 'Phone / WhatsApp Number',
        phonePlaceholder: '+91 98XXX XXXXX',
        emailLabel: 'Email Address (Optional)',
        emailPlaceholder: 'you@example.com',
        spaceTypeLabel: 'Project Type',
        spaceOptions: [
          'Complete Home Interior',
          'Modular Kitchen Design',
          'Bedroom & Living Room',
          'Office / Commercial Space',
          'Renovation & Remodeling',
        ],
        areaLabel: 'Approximate Area / Location',
        areaPlaceholder: 'e.g., 1,450 sq.ft · Motera, Ahmedabad',
        messageLabel: 'Project Vision & Notes',
        messagePlaceholder: 'Tell us about your timeline, rooms, or style preferences...',
        submitBtn: 'Submit Inquiry',
        whatsappBtn: 'Send via WhatsApp',
        successTitle: 'Inquiry Received',
        successBody:
          'Thank you for reaching out to KK Design Studio. Our team will connect with you shortly, or you can tap below to start a direct WhatsApp chat.',
        sendAnother: 'Submit Another Inquiry',
        errors: {
          nameRequired: 'Please enter your name.',
          phoneInvalid: 'Please enter a valid 10-digit phone number.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please share a brief note about your project.',
        },
      },
    },
    location: {
      kicker: 'Visit Our Studio',
      title: 'Motera, Ahmedabad Studio & Hours',
      addressTitle: 'Studio Address',
      hoursTitle: 'Business Hours',
      openNow: 'Open Now',
      closedNow: 'Currently Closed',
      callNow: 'Call Studio',
      whatsappChat: 'WhatsApp Us',
      openMaps: 'Get Directions',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      monFriHours: '9:00 AM – 7:00 PM',
      satHours: '9:00 AM – 3:00 PM',
      closedLabel: 'Closed',
      mapFallbackNote: 'Trilok Glory, 8, Opp. Manilal Party Plot, Behind Decathlon, Motera, Ahmedabad',
    },
    footer: {
      tagline: 'Thoughtful luxury interiors shaped with calm proportion, tactile finishes, and precision in Motera, Ahmedabad.',
      quickLinksTitle: 'Navigation',
      servicesTitle: 'Capabilities',
      studioTitle: 'Studio Contact',
      rights: 'All rights reserved.',
    },
    floating: {
      whatsappTooltip: 'Chat on WhatsApp',
      whatsappPrefill:
        'Hello KK Design Studio, I would like to discuss an interior design project in Ahmedabad.',
      backToTop: 'Back to top',
    },
  },
  gu: {
    nav: {
      about: 'અમારા વિશે',
      services: 'સેવાઓ',
      portfolio: 'પોર્ટફોલિયો',
      transformations: 'બિફોર & આફ્ટર',
      process: 'પ્રક્રિયા',
      contact: 'સંપર્ક',
      bookConsultation: 'કન્સલ્ટેશન બુક કરો',
      allServices: 'બધી ડિઝાઇન સેવાઓ',
      residential: 'રેસિડેન્શિયલ ઇન્ટિરિયર',
      kitchen: 'મોડ્યુલર કિચન',
      bedroomLiving: 'બેડરૂમ અને લિવિંગ રૂમ',
      commercial: 'ઓફિસ અને કોમર્શિયલ',
    },
    hero: {
      locationLine: 'મોટેરા, અમદાવાદ · 5.0 ★ ગૂગલ રેટિંગ',
      headline: 'આધુનિક જીવનશૈલી માટે શાંત અને ભવ્ય આર્કિટેક્ચરલ ડિઝાઇન',
      subheadline:
        'KK Design Studio મોટેરા, અમદાવાદમાં રેસિડેન્શિયલ અને કોમર્શિયલ ઇન્ટિરિયર્સને સુંદર સ્પેસ પ્લાનિંગ, ઉચ્ચ ગુણવત્તાના મટીરીયલ્સ અને કુશળ કારીગરીથી આકાર આપે છે.',
      primaryCta: 'સ્ટુડિયો કન્સલ્ટેશન બુક કરો',
      secondaryCta: 'ટ્રાન્સફોર્મેશન જુઓ',
      scrollLabel: 'વધુ જોવા માટે સ્ક્રોલ કરો',
    },
    about: {
      kicker: 'KK Design Studio વિશે',
      title: 'સંતુલિત પ્રમાણ, કુદરતી પ્રકાશ અને શાંત લક્ઝરી',
      lead: 'મોટેરા, અમદાવાદમાં સ્થિત KK Design Studio દરેક ઇન્ટિરિયર પ્રોજેક્ટને કુદરતી પ્રકાશ, સુગમતા અને સુંદર ફિનિશિંગના સંયોજન તરીકે જુએ છે.',
      body: 'અમે માત્ર ટ્રેન્ડને અનુસરવાને બદલે તમારી રોજિંદી જીવનશૈલી અને જરૂરિયાતોને સમજીએ છીએ. નવા એપાર્ટમેન્ટ, મોડ્યુલર કિચન, બેડરૂમ કે ઓફિસ — દરેક જગ્યા સ્પષ્ટ ડ્રોઇંગ્સ અને પારદર્શક મટીરીયલ પસંદગી સાથે ડિઝાઇન કરવામાં આવે છે.',
      pillars: [
        { label: 'સ્ટુડિયો સ્થાન', value: 'મોટેરા, અમદાવાદ' },
        { label: 'ગૂગલ રેટિંગ', value: '5.0 સ્ટાર્સ (1 રિવ્યુ)' },
        { label: 'ડિઝાઇન ક્ષેત્ર', value: 'રેસિડેન્શિયલ અને કોમર્શિયલ' },
        { label: 'સ્ટુડિયો સમય', value: 'સોમ–શનિ · મુલાકાત કે કૉલ દ્વારા' },
      ],
    },
    servicesOverview: {
      kicker: 'ડિઝાઇન ક્ષમતાઓ',
      title: 'કસ્ટમાઇઝ્ડ ઇન્ટિરિયર ડિઝાઇન સેવાઓ',
      subtitle: 'પ્રારંભિક લેઆઉટ પ્લાનિંગથી લઈને મટીરીયલ સિલેક્શન અને ફાઇનલ સ્ટાઇલિંગ સુધી દરેક તબક્કે સ્પષ્ટતા.',
      editableNote: 'તમારી સાઇટની જરૂરિયાતો અને બજેટ મુજબ સેવાઓ સરળતાથી કસ્ટમાઇઝ કરી શકાય છે.',
      exploreCta: 'વિગતો જુઓ',
    },
    dedicatedSections: {
      residentialTag: '01 · રેસિડેન્શિયલ ઇન્ટિરિયર ડિઝાઇન',
      kitchenTag: '02 · મોડ્યુલર કિચન ડિઝાઇન',
      bedroomTag: '03 · બેડરૂમ અને લિવિંગ રૂમ ઇન્ટિરિયર્સ',
      commercialTag: '04 · ઓફિસ અને કોમર્શિયલ ઇન્ટિરિયર્સ',
      inquireService: 'આ સ્પેસ વિશે પૂછપરછ કરો',
      keyFocus: 'મુખ્ય ડિઝાઇન ફોકસ',
    },
    portfolio: {
      kicker: 'ક્યુરેટેડ કોન્સેપ્ટ ગેલેરી',
      title: 'પસંદગીના ઇન્ટિરિયર કોન્સેપ્ટ્સ',
      subtitle:
        'લિવિંગ રૂમ, મોડ્યુલર કિચન, માસ્ટર બેડરૂમ અને એક્ઝિક્યુટિવ ઓફિસ માટે અમારા ડિઝાઇન કોન્સેપ્ટ્સ જુઓ.',
      filters: {
        all: 'બધી જગ્યાઓ',
        residential: 'રેસિડેન્શિયલ',
        kitchen: 'મોડ્યુલર કિચન',
        bedroomLiving: 'બેડરૂમ અને લિવિંગ',
        commercial: 'કોમર્શિયલ',
      },
      viewDetails: 'કોન્સેપ્ટ જુઓ',
      closeLightbox: 'બંધ કરો',
      inquireStyle: 'આ સ્ટાઇલ વિશે પૂછપરછ કરો',
      previous: 'પાછળ',
      next: 'આગળ',
    },
    beforeAfter: {
      kicker: 'ઇન્ટરેક્ટિવ ટ્રાન્સફોર્મેશન શોકેસ',
      title: 'બેઝિક સ્ટ્રક્ચરથી રિફાઇન્ડ લિવિંગ સુધી',
      subtitle:
        'પ્રારંભિક સ્ટ્રક્ચર અને તૈયાર ઇન્ટિરિયર વિઝન વચ્ચેનો તફાવત જોવા માટે સ્લાઇડરને ડાબે કે જમણે ખસેડો.',
      beforeLabel: 'પહેલાં (Before)',
      afterLabel: 'પછી (After)',
      dragHint: 'સ્લાઇડર ખસેડો અથવા એરો કીનો ઉપયોગ કરો',
      sliderView: 'ઇન્ટરેક્ટિવ સ્લાઇડર',
      splitView: 'બાજુ-બાજુ વ્યૂ',
      draftBadge: 'આર્કિટેક્ચરલ શેલ અને એલિવેશન ગ્રીડ',
      draftCaption: 'ફિનિશિંગ પહેલાનું સ્ટ્રક્ચરલ અને MEP પ્લાનિંગ રેફરન્સ',
      highlightsTitle: 'ટ્રાન્સફોર્મેશનના મુખ્ય અંશો',
      inquireTransform: 'આવું રિનોવેશન પ્લાન કરો',
    },
    whyChoose: {
      kicker: 'KK અભિગમ',
      title: 'ઘરમાલિકો અને બિઝનેસ અમને કેમ પસંદ કરે છે',
      items: [
        {
          number: '01',
          title: 'કામ શરૂ કરતાં પહેલાં સ્પષ્ટતા',
          description:
            'વિગતવાર સ્પેસ લેઆઉટ, એલિવેશન રેફરન્સ અને ફિનિશ બોર્ડ્સ દ્વારા કામ શરૂ થતાં પહેલાં દરેક ખૂણાની કલ્પના કરી શકાય છે.',
        },
        {
          number: '02',
          title: 'ઉત્તમ મટીરીયલ પસંદગી',
          description:
            'અમદાવાદના વાતાવરણને અનુરૂપ ટકાઉ નેચરલ સ્ટોન, વોર્મ વિનિયર, મેટ લેમિનેટ્સ અને બ્રશ્ડ મેટલ ફિનિશની પસંદગી.',
        },
        {
          number: '03',
          title: 'સ્પેસ-સ્માર્ટ અર્ગોનોમિક્સ',
          description:
            'દરેક વોર્ડરોબ, મોડ્યુલર કિચન કેબિનેટ અને સીટિંગ રોજિંદા ઉપયોગ અને સ્ટોરેજની સરળતા માટે માપસર બનાવાય છે.',
        },
        {
          number: '04',
          title: 'મોટેરામાં સરળ ઉપલબ્ધતા',
          description:
            'મોટેરામાં Decathlon ની પાછળ આવેલો અમારો સ્ટુડિયો મટીરીયલ રિવ્યુ અને સાઇટ કોઓર્ડિનેશન માટે અત્યંત સુવિધાજનક છે.',
        },
      ],
    },
    process: {
      kicker: 'અમારી કાર્યપદ્ધતિ',
      title: 'પાંચ તબક્કાની સુવ્યવસ્થિત ડિઝાઇન પ્રક્રિયા',
      subtitle: 'તમારો પ્રોજેક્ટ શાંત, પારદર્શક અને સમયસર પૂરો થાય તે માટે સ્પષ્ટ તબક્કાઓ.',
      steps: [
        {
          number: '01',
          title: 'ડિસ્કવરી અને સાઇટ માપણી',
          description: 'સ્ટુડિયો મુલાકાત કે સાઇટ વિઝિટ દરમિયાન તમારી જરૂરિયાતો અને સમયમર્યાદાની સમજ.',
        },
        {
          number: '02',
          title: 'કોન્સેપ્ટ અને સ્પેસ પ્લાનિંગ',
          description: 'કાર્યક્ષમ ફર્નિચર લેઆઉટ અને સુસંગત 3D વિઝ્યુઅલ કોન્સેપ્ટ તૈયાર કરવો.',
        },
        {
          number: '03',
          title: 'મટીરીયલ, લાઇટિંગ અને ડ્રોઇંગ્સ',
          description: 'સ્ટોન, લેમિનેટ્સ, ફેબ્રિક્સ, હાર્ડવેર અને ઇલેક્ટ્રિકલ/સીલિંગ વર્કિંગ ડ્રોઇંગ્સની પસંદગી.',
        },
        {
          number: '04',
          title: 'કારીગરી અને સાઇટ કોઓર્ડિનેશન',
          description: 'કાર્પેન્ટ્રી, મોડ્યુલર ફિટિંગ, સરફેસ ફિનિશ અને લાઇટિંગ ઇન્સ્ટોલેશનનું સંકલન.',
        },
        {
          number: '05',
          title: 'સ્ટાઇલિંગ અને ફાઇનલ હેન્ડઓવર',
          description: 'ફિનિશિંગની ચકાસણી અને સોફ્ટ ફર્નિશિંગ સાથે રહેવા માટે તૈયાર જગ્યાની સોંપણી.',
        },
      ],
    },
    reviews: {
      kicker: 'ગ્રાહક વિશ્વાસ',
      title: 'ગૂગલ પર 5.0 સ્ટાર્સ રેટિંગ',
      ratingLabel: '5.0 માંથી 5.0',
      reviewCountLabel: '1 ગૂગલ રિવ્યુના આધારે',
      verifiedNote:
        'અમે માત્ર સત્ય અને ચકાસાયેલા રેટિંગ્સ જ દર્શાવીએ છીએ. ક્લાયન્ટ રિવ્યુ અને પૂર્ણ થયેલા પ્રોજેક્ટના ફોટા વાસ્તવિક પ્રોજેક્ટ્સ પૂર્ણ થતાં ઉમેરવામાં આવે છે.',
      shareFeedbackCta: 'તમારું કન્સલ્ટેશન બુક કરો',
      disclaimer: 'ચકાસાયેલ સ્ટુડિયો રેટિંગ · મોટેરા, અમદાવાદ',
    },
    faq: {
      kicker: 'સામાન્ય પ્રશ્નો',
      title: 'શરૂઆત કરતાં પહેલાંના મહત્વપૂર્ણ જવાબો',
      items: [
        {
          question: 'KK Design Studio સાથે પ્રારંભિક કન્સલ્ટેશન કેવી રીતે બુક કરવું?',
          answer:
            'તમે નીચેનું ઇન્ક્વાયરી ફોર્મ ભરી શકો છો, +91 95588 07736 પર સીધો કૉલ કરી શકો છો અથવા મોટેરા સ્ટુડિયો કે સાઇટ વિઝિટ માટે WhatsApp પર મેસેજ કરી શકો છો.',
        },
        {
          question: 'તમે અમદાવાદના કયા વિસ્તારોમાં સેવા આપો છો?',
          answer:
            'અમારો સ્ટુડિયો મોટેરા, અમદાવાદમાં (Decathlon ની પાછળ, મણિલાલ પાર્ટી પ્લોટ સામે) આવેલો છે, અને અમે સમગ્ર અમદાવાદ તથા ગાંધીનગરમાં રેસિડેન્શિયલ અને કોમર્શિયલ પ્રોજેક્ટ્સની પૂછપરછ સ્વીકારીએ છીએ.',
        },
        {
          question: 'શું તમે માત્ર મોડ્યુલર કિચન અથવા એક રૂમની ડિઝાઇન પણ કરો છો?',
          answer:
            'હા, તમે મોડ્યુલર કિચન, માસ્ટર બેડરૂમ કે લિવિંગ રૂમ જેવી ચોક્કસ જગ્યા માટે અથવા સંપૂર્ણ ઘર કે ઓફિસ ઇન્ટિરિયર માટે અમારી સેવા લઈ શકો છો.',
        },
        {
          question: 'સ્ટુડિયોની મુલાકાતનો સમય શું છે?',
          answer:
            'સોમવારથી શુક્રવાર સવારે 9:00 થી સાંજે 7:00 વાગ્યા સુધી, અને શનિવારે સવારે 9:00 થી બપોરે 3:00 વાગ્યા સુધી ખુલ્લું રહે છે. રવિવારે બંધ રહે છે.',
        },
        {
          question: 'શું કામ શરૂ થતાં પહેલાં મટીરીયલ અને લેઆઉટ જોઈ શકાય છે?',
          answer:
            'હા, અમારી ડિઝાઇન પ્રક્રિયામાં સ્પેસ પ્લાનિંગ, 3D કોન્સેપ્ટ્સ અને મટીરીયલ સિલેક્શનનો સમાવેશ થાય છે જેથી તમે દરેક નિર્ણય આત્મવિશ્વાસથી લઈ શકો.',
        },
      ],
    },
    contact: {
      kicker: 'તમારો પ્રોજેક્ટ શરૂ કરો',
      title: 'ડિઝાઇન કન્સલ્ટેશન માટે પૂછપરછ કરો',
      subtitle: 'તમારા ઘર, કિચન અથવા ઓફિસ વિશે થોડી વિગતો શેર કરો. અમે સ્ટુડિયો સમય દરમિયાન ઝડપથી સંપર્ક કરીશું.',
      form: {
        nameLabel: 'પૂરું નામ',
        namePlaceholder: 'તમારું નામ લખો',
        phoneLabel: 'ફોન / WhatsApp નંબર',
        phonePlaceholder: '+91 98XXX XXXXX',
        emailLabel: 'ઈમેલ સરનામું (વૈકલ્પિક)',
        emailPlaceholder: 'you@example.com',
        spaceTypeLabel: 'પ્રોજેક્ટનો પ્રકાર',
        spaceOptions: [
          'સંપૂર્ણ ઘરનું ઇન્ટિરિયર',
          'મોડ્યુલર કિચન ડિઝાઇન',
          'બેડરૂમ અને લિવિંગ રૂમ',
          'ઓફિસ / કોમર્શિયલ સ્પેસ',
          'રિનોવેશન અને રિમોડેલિંગ',
        ],
        areaLabel: 'અંદાજિત વિસ્તાર / લોકેશન',
        areaPlaceholder: 'દા.ત., 1,450 sq.ft · મોટેરા, અમદાવાદ',
        messageLabel: 'પ્રોજેક્ટ વિગતો અને નોંધ',
        messagePlaceholder: 'તમારી પસંદગી, રૂમ કે સમયમર્યાદા વિશે જણાવો...',
        submitBtn: 'પૂછપરછ મોકલો',
        whatsappBtn: 'WhatsApp દ્વારા મોકલો',
        successTitle: 'પૂછપરછ પ્રાપ્ત થઈ',
        successBody:
          'KK Design Studio નો સંપર્ક કરવા બદલ આભાર. અમારી ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે અથવા નીચે ક્લિક કરીને સીધી WhatsApp ચેટ શરૂ કરો.',
        sendAnother: 'બીજી પૂછપરછ મોકલો',
        errors: {
          nameRequired: 'કૃપા કરીને તમારું નામ લખો.',
          phoneInvalid: 'કૃપા કરીને માન્ય 10-અંકનો ફોન નંબર દાખલ કરો.',
          emailInvalid: 'કૃપા કરીને માન્ય ઈમેલ સરનામું લખો.',
          messageRequired: 'કૃપા કરીને તમારા પ્રોજેક્ટ વિશે ટૂંકી વિગત લખો.',
        },
      },
    },
    location: {
      kicker: 'સ્ટુડિયોની મુલાકાત લો',
      title: 'મોટેરા, અમદાવાદ સ્ટુડિયો અને સમય',
      addressTitle: 'સ્ટુડિયોનું સરનામું',
      hoursTitle: 'કાર્યકાળ (Business Hours)',
      openNow: 'અત્યારે ખુલ્લું છે',
      closedNow: 'અત્યારે બંધ છે',
      callNow: 'કૉલ કરો',
      whatsappChat: 'WhatsApp ચેટ',
      openMaps: 'દિશા નિર્દેશ મેળવો',
      days: ['સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર', 'રવિવાર'],
      monFriHours: '9:00 AM – 7:00 PM',
      satHours: '9:00 AM – 3:00 PM',
      closedLabel: 'બંધ',
      mapFallbackNote: 'ત્રિલોક ગ્લોરી, 8, મણિલાલ પાર્ટી પ્લોટ સામે, Decathlon ની પાછળ, મોટેરા, અમદાવાદ',
    },
    footer: {
      tagline: 'મોટેરા, અમદાવાદમાં શાંત પ્રમાણ, કુદરતી ફિનિશ અને સૂક્ષ્મ ડિઝાઇન સાથેનું લક્ઝરી ઇન્ટિરિયર સ્ટુડિયો.',
      quickLinksTitle: 'નેવિગેશન',
      servicesTitle: 'ડિઝાઇન સેવાઓ',
      studioTitle: 'સ્ટુડિયો સંપર્ક',
      rights: 'સર્વ હકો સુરક્ષિત.',
    },
    floating: {
      whatsappTooltip: 'WhatsApp પર ચેટ કરો',
      whatsappPrefill: 'નમસ્તે KK Design Studio, હું અમદાવાદમાં ઇન્ટિરિયર ડિઝાઇન પ્રોજેક્ટ વિશે વાત કરવા માંગુ છું.',
      backToTop: 'ઉપર જાઓ',
    },
  },
  hi: {
    nav: {
      about: 'हमारे बारे में',
      services: 'सेवाएँ',
      portfolio: 'पोर्टफोलियो',
      transformations: 'बिफोर & आफ्टर',
      process: 'प्रक्रिया',
      contact: 'संपर्क',
      bookConsultation: 'कंसल्टेशन बुक करें',
      allServices: 'सभी डिज़ाइन सेवाएँ',
      residential: 'रेजिडेंशियल इंटीरियर',
      kitchen: 'मॉड्यूलर किचन',
      bedroomLiving: 'बेडरूम व लिविंग रूम',
      commercial: 'ऑफिस व कमर्शियल',
    },
    hero: {
      locationLine: 'मोटेरा, अहमदाबाद · 5.0 ★ गूगल रेटिंग',
      headline: 'आधुनिक जीवनशैली के लिए शांत और भव्य आर्किटेक्चरल डिज़ाइन',
      subheadline:
        'KK Design Studio मोटेरा, अहमदाबाद में रेजिडेंशियल और कमर्शियल इंटीरियर्स को संतुलित स्पेस प्लानिंग, प्राकृतिक मटीरियल्स और बारीक कारीगरी से आकार देता है।',
      primaryCta: 'स्टूडियो कंसल्टेशन बुक करें',
      secondaryCta: 'ट्रांसफॉर्मेशन देखें',
      scrollLabel: 'अधिक देखने के लिए स्क्रॉल करें',
    },
    about: {
      kicker: 'KK Design Studio के बारे में',
      title: 'संतुलित अनुपात, प्राकृतिक रोशनी और सौम्य लग्ज़री',
      lead: 'मोटेरा, अहमदाबाद स्थित KK Design Studio हर इंटीरियर प्रोजेक्ट को प्राकृतिक रोशनी, कार्यात्मक प्रवाह और परिष्कृत फिनिशिंग के संगम के रूप में देखता है।',
      body: 'अस्थायी ट्रेंड्स के बजाय हम यह समझते हैं कि आप कैसे रहते, पकाते, आराम करते और काम करते हैं। खाली शेल अपार्टमेंट और मॉड्यूलर किचन से लेकर शांत बेडरूम और आधुनिक ऑफिस तक, हर विवरण स्पष्ट ड्रॉइंग्स और पारदर्शी मटीरियल चयन के साथ तैयार किया जाता है।',
      pillars: [
        { label: 'स्टूडियो स्थान', value: 'मोटेरा, अहमदाबाद' },
        { label: 'गूगल रेटिंग', value: '5.0 स्टार्स (1 रिव्यू)' },
        { label: 'डिज़ाइन क्षेत्र', value: 'रेजिडेंशियल व कमर्शियल' },
        { label: 'स्टूडियो समय', value: 'सोम–शनि · विज़िट या कॉल द्वारा' },
      ],
    },
    servicesOverview: {
      kicker: 'डिज़ाइन क्षमताएँ',
      title: 'कस्टमाइज़्ड इंटीरियर डिज़ाइन सेवाएँ',
      subtitle: 'प्रारंभिक लेआउट प्लानिंग से लेकर मटीरियल चयन और अंतिम स्टाइलिंग तक हर चरण में स्पष्टता।',
      editableNote: 'आपकी साइट की आवश्यकताओं और बजट के अनुसार सेवाओं को आसानी से कस्टमाइज़ किया जा सकता है।',
      exploreCta: 'विवरण देखें',
    },
    dedicatedSections: {
      residentialTag: '01 · रेजिडेंशियल इंटीरियर डिज़ाइन',
      kitchenTag: '02 · मॉड्यूलर किचन डिज़ाइन',
      bedroomTag: '03 · बेडरूम और लिविंग रूम इंटीरियर',
      commercialTag: '04 · ऑफिस और कमर्शियल इंटीरियर',
      inquireService: 'इस स्पेस के बारे में पूछें',
      keyFocus: 'मुख्य डिज़ाइन फोकस',
    },
    portfolio: {
      kicker: 'क्यूरेटेड कॉन्सेप्ट गैलरी',
      title: 'चयनित इंटीरियर कॉन्सेप्ट्स',
      subtitle:
        'लिविंग रूम, मॉड्यूलर किचन, मास्टर बेडरूम और एग्जीक्यूटिव ऑफिस के लिए हमारे डिज़ाइन कॉन्सेप्ट्स देखें।',
      filters: {
        all: 'सभी स्पेस',
        residential: 'रेजिडेंशियल',
        kitchen: 'मॉड्यूलर किचन',
        bedroomLiving: 'बेडरूम व लिविंग',
        commercial: 'कमर्शियल',
      },
      viewDetails: 'कॉन्सेप्ट देखें',
      closeLightbox: 'बंद करें',
      inquireStyle: 'इस स्टाइल के बारे में पूछें',
      previous: 'पिछला',
      next: 'अगला',
    },
    beforeAfter: {
      kicker: 'इंटरैक्टिव ट्रांसफॉर्मेशन शोकेस',
      title: 'रॉ स्ट्रक्चर से रिफाइंड लिविंग तक',
      subtitle:
        'शुरुआती स्ट्रक्चर और तैयार इंटीरियर विज़न के बीच का अंतर देखने के लिए स्लाइडर को बाएँ या दाएँ खींचें।',
      beforeLabel: 'पहले (Before)',
      afterLabel: 'बाद में (After)',
      dragHint: 'स्लाइडर खींचें या एरो की का उपयोग करें',
      sliderView: 'इंटरैक्टिव स्लाइडर',
      splitView: 'साइड-बाई-साइड',
      draftBadge: 'आर्किटेक्चरल शेल व एलिवेशन ग्रिड',
      draftCaption: 'फिनिशिंग से पहले का स्ट्रक्चरल और MEP प्लानिंग संदर्भ',
      highlightsTitle: 'रूपांतरण के मुख्य बिंदु',
      inquireTransform: 'ऐसा रिनोवेशन प्लान करें',
    },
    whyChoose: {
      kicker: 'KK दृष्टिकोण',
      title: 'गृहस्वामी और व्यवसाय हमें क्यों चुनते हैं',
      items: [
        {
          number: '01',
          title: 'कार्य से पहले पूर्ण स्पष्टता',
          description:
            'विस्तृत स्पेस लेआउट, एलिवेशन संदर्भ और फिनिश बोर्ड्स के माध्यम से आप काम शुरू होने से पहले हर कोने की कल्पना कर सकते हैं।',
        },
        {
          number: '02',
          title: 'सटीक मटीरियल चयन',
          description:
            'अहमदाबाद के मौसम के अनुकूल प्राकृतिक स्टोन, वॉर्म वुड विनीयर, मैट लैमिनेट्स और ब्रश्ड मेटल फिनिश का संतुलित चयन।',
        },
        {
          number: '03',
          title: 'स्पेस-स्मार्ट एर्गोनॉमिक्स',
          description:
            'हर वार्डरोब, मॉड्यूलर किचन कैबिनेट और सीटिंग को दैनिक उपयोग और स्मार्ट स्टोरेज के लिए सटीक माप के साथ डिज़ाइन किया जाता है।',
        },
        {
          number: '04',
          title: 'मोटेरा में सुलभ स्टूडियो',
          description:
            'मोटेरा में Decathlon के पीछे स्थित हमारा स्टूडियो मटीरियल समीक्षा और साइट समन्वय के लिए बेहद सुविधाजनक है।',
        },
      ],
    },
    process: {
      kicker: 'हमारी कार्यप्रणाली',
      title: 'पाँच चरणों की सुव्यवस्थित डिज़ाइन प्रक्रिया',
      subtitle: 'आपका प्रोजेक्ट शांत, पारदर्शी और समयबद्ध रहे, इसके लिए स्पष्ट चरण।',
      steps: [
        {
          number: '01',
          title: 'डिस्कवरी व साइट मापन',
          description: 'स्टूडियो मुलाकात या साइट विज़िट के दौरान आपकी आवश्यकताओं और समय-सीमा को समझना।',
        },
        {
          number: '02',
          title: 'कॉन्सेप्ट व स्पेस प्लानिंग',
          description: 'कार्यात्मक फर्नीचर लेआउट और सुसंगत 3D विज़ुअल कॉन्सेप्ट तैयार करना।',
        },
        {
          number: '03',
          title: 'मटीरियल, लाइटिंग व ड्रॉइंग्स',
          description: 'स्टोन, लैमिनेट्स, फैब्रिक्स, हार्डवेयर और इलेक्ट्रिकल/सीलिंग वर्किंग ड्रॉइंग्स का चयन।',
        },
        {
          number: '04',
          title: 'कारीगरी व साइट समन्वय',
          description: 'कार्पेंट्री, मॉड्यूलर इंस्टॉलेशन, सरफेस फिनिश और लाइटिंग का सटीक समन्वय।',
        },
        {
          number: '05',
          title: 'स्टाइलिंग व फाइनल हैंडओवर',
          description: 'फिनिशिंग की जाँच और सॉफ्ट फर्निशिंग के साथ रहने के लिए तैयार स्पेस की सुपुर्दगी।',
        },
      ],
    },
    reviews: {
      kicker: 'ग्राहक विश्वास',
      title: 'गूगल पर 5.0 स्टार्स रेटिंग',
      ratingLabel: '5.0 में से 5.0',
      reviewCountLabel: '1 गूगल रिव्यू के आधार पर',
      verifiedNote:
        'हम केवल सत्यापित रेटिंग और वास्तविक ग्राहक प्रतिक्रिया ही प्रदर्शित करते हैं। प्रोजेक्ट पूर्ण होने पर वास्तविक समीक्षाएँ और तस्वीरें जोड़ी जाती हैं।',
      shareFeedbackCta: 'अपना कंसल्टेशन बुक करें',
      disclaimer: 'सत्यापित स्टूडियो रेटिंग · मोटेरा, अहमदाबाद',
    },
    faq: {
      kicker: 'अक्सर पूछे जाने वाले प्रश्न',
      title: 'शुरुआत करने से पहले महत्वपूर्ण जानकारी',
      items: [
        {
          question: 'KK Design Studio के साथ शुरुआती कंसल्टेशन कैसे बुक करें?',
          answer:
            'आप नीचे दिया गया फॉर्म भर सकते हैं, +91 95588 07736 पर सीधे कॉल कर सकते हैं या मोटेरा स्टूडियो या साइट विज़िट के लिए WhatsApp पर संदेश भेज सकते हैं।',
        },
        {
          question: 'आप अहमदाबाद के किन क्षेत्रों में सेवाएँ देते हैं?',
          answer:
            'हमारा स्टूडियो मोटेरा, अहमदाबाद (Decathlon के पीछे, मणिलाल पार्टी प्लॉट के सामने) में स्थित है, और हम पूरे अहमदाबाद व गांधीनगर में रेजिडेंशियल और कमर्शियल प्रोजेक्ट्स स्वीकार करते हैं।',
        },
        {
          question: 'क्या आप केवल मॉड्यूलर किचन या किसी एक कमरे का भी डिज़ाइन करते हैं?',
          answer:
            'हाँ, आप मॉड्यूलर किचन, मास्टर बेडरूम या लिविंग रूम जैसे विशिष्ट हिस्से के लिए या संपूर्ण घर व ऑफिस इंटीरियर के लिए संपर्क कर सकते हैं।',
        },
        {
          question: 'स्टूडियो के खुलने का समय क्या है?',
          answer:
            'सोमवार से शुक्रवार सुबह 9:00 से शाम 7:00 बजे तक, और शनिवार सुबह 9:00 से दोपहर 3:00 बजे तक। रविवार को बंद रहता है।',
        },
        {
          question: 'क्या काम शुरू होने से पहले मटीरियल और लेआउट देख सकते हैं?',
          answer:
            'हाँ, हमारी डिज़ाइन प्रक्रिया में स्पेस प्लानिंग, 3D कॉन्सेप्ट और मटीरियल चयन शामिल है ताकि आप हर निर्णय पूरे विश्वास के साथ ले सकें।',
        },
      ],
    },
    contact: {
      kicker: 'अपना प्रोजेक्ट शुरू करें',
      title: 'डिज़ाइन कंसल्टेशन का अनुरोध करें',
      subtitle: 'अपने घर, किचन या ऑफिस के बारे में कुछ विवरण साझा करें। हम स्टूडियो समय के भीतर शीघ्र संपर्क करेंगे।',
      form: {
        nameLabel: 'पूरा नाम',
        namePlaceholder: 'अपना नाम लिखें',
        phoneLabel: 'फोन / WhatsApp नंबर',
        phonePlaceholder: '+91 98XXX XXXXX',
        emailLabel: 'ईमेल पता (वैकल्पिक)',
        emailPlaceholder: 'you@example.com',
        spaceTypeLabel: 'प्रोजेक्ट का प्रकार',
        spaceOptions: [
          'संपूर्ण घर का इंटीरियर',
          'मॉड्यूलर किचन डिज़ाइन',
          'बेडरूम और लिविंग रूम',
          'ऑफिस / कमर्शियल स्पेस',
          'रिनोवेशन और रीमॉडलिंग',
        ],
        areaLabel: 'अनुमानित क्षेत्रफल / स्थान',
        areaPlaceholder: 'उदा., 1,450 sq.ft · मोटेरा, अहमदाबाद',
        messageLabel: 'प्रोजेक्ट विवरण और नोट्स',
        messagePlaceholder: 'अपनी पसंद, कमरों या समय-सीमा के बारे में बताएँ...',
        submitBtn: 'अनुरोध भेजें',
        whatsappBtn: 'WhatsApp पर भेजें',
        successTitle: 'अनुरोध प्राप्त हुआ',
        successBody:
          'KK Design Studio से संपर्क करने के लिए धन्यवाद। हमारी टीम शीघ्र आपसे संपर्क करेगी, या नीचे क्लिक करके सीधी WhatsApp चैट शुरू करें।',
        sendAnother: 'नया अनुरोध भेजें',
        errors: {
          nameRequired: 'कृपया अपना नाम लिखें।',
          phoneInvalid: 'कृपया मान्य 10-अंकीय फोन नंबर दर्ज करें।',
          emailInvalid: 'कृपया मान्य ईमेल पता दर्ज करें।',
          messageRequired: 'कृपया अपने प्रोजेक्ट के बारे में संक्षिप्त जानकारी लिखें।',
        },
      },
    },
    location: {
      kicker: 'स्टूडियो विज़िट करें',
      title: 'मोटेरा, अहमदाबाद स्टूडियो और समय',
      addressTitle: 'स्टूडियो का पता',
      hoursTitle: 'कार्य समय (Business Hours)',
      openNow: 'अभी खुला है',
      closedNow: 'अभी बंद है',
      callNow: 'कॉल करें',
      whatsappChat: 'WhatsApp चैट',
      openMaps: 'दिशा-निर्देश देखें',
      days: ['सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार', 'रविवार'],
      monFriHours: '9:00 AM – 7:00 PM',
      satHours: '9:00 AM – 3:00 PM',
      closedLabel: 'बंद',
      mapFallbackNote: 'त्रिलोक ग्लोरी, 8, मणिलाल पार्टी प्लॉट के सामने, Decathlon के पीछे, मोटेरा, अहमदाबाद',
    },
    footer: {
      tagline: 'मोटेरा, अहमदाबाद में संतुलित अनुपात, प्राकृतिक फिनिश और परिष्कृत कारीगरी के साथ लग्ज़री इंटीरियर डिज़ाइन।',
      quickLinksTitle: 'नेविगेशन',
      servicesTitle: 'डिज़ाइन सेवाएँ',
      studioTitle: 'स्टूडियो संपर्क',
      rights: 'सर्वाधिकार सुरक्षित।',
    },
    floating: {
      whatsappTooltip: 'WhatsApp पर चैट करें',
      whatsappPrefill: 'नमस्ते KK Design Studio, मैं अहमदाबाद में इंटीरियर डिज़ाइन प्रोजेक्ट के बारे में बात करना चाहता/चाहती हूँ।',
      backToTop: 'ऊपर जाएँ',
    },
  },
};
