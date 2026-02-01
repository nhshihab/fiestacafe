
export type Category = 'Appetizers' | 'Soups & Salads' | 'Main Courses' | 'Desserts' | 'Beverages';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  requests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  imageUrl: string;
  published: boolean;
}

export interface OpeningHours {
  weekday: string;
  weekend: string;
}

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
}

export interface SiteDesign {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  fontFamily: string;
  borderRadius: string;
}

export interface HomepageContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutTitle: string;
  aboutText1: string;
  aboutText2: string;
  aboutImage: string;
  testimonialText: string;
  testimonialAuthor: string;
}

export interface SiteData {
  adminPassword: string;
  menu: MenuItem[];
  reservations: Reservation[];
  blog: BlogPost[];
  hours: OpeningHours;
  seo: Record<string, SEOConfig>;
  design: SiteDesign;
  homepage: HomepageContent;
  contactSubmissions: { id: string; name: string; email: string; message: string; date: string }[];
}
