/** Skills by category. No proficiency scores — only what is listed. */
export interface SkillGroup {
  id: string;
  title: string;
  blurb: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming",
    blurb: "Languages used across analysis, modeling and web work.",
    items: ["Python", "R", "JavaScript", "Java", "SQL"],
  },
  {
    id: "ml",
    title: "Machine Learning & Deep Learning",
    blurb: "Libraries for classical, ensemble, deep and graph models.",
    items: ["Scikit-learn", "TensorFlow", "PyTorch", "PyTorch Geometric", "XGBoost", "CatBoost", "LightGBM", "Optuna", "SHAP"],
  },
  {
    id: "bioinformatics",
    title: "Bioinformatics",
    blurb: "Tools for sequences, expression and single-cell data.",
    items: ["Biopython", "DESeq2", "edgeR", "HISAT2", "featureCounts", "Scanpy", "CellRanger", "CellTypist", "MEGA", "Clustal Omega"],
  },
  {
    id: "research",
    title: "Computational Research",
    blurb: "Methods and problem areas.",
    items: [
      "Graph Neural Networks",
      "Network Analysis",
      "Single-Cell Analysis",
      "Genomic Variant Classification",
      "Multimodal Data Integration",
      "Statistical Modeling",
    ],
  },
  {
    id: "infra",
    title: "Development & Infrastructure",
    blurb: "Web stack, workflows and compute.",
    items: ["React", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "Docker", "Nextflow", "SLURM", "NVIDIA DGX HPC"],
  },
];
