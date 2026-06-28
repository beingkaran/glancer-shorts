export type Story = {
  id: string;
  title: string;
  excerpt: string;
  url: string;
  source: string;
  category: string;
  date: string;
  readMin: number;
  emoji: string;
  colors: [string, string, string];
  image?: string | null;
  live?: boolean;
};

export type BlogCard = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: number;
  emoji: string;
  colors: [string, string, string];
  url: string;
};