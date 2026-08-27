export type CategoryId = 
  | 'fundamentos'
  | 'estrategia'
  | 'modalidades'
  | 'lances-calculos'
  | 'venda-tributacao'
  | 'mindset-gestao';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortDesc: string;
  color: string;
  iconName: string;
}

export interface CalloutBox {
  type: 'visionario' | 'mercado-sand' | 'alerta-sunset' | 'regulacao-blue' | 'estudo-caso';
  title: string;
  content: string;
  highlightText?: string;
}

export interface SectionContent {
  subtitle?: string;
  paragraphs: string[];
  callout?: CalloutBox;
  bullets?: string[];
  formula?: {
    title: string;
    expression: string;
    description: string;
    example: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
    caption?: string;
  };
}

export interface Chapter {
  id: number;
  numberFormatted: string; // e.g. "CAPÍTULO 01"
  title: string;
  category: CategoryId;
  readTimeMinutes: number;
  teaser: string;
  quote?: {
    text: string;
    author: string;
  };
  sections: SectionContent[];
  keyTakeaways: string[];
  actionStep: string;
}

export interface AuthorProfile {
  name: string;
  role: string;
  subtitle: string;
  avatarUrl?: string;
  experienceYears: number;
  bio: string[];
  mission: string;
  quote: string;
  methodology: string;
  contactChannels: {
    whatsappUrl: string;
    instagramUrl: string;
    email: string;
    phone?: string;
    consultingNote: string;
  };
  pillars: {
    title: string;
    desc: string;
  }[];
}

export interface ReaderSettings {
  theme: 'synthwave-night' | 'sunset-glow' | 'sand-classic' | 'clean-light';
  fontSize: 'sm' | 'base' | 'lg' | 'xl';
  ambientSound: boolean;
  lineHeight: 'normal' | 'relaxed' | 'loose';
}

export interface ChecklistItem {
  id: string;
  chapterId: number;
  title: string;
  description: string;
  category: string;
  completed: boolean;
}
