export const CATEGORIES = ['All', 'Systems', 'Graphics', 'Game Dev'] as const;
export type Category = typeof CATEGORIES[number];

export type Demo = 'rasterizer' | 'allocator' | 'sql' | 'engine' | 'container' | 'polarbear' | 'canvas';

export interface Project {
  title: string;
  categories: Exclude<Category, 'All'>[];
  cover: number;
  description: string;
  stack: string[];
  repo: string;
  demo: Demo;
  detail: string;
  evidence?: { text: string; link: string; label: string };
}
