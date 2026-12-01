/**
 * Research journey. Titles/institutions come from the brief; dates, supervisors,
 * projects and responsibilities are placeholders until verified. Order is
 * provisional — arrange newest first once dates are confirmed.
 */
export interface Experience {
  id: string;
  institution: string;
  position: string;
  supervisor: string;
  duration: string;
  project: string;
  responsibilities: string[];
  contributions: string[];
}

export const experience: Experience[] = [
  {
    id: "mahindra",
    institution: "Mahindra University",
    position: "Junior Research Fellow",
    supervisor: "[Supervisor — verify]",
    duration: "[Dates — verify]",
    project: "[Research project — add]",
    responsibilities: ["[Add verified responsibilities]"],
    contributions: ["[Add technical contributions]"],
  },
  {
    id: "jiit",
    institution: "Jaypee Institute of Information Technology",
    position: "Research Intern",
    supervisor: "[Supervisor — verify]",
    duration: "[Dates — verify]",
    project: "[Research project — add]",
    responsibilities: ["[Add verified responsibilities]"],
    contributions: ["[Add technical contributions]"],
  },
  {
    id: "iiit",
    institution: "IIIT Sri City",
    position: "Research Experience",
    supervisor: "[Supervisor — verify]",
    duration: "[Dates — verify]",
    project: "[Research project — add]",
    responsibilities: ["[Add verified responsibilities]"],
    contributions: ["[Add technical contributions]"],
  },
  {
    id: "additional",
    institution: "[Additional collaboration or internship — add]",
    position: "[Position — add]",
    supervisor: "[Supervisor — verify]",
    duration: "[Dates — verify]",
    project: "[Research project — add]",
    responsibilities: ["[Add verified responsibilities]"],
    contributions: ["[Add technical contributions]"],
  },
];
