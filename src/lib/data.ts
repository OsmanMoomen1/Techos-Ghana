import {
  Code2,
  Globe,
  Smartphone,
  Lightbulb,
  Cloud,
  ShieldCheck,
  Megaphone,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  accent: "blue" | "red";
}

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    description: "Custom enterprise software engineered for scale, security, and speed.",
    icon: Code2,
    features: ["Custom platforms", "API & microservices", "System integration"],
    accent: "blue",
  },
  {
    slug: "website-development",
    title: "Website Development",
    description: "Fast, beautiful websites that convert visitors into customers.",
    icon: Globe,
    features: ["Responsive design", "CMS integration", "E-commerce ready"],
    accent: "red",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Native and cross-platform apps for iOS and Android users in Ghana and beyond.",
    icon: Smartphone,
    features: ["iOS & Android", "React Native", "App store launch"],
    accent: "blue",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    description: "Strategic technology guidance to align your IT with your business goals.",
    icon: Lightbulb,
    features: ["Digital strategy", "Process automation", "Tech audits"],
    accent: "red",
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Modern cloud infrastructure on AWS, Azure, and Google Cloud — built to scale.",
    icon: Cloud,
    features: ["Cloud migration", "DevOps & CI/CD", "Cost optimization"],
    accent: "blue",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Protect your business with proactive security audits and 24/7 threat monitoring.",
    icon: ShieldCheck,
    features: ["Security audits", "Penetration testing", "Compliance"],
    accent: "red",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description: "Data-driven SEO, social, and paid campaigns that grow your brand.",
    icon: Megaphone,
    features: ["SEO & content", "Social media", "Paid ads"],
    accent: "blue",
  },
  {
    slug: "tech-training",
    title: "Tech Training",
    description: "Hands-on training programs for teams, students, and aspiring developers.",
    icon: GraduationCap,
    features: ["Bootcamps", "Corporate training", "Certifications"],
    accent: "red",
  },
];

export interface Project {
  id: string;
  title: string;
  category: "Web" | "Mobile" | "Cloud" | "Security" | "Marketing" | "Training";
  description: string;
  image: string;
  client: string;
}

export const projects: Project[] = [
  { id: "p1", title: "PesaPay Mobile Wallet", category: "Mobile", description: "Fintech app serving 50k+ users across West Africa.", image: portfolio1, client: "PesaPay Ltd" },
  { id: "p2", title: "Kente Boutique Storefront", category: "Web", description: "Headless e-commerce platform with same-day delivery in Accra.", image: portfolio2, client: "Kente Boutique" },
  { id: "p3", title: "GhanaCloud Migration", category: "Cloud", description: "Migrated 12-year legacy systems to AWS with zero downtime.", image: portfolio3, client: "Ministry of Finance" },
  { id: "p4", title: "SecureBank Audit", category: "Security", description: "Full penetration test and compliance roadmap for tier-1 bank.", image: portfolio4, client: "SecureBank GH" },
  { id: "p5", title: "Adwoa Analytics Dashboard", category: "Marketing", description: "Real-time marketing intelligence for 30+ Ghanaian SMEs.", image: portfolio5, client: "Adwoa Media" },
  { id: "p6", title: "CodeUp Ghana Bootcamp", category: "Training", description: "Trained 400+ young developers across Accra and Kumasi.", image: portfolio6, client: "CodeUp NGO" },
];

