export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  year: number;
  url?: string;
  image?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}
