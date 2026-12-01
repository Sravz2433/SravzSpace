/**
 * Research directions ("In the Arena") and collaborations.
 * Phase/status labels are PROVISIONAL — confirm each one. No collaborator is invented.
 */
import type { Phase } from "./projects";

export type BoardStatus = "live" | "seeking" | "ongoing" | "open";

export const statusMeta: Record<BoardStatus, { label: string; glyph: string }> = {
  live: { label: "LIVE INVESTIGATION", glyph: "●" },
  seeking: { label: "SEEKING CO-AUTHORS", glyph: "⚡" },
  ongoing: { label: "ONGOING RESEARCH", glyph: "●" },
  open: { label: "COLLABORATION OPEN", glyph: "●" },
};

export interface ResearchItem {
  id: string;
  title: string;
  phase: Phase;
  status: BoardStatus;
  problem: string;
  objectives: string[];
  progress: string;
  methods: string[];
  domains: string[];
  related: { label: string; href: string }[];
}

export const researchItems: ResearchItem[] = [
  {
    id: "network-rewiring",
    title: "Mutation-induced protein changes and biological network rewiring",
    phase: "ongoing",
    status: "live",
    problem: "How do mutations change protein behaviour, and how do those changes propagate to rewire biological networks?",
    objectives: [
      "Link mutation-level effects to protein-level changes",
      "Quantify how interaction networks reorganise",
      "[Add further objectives]",
    ],
    progress: "[Add current progress.]",
    methods: ["Network analysis", "Graph methods", "Statistical modeling"],
    domains: ["Network science", "Protein biology", "Genomics"],
    related: [],
  },
  {
    id: "single-cell-noise",
    title: "Multimodal single-cell omics integration and noise-aware modeling",
    phase: "proposed",
    status: "seeking",
    problem: "How can multimodal single-cell data be integrated when each modality carries its own noise?",
    objectives: [
      "Build on the systematic review of noise modeling",
      "Explore a hybrid VAE–Transformer architecture",
      "Incorporate biological priors into noise models",
    ],
    progress: "Systematic review completed (Publication 02). Model development is a proposed direction.",
    methods: ["Variational autoencoders", "Transformers", "Multimodal integration"],
    domains: ["Single-cell omics", "Deep learning"],
    related: [
      { label: "Publication 02", href: "#publications" },
      { label: "Project 03", href: "/projects/noise-aware-multimodal-single-cell-omics" },
    ],
  },
  {
    id: "gnn-protein-ligand",
    title: "Graph neural networks for protein–ligand interaction prediction",
    phase: "ongoing",
    status: "ongoing",
    problem: "Can graph-based deep learning predict protein–ligand binding affinity accurately and consistently?",
    objectives: [
      "Compare GCN, GAT, GIN and GraphSAGE on PDBbind v2020 refined",
      "Frame affinity as pK regression",
      "[Add further objectives]",
    ],
    progress: "[Add current progress.]",
    methods: ["PyTorch Geometric", "GNN architectures", "Regression"],
    domains: ["Drug discovery", "Structural bioinformatics"],
    related: [{ label: "Project 02", href: "/projects/protein-ligand-gnn" }],
  },
  {
    id: "genomics-pathogenicity",
    title: "Computational genomics and pathogenicity classification",
    phase: "completed",
    status: "open",
    problem: "How can machine learning support clinical interpretation of genomic variants?",
    objectives: ["Compare model families for MECP2 variants", "Extend the approach to further genes [proposed]"],
    progress: "MECP2 study reported in Publication 01.",
    methods: ["Ensemble methods", "Neural networks", "Hyperparameter optimization"],
    domains: ["Clinical genomics", "Machine learning"],
    related: [
      { label: "Publication 01", href: "#publications" },
      { label: "Project 01", href: "/projects/mecp2-variant-classification" },
    ],
  },
  {
    id: "image-spectral",
    title: "AI-assisted biological image and spectral analysis",
    phase: "ongoing",
    status: "open",
    problem: "Can computer vision and spectral analysis speed up detection of Cry genes in Bt Cotton?",
    objectives: ["Detect gel bands automatically", "Classify Cry1Ac and Cry2Ab", "[Add further objectives]"],
    progress: "[Add current progress.]",
    methods: ["YOLO", "GelGenie", "Feature extraction", "Spectral analysis"],
    domains: ["Agricultural biotechnology", "Computer vision"],
    related: [{ label: "Project 05", href: "/projects/cry-gene-detection" }],
  },
];

export interface Collaboration {
  id: string;
  kind: "active" | "open";
  name: string;
  affiliation: string;
  description: string;
}

/**
 * ACTIVE entries below are PLACEHOLDERS. The hero's "Active Collaborations" count
 * is computed from entries with kind === "active", so edit or remove them here.
 */
export const collaborations: Collaboration[] = [
  {
    id: "collab-1",
    kind: "active",
    name: "[Collaborator or lab — add]",
    affiliation: "[Institution — add]",
    description: "[One-line description of the shared research question.]",
  },
  {
    id: "collab-2",
    kind: "active",
    name: "[Collaborator or lab — add]",
    affiliation: "[Institution — add]",
    description: "[One-line description of the shared research question.]",
  },
  {
    id: "open-1",
    kind: "open",
    name: "Open invitation",
    affiliation: "Network science · Protein biology",
    description: "Open to discussing mutation-induced network rewiring with groups working on related questions.",
  },
  {
    id: "open-2",
    kind: "open",
    name: "Open invitation",
    affiliation: "Single-cell omics · Deep learning",
    description: "Open to co-authors interested in noise-aware multimodal integration.",
  },
];