export const projectCategories = ["All", "Web", "Mobile", "Cloud", "Security", "Marketing", "Training"] as const;

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Kwame Mensah", role: "CTO", company: "PesaPay Ltd", initials: "KM", quote: "Techos Ghana delivered our fintech app three weeks ahead of schedule. Their engineers think like product owners, not just coders." },
  { id: "t2", name: "Akosua Boateng", role: "Founder", company: "Kente Boutique", initials: "AB", quote: "Our online sales tripled within four months of launching the new storefront. They genuinely understand Ghanaian customers." },
  { id: "t3", name: "Dr. Yaw Owusu", role: "Director of IT", company: "SecureBank GH", initials: "YO", quote: "The most thorough security audit we've ever received. They found gaps our previous vendor missed for years." },
  { id: "t4", name: "Ama Sarpong", role: "Marketing Lead", company: "Adwoa Media", initials: "AS", quote: "From strategy to execution, the team is razor sharp. Our client retention has never been stronger." },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const team: TeamMember[] = [
  { id: "m1", name: "Nana Adjei", role: "Founder & CEO", initials: "NA", bio: "15 years building software across Africa. Ex-Google engineer." },
  { id: "m2", name: "Esi Quayson", role: "Head of Engineering", initials: "EQ", bio: "Cloud architect and DevOps lead. AWS Solutions Architect." },
  { id: "m3", name: "Kojo Asante", role: "Design Director", initials: "KA", bio: "Crafts product experiences that feel effortless." },
  { id: "m4", name: "Abena Frimpong", role: "Head of Cybersecurity", initials: "AF", bio: "CISSP. Keeps banks, governments, and startups safe." },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readMin: number;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  { slug: "scaling-fintech-west-africa", title: "Scaling Fintech Across West Africa: 5 Hard Lessons", excerpt: "What we learned shipping a payments platform to 50,000 users in 12 months.", category: "Engineering", author: "Nana Adjei", date: "2026-05-18", readMin: 8, featured: true },
  { slug: "cloud-migration-zero-downtime", title: "Zero-Downtime Cloud Migration: A Playbook", excerpt: "How we moved a 12-year legacy banking system to AWS without losing a single transaction.", category: "Cloud", author: "Esi Quayson", date: "2026-04-22", readMin: 11 },
  { slug: "cybersecurity-for-ghanaian-smes", title: "Cybersecurity Essentials for Ghanaian SMEs", excerpt: "Five low-cost steps every small business should take this quarter.", category: "Security", author: "Abena Frimpong", date: "2026-03-30", readMin: 6 },
  { slug: "designing-for-low-bandwidth", title: "Designing Apps for Low-Bandwidth Africa", excerpt: "Performance-first design patterns that respect your users' data plans.", category: "Design", author: "Kojo Asante", date: "2026-03-12", readMin: 7 },
  { slug: "training-the-next-1000-devs", title: "Training the Next 1,000 Ghanaian Developers", excerpt: "Inside our bootcamp curriculum and what makes graduates job-ready.", category: "Training", author: "Nana Adjei", date: "2026-02-20", readMin: 5 },
  { slug: "ai-for-african-businesses", title: "Practical AI for African Businesses in 2026", excerpt: "Where AI delivers real ROI today — and where it's still hype.", category: "Strategy", author: "Esi Quayson", date: "2026-01-30", readMin: 9 },
];

export interface JobPost {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
}

export const jobs: JobPost[] = [
  { id: "j1", title: "Senior Full-Stack Engineer", team: "Engineering", location: "Accra (Hybrid)", type: "Full-time" },
  { id: "j2", title: "Mobile Developer (React Native)", team: "Engineering", location: "Accra / Remote", type: "Full-time" },
  { id: "j3", title: "Cloud DevOps Engineer", team: "Cloud", location: "Accra (On-site)", type: "Full-time" },
  { id: "j4", title: "Cybersecurity Analyst", team: "Security", location: "Accra (On-site)", type: "Full-time" },
  { id: "j5", title: "UI/UX Designer", team: "Design", location: "Remote (Ghana)", type: "Full-time" },
  { id: "j6", title: "Digital Marketing Specialist", team: "Marketing", location: "Accra (Hybrid)", type: "Full-time" },
];

export const company = {
  name: "Techos Ghana",
  tagline: "Engineering Ghana's digital future.",
  phone: "+233 30 123 4567",
  email: "hello@techosghana.com",
  address: "12 Independence Avenue, Ridge, Accra, Ghana",
  social: {
    twitter: "https://twitter.com/techosghana",
    linkedin: "https://linkedin.com/company/techosghana",
    facebook: "https://facebook.com/techosghana",
    instagram: "https://instagram.com/techosghana",
  },
};
