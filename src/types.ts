export type Language = 'en' | 'gu' | 'hi';

export type ProjectCategory =
  | 'all'
  | 'residential'
  | 'kitchen'
  | 'bedroom-living'
  | 'commercial';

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
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    en: string[];
    gu: string[];
    hi: string[];
  };
  image: string;
}
