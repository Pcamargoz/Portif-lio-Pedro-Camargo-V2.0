export interface GitHubRepoStats {
  stars: number;
  languages: string[];
  pushedAt: string | null;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'youtube' | 'live';
}

export interface ProjectMedia {
  type: 'youtube' | 'image' | 'placeholder';
  src?: string;
  alt?: string;
  caption: string;
}

export interface ProjectLoopMedia {
  webm: string;
  mp4: string;
  poster: string;
}

export interface Project {
  slug: string;
  title: string;
  status: string;
  categories: string[];
  summary: string;
  descriptionLead: string;
  descriptionBody: string;
  features?: string[];
  insight?: { kicker: string; text: string };
  tech: string[];
  media: ProjectMedia;
  links: ProjectLink[];
  githubRepo?: string;
  fallbackStats: GitHubRepoStats;
  /** Repositório privado: sem link de código; demo "em breve" até haver URL. */
  isPrivate?: boolean;
  /** Botão de demo desabilitado ("em breve") enquanto não existe URL de demo. */
  demoSoon?: boolean;
  /** Acento visual restrito ao bloco Frans. */
  accent?: 'frans' | 'rhaco' | 'casa';
  brandLogo?: string;
  loopMedia?: ProjectLoopMedia;
}

export type SystemStatus = 'Em produção' | 'Em desenvolvimento' | 'Finalizado';

export interface SystemShot {
  src?: string;
  alt: string;
  caption?: string;
}

export interface InternalSystem {
  slug: string;
  name: string;
  tagline: string;
  objective: string;
  status: SystemStatus;
  tech: string[];
  cover?: SystemShot;
  problem: string;
  solution: string;
  challenges: string[];
  improvements: string[];
  role: string;
  shots: SystemShot[];
}

export interface TimelineEntryData {
  period: { start: string; end?: string };
  title: string;
  org: string;
  description?: string;
}

export interface Certification {
  category: string;
  title: string;
  description: string;
  featured?: boolean;
  issuer?: string;
  badge: 'code' | 'cloud' | 'shield' | 'person';
}

export interface StackArea {
  index: string;
  title: string;
  description: string;
  tags: string[];
  wide?: boolean;
}

export interface StatData {
  value: number;
  unit: string;
  label: string;
}

export interface AtuacaoCard {
  num: string;
  title: string;
  paragraphs: string[];
  tags?: string[];
  kicker?: string;
  primary?: boolean;
  wide?: boolean;
}

export interface ContactItem {
  kind: 'github' | 'email' | 'phone' | 'site';
  label: string;
  value: string;
  handle?: string;
  href: string;
  arrow: string;
}

export interface FeaturedContact {
  kicker: string;
  value: string;
  handle: string;
  description: string;
  arrow: string;
  href: string;
}
