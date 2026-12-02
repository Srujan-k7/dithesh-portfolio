/**
 * Single source of truth for all portfolio content.
 * Everything here comes from Dithesh's resume (public/Dithesh-Resume.pdf).
 * Update this file to change what the site shows.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://dithesh-portfolio.pages.dev";

export const profile = {
  name: "Dithesh",
  title: "3D Modeling Artist",
  location: "Hosangadi, Kerala, India",
  email: "dithesh74@gmail.com",
  phone: {
    display: "+91 62829 95841",
    href: "tel:+916282995841",
  },
  resume: "/Dithesh-Resume.pdf",
  /** Separate site with an interactive real-time 3D viewer for the models. */
  viewer: "https://dithesh-3dworks.pages.dev",
  photo: "/images/dithesh.webp",
  summary:
    "Aspiring 3D Modeling Artist with hands-on experience in modeling, UV unwrapping and texturing through self-driven personal projects. Proficient in Maya, Substance Painter and Photoshop.",
  languages: ["English", "Kannada", "Hindi"],
} as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  focus: string[];
  image: string;
  /** Deep link to this model in the interactive 3D viewer, when it is published there. */
  viewer?: string;
  /** Background tone of the render, used to blend the frame. */
  tone: "dark" | "studio";
};

export const projects: Project[] = [
  {
    slug: "fantasy-sword",
    title: "Fantasy Sword",
    category: "Stylized weapon prop",
    description:
      "A stylized weapon prop with clean blade geometry and detailed surface texturing to highlight material wear and edge highlights.",
    focus: ["Blade geometry", "Surface texturing", "Edge wear"],
    image: "/images/work/fantasy-sword.webp",
    viewer: "https://dithesh-3dworks.pages.dev/viewer.html?model=e90f5528-9b6f-4563-a50a-4b4782d9f8c6",
    tone: "dark",
  },
  {
    slug: "office-chair",
    title: "Ergonomic Office Chair",
    category: "Hard-surface prop",
    description:
      "A hard-surface prop focused on accurate proportions, clean topology, and realistic leather and metal material work.",
    focus: ["Accurate proportions", "Clean topology", "Leather & metal"],
    image: "/images/work/office-chair.webp",
    viewer: "https://dithesh-3dworks.pages.dev/viewer.html?model=385c414c-8030-48c3-afc8-27abb9291c57",
    tone: "dark",
  },
  {
    slug: "headphones",
    title: "Over-Ear Headphones",
    category: "Product asset",
    description:
      "A product-style asset emphasizing clean topology and PBR texturing for a realistic, polished material finish.",
    focus: ["Clean topology", "PBR texturing", "Product finish"],
    image: "/images/work/headphones.webp",
    tone: "studio",
  },
  {
    slug: "robot",
    title: "Robot",
    category: "Stylized character prop",
    description:
      "A stylized character prop with clean surface modeling and polished texture detailing for a smooth, finished look.",
    focus: ["Surface modeling", "Texture detailing"],
    image: "/images/work/robot.webp",
    tone: "dark",
  },
];

export type Skill = {
  name: string;
  detail: string;
  icon: "modeling" | "uv" | "texturing" | "lighting";
};

export const skills: Skill[] = [
  {
    name: "3D Modeling",
    detail: "Building assets with clean, well-structured topology.",
    icon: "modeling",
  },
  {
    name: "UV Unwrapping",
    detail: "Laying out UVs so textures sit cleanly on the model.",
    icon: "uv",
  },
  {
    name: "Texturing",
    detail: "Material work with surface detail, wear and PBR finishes.",
    icon: "texturing",
  },
  {
    name: "Lighting & Camera Animation",
    detail: "Lighting and camera moves that present the finished asset.",
    icon: "lighting",
  },
];

export type Software = {
  name: string;
  fullName: string;
  mark: string;
  /** Tailwind classes for the monogram tile. */
  tile: string;
};

export const software: Software[] = [
  {
    name: "Maya",
    fullName: "Autodesk Maya",
    mark: "M",
    tile: "bg-[#0d3b45] text-[#5fd1e0]",
  },
  {
    name: "Substance Painter",
    fullName: "Adobe Substance 3D Painter",
    mark: "Pt",
    tile: "bg-[#1f2e0c] text-[#b8e34a]",
  },
  {
    name: "Photoshop",
    fullName: "Adobe Photoshop",
    mark: "Ps",
    tile: "bg-[#0a1f3a] text-[#4fb3ff]",
  },
];

export type Education = {
  qualification: string;
  institution: string;
  period: string;
  status: "in-progress" | "completed";
};

/** Most recent first. */
export const education: Education[] = [
  {
    qualification: "Training Program",
    institution: "Magic Bus India Foundation",
    period: "Dec 2026 – Present",
    status: "in-progress",
  },
  {
    qualification: "BSc in Animation and VFX",
    institution: "Sharada College",
    period: "2023 – 2026",
    status: "completed",
  },
  {
    qualification: "Pre-University Course",
    institution: "Sharada Ganapathi Vidya Kendra",
    // The resume lists this as "2021-20"; confirm the end year and update.
    period: "2021",
    status: "completed",
  },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
] as const;
