export interface ProjectItem {
  title: string;
  period: string;
  stage: string;
  description: string;
  tags: string[];
  links?: Array<{
    label: string;
    href: string;
  }>;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Spatial Reasoning in Vision-Language Models',
    period: '2025–Present',
    stage: 'PhD',
    description:
      'I study how vision-language models (VLMs) reason about spatial relationships, with applications in robotics, visual navigation, and embodied AI.',
    tags: ['Vision-Language Models', 'Spatial Reasoning', 'Embodied AI'],
  },
  {
    title: 'Visual Counting in Vision-Language Models',
    period: '2024–2025',
    stage: 'PhD',
    description:
      'I evaluated how reliably VLMs count objects in images and compared their performance with specialized counting models.',
    tags: ['Visual Enumeration', 'VLMs', 'Benchmarking'],
    links: [
      {
        label: 'ICPR 2026 Paper',
        href: 'https://doi.org/10.1007/978-3-032-31452-9_33',
      },
    ],
  },
  {
    title: 'Pedestrian Trajectory Prediction',
    period: '2021–2024',
    stage: 'Master’s',
    description:
      'I developed graph-based methods that model how pedestrian interactions evolve over time to predict future trajectories.',
    tags: ['Graph Neural Networks', 'Trajectory Prediction', 'Spatio-Temporal Modeling'],
    links: [
      {
        label: 'Neurocomputing 2024',
        href: 'https://doi.org/10.1016/j.neucom.2023.127117',
      },
      {
        label: 'Sensors 2025',
        href: 'https://doi.org/10.3390/s25154850',
      },
    ],
  },
];
