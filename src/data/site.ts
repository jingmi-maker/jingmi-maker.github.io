export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  name: 'Jing Mi',
  title: 'Jing Mi | PhD Student',
  role: 'PhD Student in Computer Science',
  affiliation: 'Department of Mathematics · University of Padova',
  description:
    'Personal academic homepage of Jing Mi, PhD student in Brain, Mind and Computer Science (BMCS) at the University of Padova, researching Vision-Language Models, Spatial Reasoning, and Computer Vision.',
  url: 'https://jingmi-maker.github.io',
  email: 'jingmi@phd.unipd.it',
  /**
   * Fill in any optional URL below whenever ready — non-empty links
   * are automatically rendered on the Home page.
   * For CV: place `cv.pdf` inside `public/` and set `cv: '/cv.pdf'`.
   */
  profiles: {
    github: 'https://github.com/jingmi-maker',
    scholar: 'https://scholar.google.com/citations?hl=en&user=-Cu1Y9wAAAAJ',
    orcid: 'https://orcid.org/0009-0009-6373-9586',
    linkedin: 'https://www.linkedin.com/in/jing-mi-661277395',
    x: '', // e.g. 'https://x.com/your-handle'
    cv: '', // e.g. '/cv.pdf'
  },
} as const;

export function getActiveSocialLinks(): SocialLink[] {
  const candidates: Array<{ label: string; href: string; external?: boolean }> = [
    { label: 'GitHub', href: SITE.profiles.github, external: true },
    { label: 'Google Scholar', href: SITE.profiles.scholar, external: true },
    { label: 'ORCID', href: SITE.profiles.orcid, external: true },
    { label: 'LinkedIn', href: SITE.profiles.linkedin, external: true },
    { label: 'X', href: SITE.profiles.x, external: true },
    { label: 'CV (PDF)', href: SITE.profiles.cv, external: false },
    { label: SITE.email, href: `mailto:${SITE.email}`, external: false },
  ];

  return candidates.filter((item) => item.href.trim().length > 0);
}
