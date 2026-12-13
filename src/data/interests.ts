export type InterestGroup = 'core' | 'methods' | 'applications';

export interface InterestNode {
  id: string;
  label: string;
  group: InterestGroup;
  summary: string;
  href?: string;
  linkLabel?: string;
}

export interface InterestEdge {
  source: string;
  target: string;
}

/**
 * Edit nodes & links below to customize the interactive Research Interests graph
 * on the Home page.
 */
export const INTEREST_NODES: InterestNode[] = [
  // Core & Tasks
  {
    id: 'vlm',
    label: 'Vision-Language Models',
    group: 'core',
    summary: 'Multimodal foundation models bridging visual perception and language reasoning.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'spatial',
    label: 'Spatial Reasoning',
    group: 'core',
    summary:
      'Understanding 3D position, orientation, and cross-view spatial relations beyond a single viewpoint.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'enumeration',
    label: 'Visual Enumeration',
    group: 'core',
    summary:
      'Zero-shot and open-set object counting in natural and controlled visual scenes (ICPR 2026).',
    href: '/publications/',
    linkLabel: 'Publications',
  },
  {
    id: 'trajectory',
    label: 'Trajectory Prediction',
    group: 'core',
    summary:
      'Forecasting multi-agent pedestrian motion in complex social environments (Sensors 2025, Neurocomputing 2024).',
    href: '/publications/',
    linkLabel: 'Publications',
  },

  // Methods & Lens
  {
    id: 'frame',
    label: 'Frame of Reference',
    group: 'methods',
    summary:
      'Disentangling viewer-, object-, and part-centered spatial judgments across varying camera viewpoints.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'benchmarks',
    label: 'Diagnostic Benchmarks',
    group: 'methods',
    summary:
      'Controlled synthetic visual benchmarks designed to isolate failure modes in counting and spatial reasoning.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'probing',
    label: 'Representation Probing',
    group: 'methods',
    summary:
      'Evaluating whether spatial relations are decodable from hidden states and improving model interpretability.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'cognitive',
    label: 'Cognitive-Inspired AI',
    group: 'methods',
    summary:
      'Comparing VLMs against human baselines, cognitive spatial frames, and systematic counting strategies.',
    href: '/publications/',
    linkLabel: 'Publications',
  },
  {
    id: 'graphs',
    label: 'Dynamic Graph Learning',
    group: 'methods',
    summary:
      'Dynamic-evolving GCNs and multi-spatio-temporal graph attention networks for crowd interactions (DERGCN, MSTT).',
    href: '/publications/',
    linkLabel: 'Publications',
  },

  // Applications
  {
    id: 'embodied',
    label: 'Embodied AI & Robotics',
    group: 'applications',
    summary:
      'Grounding multimodal spatial reasoning for robotic perception, manipulation, and social interaction.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'navigation',
    label: 'Visual Navigation',
    group: 'applications',
    summary:
      'Viewpoint-aware spatial grounding and crowd-aware movement in physical environments.',
    href: '/projects/',
    linkLabel: 'Projects',
  },
  {
    id: 'driving',
    label: 'Autonomous Driving',
    group: 'applications',
    summary:
      'Anticipating pedestrian motion for safe human–vehicle interaction in dense urban traffic.',
    href: '/publications/',
    linkLabel: 'Publications',
  },
];

export const INTEREST_EDGES: InterestEdge[] = [
  // Core VLM & Spatial Reasoning chain
  { source: 'vlm', target: 'spatial' },
  { source: 'vlm', target: 'enumeration' },
  { source: 'vlm', target: 'cognitive' },
  { source: 'vlm', target: 'probing' },
  { source: 'spatial', target: 'frame' },
  { source: 'spatial', target: 'benchmarks' },
  { source: 'spatial', target: 'probing' },
  { source: 'spatial', target: 'embodied' },
  { source: 'spatial', target: 'navigation' },

  // Cognitive & Diagnostic lens
  { source: 'frame', target: 'benchmarks' },
  { source: 'frame', target: 'cognitive' },
  { source: 'enumeration', target: 'benchmarks' },
  { source: 'enumeration', target: 'cognitive' },

  // Prior trajectory modeling -> Physical world bridge
  { source: 'graphs', target: 'trajectory' },
  { source: 'trajectory', target: 'driving' },
  { source: 'trajectory', target: 'navigation' },
  { source: 'trajectory', target: 'embodied' },
  { source: 'embodied', target: 'navigation' },
];
