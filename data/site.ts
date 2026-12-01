/**
 * Central site configuration.
 *
 * Anything wrapped in [square brackets] is a PLACEHOLDER that needs verification.
 * Placeholders render with a dashed amber style. Set `showPlaceholderMarkers` to
 * false once everything is verified to hide the "verify" notices.
 */
export const site = {
  brand: "SravzSpace",
  name: "Sravya Sri Mallampalli",
  nameUpper: "SRAVYA SRI MALLAMPALLI",
  descriptor: ["Computational Biology", "Machine Learning", "Bioinformatics", "Network Science"],
  tagline: "Computational Biology | Machine Learning | Bioinformatics",
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the real domain is known.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.vercel.app",
  github: "https://github.com/Sravz2433",
  // ---- PLACEHOLDERS: replace with verified values ----
  email: "your.email@example.com",
  emailVerified: false,
  linkedin: "https://www.linkedin.com/in/your-handle",
  linkedinVerified: false,
  // Drop the real PDF at /public/cv/Sravya_Sri_Mallampalli_CV.pdf (same file name) to replace the placeholder.
  cvUrl: "/cv/Sravya_Sri_Mallampalli_CV.pdf",
  cvVerified: false,
  // Optional: a form endpoint (e.g. Formspree). If empty, the drawer opens an email draft instead.
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  showPlaceholderMarkers: true,
} as const;

export const isPlaceholder = (text: string) => text.trim().startsWith("[");
