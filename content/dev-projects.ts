export type DevProject = {
  slug: string;
  name: string;
  /** One-line summary for cards. */
  summary: string;
  /** Who it was built for. */
  client: string;
  stack: string[];
  status: "Live" | "In development";
  liveUrl?: string;
  /** Only shown when the repository is public. */
  repoUrl?: string;
};

export const devProjects: DevProject[] = [
  {
    slug: "ipp-orderflow",
    name: "IPP OrderFlow",
    summary:
      "Order management for a meat and seafood distributor. WhatsApp orders are parsed into drafts automatically, then tracked through weighing, finance approval, cutting, dispatch and delivery.",
    client: "PT Inti Pangan Perkasa",
    stack: ["React", "TypeScript", "Vite", "Directus", "PostgreSQL", "n8n"],
    status: "In development",
    repoUrl: "https://github.com/radicatz/ipp-orderflow",
  },
  {
    slug: "aga-portfolio-website",
    name: "Aga Portfolio Website",
    summary:
      "Portfolio site for photographer Aga Kharta Dinata: food, product, portrait and street work, with smooth scrolling and motion.",
    client: "Aga Kharta Dinata",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Lenis"],
    status: "Live",
    liveUrl: "https://aga-portfolio-website.vercel.app",
    repoUrl: "https://github.com/radicatz/aga-portfolio-website",
  },
  {
    slug: "sgsi-lims",
    name: "SGSI LIMS",
    summary:
      "Laboratory information management system for a coal testing lab: job orders, sample batches, master data and reports, with role-based access and lab calculations in exact decimals.",
    client: "SGSI",
    stack: ["React", "TypeScript", "Vite", "Fastify", "Supabase", "PostgreSQL", "Playwright"],
    status: "In development",
    // Repository is only public temporarily, so no public link.
  },
];
