export type UpdateCategory = 'site' | 'content' | 'news' | 'correction' | 'blog';

export interface Update {
  slug: string;
  date: string;
  category: UpdateCategory;
  title: string;
  description: string;
  link?: string;
  tags?: string[];
  important?: boolean;
}