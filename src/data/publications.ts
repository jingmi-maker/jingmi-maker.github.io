export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  venueShort: string;
  year: number;
  doi: string;
  arxiv?: string;
  code?: string;
  projectUrl?: string;
  bibtex: string;
}

export const SELF_AUTHOR = 'Jing Mi';

export const PUBLICATIONS: Publication[] = [
  {
    id: 'hou2026enumeration',
    title:
      'Assessing the Visual Enumeration Abilities of Specialized Counting Architectures and Vision-Language Models',
    authors: ['Kuinan Hou', 'Jing Mi', 'Marco Zorzi', 'Lamberto Ballan', 'Alberto Testolin'],
    venue: 'International Conference on Pattern Recognition (ICPR)',
    venueShort: 'ICPR 2026',
    year: 2026,
    doi: 'https://doi.org/10.1007/978-3-032-31452-9_33',
    bibtex: `@inproceedings{hou2026assessing,
  title     = {Assessing the Visual Enumeration Abilities of Specialized Counting Architectures and Vision-Language Models},
  author    = {Hou, Kuinan and Mi, Jing and Zorzi, Marco and Ballan, Lamberto and Testolin, Alberto},
  booktitle = {International Conference on Pattern Recognition (ICPR)},
  year      = {2026},
  doi       = {10.1007/978-3-032-31452-9_33}
}`,
  },
  {
    id: 'zhang2025mstt',
    title: 'MSTT: A Multi-Spatio-Temporal Graph Attention Model for Pedestrian Trajectory Prediction',
    authors: ['Qingrui Zhang', 'Xuxiu Zhang', 'Zilang Ye', 'Jing Mi'],
    venue: 'Sensors',
    venueShort: 'Sensors 2025',
    year: 2025,
    doi: 'https://doi.org/10.3390/s25154850',
    bibtex: `@article{zhang2025mstt,
  title   = {MSTT: A Multi-Spatio-Temporal Graph Attention Model for Pedestrian Trajectory Prediction},
  author  = {Zhang, Qingrui and Zhang, Xuxiu and Ye, Zilang and Mi, Jing},
  journal = {Sensors},
  year    = {2025},
  doi     = {10.3390/s25154850}
}`,
  },
  {
    id: 'mi2024dergcn',
    title: 'DERGCN: Dynamic-Evolving graph convolutional networks for human trajectory prediction',
    authors: ['Jing Mi', 'Xuxiu Zhang', 'Honghai Zeng', 'Lin Wang'],
    venue: 'Neurocomputing',
    venueShort: 'Neurocomputing 2024',
    year: 2024,
    doi: 'https://doi.org/10.1016/j.neucom.2023.127117',
    bibtex: `@article{mi2024dergcn,
  title   = {DERGCN: Dynamic-Evolving graph convolutional networks for human trajectory prediction},
  author  = {Mi, Jing and Zhang, Xuxiu and Zeng, Honghai and Wang, Lin},
  journal = {Neurocomputing},
  year    = {2024},
  doi     = {10.1016/j.neucom.2023.127117}
}`,
  },
  {
    id: 'mi2024pedestrian',
    title: 'Pedestrian trajectory prediction based on dynamic evolving graph',
    authors: ['Jing Mi', 'Xuxiu Zhang', 'Han Yan'],
    venue: 'Control and Decision',
    venueShort: 'Control and Decision 2024',
    year: 2024,
    doi: 'https://doi.org/10.13195/j.kzyjc.2022.1907',
    bibtex: `@article{mi2024pedestrian,
  title   = {Pedestrian trajectory prediction based on dynamic evolving graph},
  author  = {Mi, Jing and Zhang, Xuxiu and Yan, Han},
  journal = {Control and Decision},
  year    = {2024},
  doi     = {10.13195/j.kzyjc.2022.1907}
}`,
  },
];
