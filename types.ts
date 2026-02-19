export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  imageUrl: string;
  excerpt?: string;
  url?: string;
}

export interface MegaMenuItem {
  id: string;
  label: string;
  href: string;
  content?: Article[]; // For the features menu which shows articles
}

export interface NavItem {
  label: string;
  href: string;
  type: 'simple' | 'mega' | 'dropdown';
  children?: NavItem[]; // For simple dropdowns
  megaContent?: MegaMenuItem[]; // For the complex Features mega menu
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  embedUrl: string;
}

export interface ReviewIssue {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  completionYear: string;
  status: string;
  imageUrl: string;
}

export interface TenderItem {
  id: string;
  title: string;
  client: string;
  category: string;
  closingDate: string;
  status: string;
}

export interface OpinionItem {
  id: string;
  author: string;
  role: string;
  authorImage: string;
  title: string;
  quote: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  imageUrl: string;
}