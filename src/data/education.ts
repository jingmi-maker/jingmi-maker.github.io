export interface EducationItem {
  period: string;
  degree: string;
  institution?: string;
  details?: string;
  thesis?: {
    title: string;
    note?: string;
  };
}

export const EDUCATION: EducationItem[] = [
  {
    period: '2024–Present',
    degree: 'PhD in Brain, Mind and Computer Science (BMCS)',
    institution: 'University of Padova · Department of Mathematics “Tullio Levi-Civita”',
    details: 'VIMP Group · Advisor: Lamberto Ballan',
  },
  {
    period: '2021–2024',
    degree: 'M.Eng. in Control Science and Engineering',
    details: 'Advisor: Xuxiu Zhang',
    thesis: {
      title: 'Multi-Agent Trajectory Prediction with Heterogeneous-Dynamic Graph Neural Network',
      note: 'in Chinese',
    },
  },
  {
    period: '2017–2021',
    degree: 'B.Eng. in Automation',
    thesis: {
      title: 'Boston House Price Prediction Model Based on Simulated Annealing and BP Neural Network',
      note: 'in Chinese',
    },
  },
];
