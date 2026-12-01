/**
 * Publications. Text in [brackets] is a placeholder to verify against the
 * original publication metadata. Nothing here is an invented result.
 */
export interface Publication {
  slug: string;
  title: string;
  authors: string;
  authorPosition: string;
  venue: string;
  year: string;
  status: string;
  doi: string | null; // bare DOI, e.g. "10.xxxx/yyyy"
  url: string | null; // official publication URL if no DOI
  domains: string[];
  /** Editorial summary built from the known research record. Replace with the published abstract. */
  abstract: string;
  contribution: string;
  methods: string[];
  spark: {
    question: string;
    why: string;
    challenge: string;
    twist: string;
    contribution: string;
  };
}

export const publications: Publication[] = [
  {
    slug: "mecp2-variant-classification",
    title: "Genomic Variant Classification for MECP2 Mutation Pathogenicity",
    authors: "Sravya Sri Mallampalli, [co-authors — verify]",
    authorPosition: "[Author position — verify]",
    venue: "PM4B 2025 Workshop, co-located with PAKDD 2025",
    year: "2025",
    status: "Workshop paper · [status — verify]",
    doi: null,
    url: null,
    domains: ["Genomic variant classification", "Pathogenicity prediction", "Machine learning", "Clinical variant interpretation"],
    abstract:
      "[Replace with the published abstract.] This work applies machine learning to classify the pathogenicity of MECP2 genomic variants. A range of classical and deep models — from logistic regression and k-nearest neighbours to ensemble methods, neural networks, LSTM and autoencoder approaches — are compared under hyperparameter optimization and class balancing, with the aim of supporting clinical variant interpretation.",
    contribution:
      "A systematic comparison of classical, ensemble and deep learning classifiers for MECP2 variant pathogenicity, with class balancing and hyperparameter optimization treated as first-class parts of the pipeline.",
    methods: [
      "Logistic Regression",
      "KNN",
      "SVM",
      "Random Forest",
      "XGBoost",
      "CatBoost",
      "Artificial Neural Networks",
      "LSTM",
      "Autoencoders",
      "Hyperparameter optimization",
      "Class balancing",
    ],
    spark: {
      question:
        "Can machine-learning models separate pathogenic from benign MECP2 variants reliably enough to help clinical interpretation?",
      why: "Interpreting a newly observed variant is a bottleneck in clinical genetics. Computational evidence that is consistent and reproducible helps prioritise which variants deserve closer expert attention.",
      challenge:
        "Variant datasets are typically small and imbalanced, so a model can look accurate while ignoring the minority class. That is why class balancing and hyperparameter optimization sit alongside model comparison here, not after it.",
      twist:
        "[Add your own account of the unexpected obstacle or discovery that shaped this work — kept blank on purpose so nothing is invented.]",
      contribution:
        "A broad, side-by-side evaluation of model families on one clinically relevant gene, giving a clear baseline for future variant-classification work.",
    },
  },
  {
    slug: "noise-modeling-multimodal-single-cell-omics-review",
    title: "A Systematic Review of Algorithmic Challenges in Noise Modeling for Multimodal Single-Cell Omics",
    authors: "[Authors — verify]",
    authorPosition: "[Author position — verify]",
    venue: "Computational Biology and Chemistry",
    year: "[Year — verify]",
    status: "[Publication status — verify]",
    doi: null,
    url: null,
    domains: ["Multimodal single-cell omics", "Noise modeling", "Data integration", "Computational biology"],
    abstract:
      "[Replace with the published abstract.] This systematic review examines the algorithmic challenges of modeling noise when integrating multimodal single-cell omics data, covering approaches built on variational autoencoders and transformer-based architectures, and identifying open problems for noise-aware integration.",
    contribution:
      "A structured synthesis of how current computational methods treat technical and biological noise in multimodal single-cell data, and where they fall short.",
    methods: [
      "Systematic review",
      "PRISMA methodology",
      "Variational autoencoders",
      "Transformer-based models",
      "Multimodal data integration",
    ],
    spark: {
      question:
        "When several molecular layers are measured in the same cells, how should an algorithm model the noise in each layer — and across layers?",
      why: "Integration only helps if noise is handled honestly. Treating every modality as equally clean can blur real biology or amplify artefacts.",
      challenge:
        "Each modality has its own noise structure (sparsity, dropout, batch effects), and methods describe and evaluate noise in very different ways, which makes them hard to compare.",
      twist:
        "[Add your own account of what surprised you while reviewing the literature — kept blank on purpose so nothing is invented.]",
      contribution:
        "A map of the methodological landscape that points toward noise-aware models, including hybrid VAE–Transformer designs as a direction to explore.",
    },
  },
  {
    slug: "third-publication-placeholder",
    title: "[Third publication title — add from CV / publication list]",
    authors: "[Authors — verify]",
    authorPosition: "[Author position — verify]",
    venue: "[Journal or conference — verify]",
    year: "[Year]",
    status: "[Publication status — verify]",
    doi: null,
    url: null,
    domains: ["[Research domain]", "[Research domain]"],
    abstract:
      "[Add the verified abstract here. No title, venue, DOI, author order or status has been assumed for this entry.]",
    contribution: "[Describe the contribution of this publication.]",
    methods: ["[Method]", "[Method]"],
    spark: {
      question: "[What scientific question motivated this work?]",
      why: "[Why was the problem important?]",
      challenge: "[What was technically challenging?]",
      twist: "[What unexpected obstacle or discovery shaped the work?]",
      contribution: "[What does the research contribute?]",
    },
  },
];
