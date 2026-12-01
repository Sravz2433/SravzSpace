/**
 * Research projects. Facts come from the brief; anything unknown is a [placeholder].
 * `phase` and `repo` values should be confirmed.
 */
export type Phase = "completed" | "ongoing" | "proposed";

export interface ProjectSection {
  title: string;
  body?: string;
  items?: string[];
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  summary: string;
  phase: Phase;
  phaseNote?: string;
  tags: string[];
  tech: string[];
  repo: string | null; // GitHub repo URL once confirmed
  pipeline: string[]; // simple flow diagram
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    slug: "mecp2-variant-classification",
    number: "01",
    title: "MECP2 Variant Classification",
    summary:
      "Machine learning-based pathogenicity classification of MECP2 genomic variants, comparing classical, ensemble and deep models.",
    phase: "completed",
    phaseNote: "Reported in Publication 01 (PM4B 2025 @ PAKDD 2025).",
    tags: ["Genomics", "Pathogenicity", "Clinical interpretation"],
    tech: ["Python", "Scikit-learn", "XGBoost", "CatBoost", "TensorFlow"],
    repo: null,
    pipeline: ["Variant data", "Features", "Class balancing", "Model zoo", "Tuning", "Evaluation"],
    sections: [
      {
        title: "Problem statement",
        body: "Decide whether a MECP2 variant is pathogenic or benign. Reliable computational classification can support clinical variant interpretation.",
      },
      { title: "Dataset description", body: "[Add dataset source, size, label definitions and class distribution.]" },
      { title: "Feature engineering", body: "[Add the feature groups used, e.g. sequence-, conservation- or annotation-based.]" },
      {
        title: "Models evaluated",
        items: [
          "Logistic Regression",
          "K-Nearest Neighbours",
          "Support Vector Machine",
          "Random Forest",
          "XGBoost",
          "CatBoost",
          "Artificial Neural Networks",
          "LSTM and autoencoder approaches",
        ],
      },
      {
        title: "Hyperparameter optimization",
        body: "Hyperparameter optimization and class balancing were applied across the model families. [Add the search method and ranges.]",
      },
      { title: "Evaluation metrics", body: "[Add the metrics reported, e.g. accuracy, precision, recall, F1, AUC.]" },
      { title: "Results", body: "[Add verified results from the paper — none are assumed here.]" },
      {
        title: "Scientific significance",
        body: "Variants of uncertain significance remain a persistent bottleneck in clinical genetics. A transparent comparison of model families gives a baseline for future work on MECP2 and similar genes.",
      },
    ],
  },
  {
    slug: "protein-ligand-gnn",
    number: "02",
    title: "Protein–Ligand Interaction Prediction Using Graph Neural Networks",
    summary:
      "Predicting protein–ligand binding affinity with graph-based deep learning on the PDBbind v2020 refined set.",
    phase: "ongoing",
    phaseNote: "[Confirm current status.]",
    tags: ["Drug discovery", "Graph learning", "Binding affinity"],
    tech: ["PyTorch", "PyTorch Geometric", "GCN", "GAT", "GIN", "GraphSAGE"],
    repo: null,
    pipeline: ["PDBbind v2020 refined", "Graph construction", "GNN encoders", "pK regression", "Model comparison"],
    sections: [
      {
        title: "Dataset",
        body: "PDBbind v2020 refined set of protein–ligand complexes with experimentally measured binding affinities.",
      },
      {
        title: "Graph construction",
        body: "[Add how complexes become graphs: node and edge definitions, distance cutoffs, node/edge features.]",
      },
      {
        title: "Architectures compared",
        items: [
          "GCN — Graph Convolutional Network",
          "GAT — Graph Attention Network",
          "GIN — Graph Isomorphism Network",
          "GraphSAGE",
        ],
      },
      { title: "Task: pK regression", body: "Binding affinity is predicted as a continuous pK value, framed as a regression problem." },
      { title: "Model comparison", body: "[Add the training protocol, splits and comparison design.]" },
      { title: "Evaluation metrics", body: "[Add metrics, e.g. RMSE, MAE, Pearson correlation — confirm.]" },
      { title: "Findings", body: "[Add verified findings. No results are assumed here.]" },
    ],
  },
  {
    slug: "noise-aware-multimodal-single-cell-omics",
    number: "03",
    title: "Noise-Aware Multimodal Single-Cell Omics",
    summary:
      "Computational challenges in integrating noisy multimodal single-cell datasets, from a systematic review toward a hybrid VAE–Transformer direction.",
    phase: "completed",
    phaseNote: "Review reported in Publication 02. The hybrid VAE–Transformer model is a proposed research direction, not a completed result.",
    tags: ["Single-cell", "Noise modeling", "Data integration"],
    tech: ["VAE", "Transformers", "PRISMA"],
    repo: null,
    pipeline: ["Literature search", "PRISMA screening", "Noise taxonomy", "Biological priors", "Hybrid VAE–Transformer (proposed)"],
    sections: [
      {
        title: "Systematic literature review",
        body: "A structured review of how existing methods handle noise when integrating multimodal single-cell data.",
      },
      {
        title: "PRISMA methodology",
        body: "Records were identified, screened and selected following PRISMA reporting guidelines. [Add counts from the paper.]",
      },
      { title: "Multimodal datasets", body: "[Add the modalities and dataset types covered, e.g. RNA + protein or chromatin accessibility.]" },
      { title: "Noise modeling", body: "How technical and biological noise are represented and propagated across modalities in current methods." },
      { title: "Biological priors", body: "How prior biological knowledge could constrain integration and make noise models more faithful." },
      {
        title: "Research direction (proposed)",
        body: "A hybrid VAE–Transformer architecture that combines probabilistic noise modeling with attention across modalities. This is a proposed direction and has not been presented as completed work.",
      },
    ],
  },
  {
    slug: "singlecellinsight-toolkit",
    number: "04",
    title: "SingleCellInsight Toolkit",
    summary:
      "An automated single-cell RNA sequencing analysis toolkit driven by YAML configuration and packaged for reproducible runs.",
    phase: "ongoing",
    phaseNote: "[Confirm release status.]",
    tags: ["scRNA-seq", "Reproducibility", "Tooling"],
    tech: ["Python", "Scanpy", "CellTypist", "Docker", "YAML"],
    repo: null,
    pipeline: ["YAML config", "Quality control", "PCA", "UMAP", "Leiden clustering", "Marker genes", "CellTypist annotation"],
    sections: [
      {
        title: "Pipeline stages",
        items: [
          "Quality control",
          "PCA",
          "UMAP",
          "Leiden clustering",
          "Marker gene identification",
          "CellTypist annotation",
        ],
      },
      { title: "Configuration", body: "Runs are described in a YAML configuration file so analyses can be repeated and shared without editing code." },
      { title: "Reproducibility", body: "Docker and reproducible workflows keep software environments consistent across machines." },
      { title: "Design goals", body: "[Add the problem the toolkit solves and who it is for.]" },
    ],
  },
  {
    slug: "cry-gene-detection",
    number: "05",
    title: "AI-Assisted Cry Gene Detection",
    summary:
      "Rapid detection of Cry genes in Bt Cotton using dip-based PCR and AI-assisted analysis of gel and spectral data.",
    phase: "ongoing",
    phaseNote: "[Confirm current status.]",
    tags: ["Agricultural biotech", "Computer vision", "Spectral analysis"],
    tech: ["YOLO", "GelGenie", "Python", "Feature extraction"],
    repo: null,
    pipeline: ["Dip-based PCR", "Gel image", "Band detection", "Feature extraction", "Spectral analysis", "Cry1Ac / Cry2Ab call"],
    sections: [
      { title: "Biological goal", body: "Rapidly detect Cry genes in Bt Cotton using dip-based PCR, then classify Cry1Ac and Cry2Ab with computational support." },
      {
        title: "Gel electrophoresis image analysis",
        items: ["YOLO-based band detection", "GelGenie for gel analysis", "Feature extraction from detected bands"],
      },
      { title: "Spectral analysis", body: "[Add the spectral signal, instrument and preprocessing.]" },
      { title: "Classification", body: "Cry1Ac and Cry2Ab classification built on the extracted features. [Add the classifier and validation.]" },
      { title: "Computational pipeline", body: "From gel image to gene call, as an automated pipeline. [Add the evaluation and results.]" },
    ],
  },
];
