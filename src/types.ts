export type Language = 'en' | 'gu' | 'hi';

export type ProjectCategory =
  | 'all'
  | 'cnc-cutting'
  | 'mdf-designs'
  | 'wood-carving'
  | 'decorative-panels'
  | 'interior-woodwork';

export type SacredSubCategory =
  | 'all'
  | 'deity-carvings'
  | 'temple-doors'
  | 'spiritual-art';

export interface LocalizedText {
  en: string;
  gu: string;
  hi: string;
}

export interface PortfolioItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  locationLabel: LocalizedText;
  dimensions: string;
  palette: LocalizedText;
  description: LocalizedText;
  image: string;
  aspectClass: string;
  layoutGroup?: 'featured-wide' | 'square-feature' | 'portrait-grid';
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  frameBg?: string;
}

export interface SacredArtItem {
  id: string;
  subCategory: Exclude<SacredSubCategory, 'all'>;
  title: LocalizedText;
  deityLabel: LocalizedText;
  material: LocalizedText;
  description: LocalizedText;
  image: string;
  objectPosition?: string;
  frameBg?: string;
}

export interface BeforeAfterItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  scopeNote: LocalizedText;
  beforeImage?: string;
  beforeMode: 'photo' | 'architectural-draft';
  afterImage: string;
  highlights: {
    en: string[];
    gu: string[];
    hi: string[];
  };
}

export interface ServiceOffering {
  id: string;
  number: string;
  anchorId: string;
  spotlight?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    en: string[];
    gu: string[];
    hi: string[];
  };
  image: string;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  frameBg?: string;
}

export interface InstagramGalleryItem {
  id: string;
  image: string;
  caption: LocalizedText;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  frameBg?: string;
}
