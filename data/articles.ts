/**
 * Articles & research writing. No published articles are claimed.
 * The two entries below are clearly labelled DRAFTS written as starting points —
 * edit or delete them. Drafts are marked noindex and left out of the sitemap.
 */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: string;
  category: string;
  status: "draft" | "published";
  date: string; // ISO date for published articles
  intro: string;
  pullQuote: string;
  body: ArticleBlock[];
}

export const articles: Article[] = [
  {
    slug: "noise-is-not-just-noise",
    title: "Noise Is Not Just Noise: Reading Multimodal Single-Cell Data Honestly",
    category: "Perspective",
    status: "draft",
    date: "",
    intro:
      "When several molecular layers are measured in the same cell, every layer brings its own kind of imperfection. Integration works only if algorithms admit that.",
    pullQuote: "Treating every modality as equally clean is a modeling decision, even when it is made by default.",
    body: [
      { type: "p", text: "Single-cell technologies let us measure more than one molecular layer in the same cell. That promise comes with a catch: each layer is imperfect in its own way." },
      { type: "h2", text: "Different layers, different imperfections" },
      { type: "p", text: "Sparse counts, dropout, batch effects and library-size differences do not look the same across modalities. A method that assumes one noise model for everything quietly trades biological signal for convenience." },
      { type: "quote", text: "Treating every modality as equally clean is a modeling decision, even when it is made by default." },
      { type: "h2", text: "Why a review helps" },
      { type: "p", text: "Methods describe and validate noise in very different ways, so comparing them is hard. A structured review makes those assumptions visible side by side, which is where better models can start." },
      { type: "p", text: "[DRAFT — replace with your own argument, examples and references before publishing.]" },
    ],
  },
  {
    slug: "rare-labels-and-variant-pathogenicity",
    title: "Rare Labels, High Stakes: Class Imbalance in Variant Pathogenicity Prediction",
    category: "Technical essay",
    status: "draft",
    date: "",
    intro:
      "In variant classification the interesting class is usually the small one. Here is why accuracy alone can mislead, and what to do about it.",
    pullQuote: "A model that predicts the majority class every time can look impressive and be useless.",
    body: [
      { type: "p", text: "Clinical variant datasets are rarely balanced. The class that matters most is often the smaller one, which makes headline accuracy a risky number to trust." },
      { type: "h2", text: "What imbalance does to a model" },
      { type: "p", text: "Many learners optimise overall error, so they can drift toward the majority class. Class balancing, careful metrics and tuned hyperparameters are ways of making the model pay attention to what the clinic cares about." },
      { type: "quote", text: "A model that predicts the majority class every time can look impressive and be useless." },
      { type: "h2", text: "Comparing model families fairly" },
      { type: "p", text: "Logistic regression, tree ensembles and neural networks respond differently to imbalance. Comparing them under the same balancing and tuning protocol keeps the comparison honest." },
      { type: "p", text: "[DRAFT — replace with your own argument, data and references before publishing.]" },
    ],
  },
];

export const readingMinutes = (a: Article) => {
  const words = a.body.map((b) => b.text).join(" ").split(/\s+/).length + a.intro.split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};
