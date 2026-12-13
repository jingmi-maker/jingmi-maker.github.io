export interface NewsItem {
  date: string;
  content: string;
  link?: {
    label: string;
    href: string;
  };
}

/**
 * Add new updates at the top of this array. Example:
 * {
 *   date: '2026',
 *   content: 'Our paper "..." was accepted to ICPR 2026.',
 *   link: { label: 'DOI', href: 'https://doi.org/...' },
 * }
 */
export const NEWS: NewsItem[] = [];
