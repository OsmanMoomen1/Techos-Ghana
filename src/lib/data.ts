import {
  Code2,
  Globe,
  Smartphone,
  Lightbulb,
  Megaphone,
  GraduationCap,
  GraduationCap as SchoolIcon,
  Hotel,
  Church,
  BedDouble,
  Briefcase,
  Cpu,
  Car,
  type LucideIcon,
} from "lucide-react";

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
    slug: "it-consulting",
    title: "IT Consulting",
    description: "Strategic technology guidance to align your IT with your business goals.",
    icon: Lightbulb,
    features: ["Digital strategy", "Process automation", "Tech audits"],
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
  {
    slug: "school-management-system",
    title: "School Management System",
    description: "End-to-end platform for admissions, students, staff, fees, results, and parent portals.",
    icon: SchoolIcon,
    features: ["Student & staff records", "Fees & results", "Parent portal"],
    accent: "blue",
  },
  {
    slug: "hotel-management-system",
    title: "Hotel Management System",
    description: "Manage rooms, bookings, guests, billing, and housekeeping from one dashboard.",
    icon: Hotel,
    features: ["Room booking", "Front desk & billing", "Housekeeping"],
    accent: "red",
  },
  {
    slug: "church-management-system",
    title: "Church Management System",
    description: "Tools for membership, attendance, giving, events, and communications.",
    icon: Church,
    features: ["Members & groups", "Giving & pledges", "Events & SMS"],
    accent: "blue",
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    description: "Streamline room allocation, residents, payments, and visitor tracking for hostels.",
    icon: BedDouble,
    features: ["Room allocation", "Payments", "Visitor logs"],
    accent: "red",
  },
  {
    slug: "business-management-system",
    title: "Business Management System",
    description: "All-in-one ERP for sales, inventory, invoicing, HR, and reporting.",
    icon: Briefcase,
    features: ["Sales & inventory", "Invoicing & HR", "Reports & analytics"],
    accent: "blue",
  },

];

export interface Product {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  accent: "blue" | "red";
  category: "App" | "Management System" | "Hardware";
}

export const products: Product[] = [
  {
    slug: "techos-food",
    title: "Techos Food",
    description: "A food delivery app that connects hungry customers with their favorite restaurants and vendors across Ghana — order, pay, and track deliveries in real time.",
    icon: Smartphone,
    features: ["Browse & order meals", "Secure in-app payments", "Live delivery tracking"],
    accent: "blue",
    category: "App",
  },
  {
    slug: "techos-ride",
    title: "Techos Ride",
    description: "A modern ride-hailing app for safe, reliable, and affordable transport across Ghana — book a ride in seconds, track your driver, and pay cashless.",
    icon: Car,
    features: ["On-demand ride booking", "Driver & trip tracking", "Cashless payments"],
    accent: "red",
    category: "App",
  },
  {
    slug: "school-management-system",
    title: "School Management System",
    description: "End-to-end platform for admissions, students, staff, fees, results, and parent portals.",
    icon: SchoolIcon,
    features: ["Student & staff records", "Fees & results", "Parent portal"],
    accent: "blue",
    category: "Management System",
  },
  {
    slug: "hotel-management-system",
    title: "Hotel Management System",
    description: "Manage rooms, bookings, guests, billing, and housekeeping from one dashboard.",
    icon: Hotel,
    features: ["Room booking", "Front desk & billing", "Housekeeping"],
    accent: "red",
    category: "Management System",
  },
  {
    slug: "church-management-system",
    title: "Church Management System",
    description: "Tools for membership, attendance, giving, events, and communications.",
    icon: Church,
    features: ["Members & groups", "Giving & pledges", "Events & SMS"],
    accent: "blue",
    category: "Management System",
  },
  {
    slug: "hostel-management-system",
    title: "Hostel Management System",
    description: "Streamline room allocation, residents, payments, and visitor tracking for hostels.",
    icon: BedDouble,
    features: ["Room allocation", "Payments", "Visitor logs"],
    accent: "red",
    category: "Management System",
  },
  {
    slug: "business-management-system",
    title: "Business Management System",
    description: "All-in-one ERP for sales, inventory, invoicing, HR, and reporting.",
    icon: Briefcase,
    features: ["Sales & inventory", "Invoicing & HR", "Reports & analytics"],
    accent: "blue",
    category: "Management System",
  },
  {
    slug: "it-equipment",
    title: "IT Equipment",
    description: "Laptops, desktops, servers, printers, networking gear, and accessories for homes, schools, and offices.",
    icon: Cpu,
    features: ["Sales & supply", "Installation & setup", "Repairs & maintenance"],
    accent: "red",
    category: "Hardware",
  },
];

export const productCategories = ["All", "App", "Management System", "Hardware"] as const;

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
  { id: "t3", name: "Dr. Yaw Owusu", role: "Director of IT", company: "SecureBank GH", initials: "YO", quote: "Their IT consulting transformed how we operate. Processes that took days now take hours, and our team is more productive than ever." },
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
  { id: "m1", name: "\n", role: "\n", initials: "", bio: "\n" },
  { id: "m2", name: "\n", role: "\n", initials: "", bio: "\n" },
  { id: "m3", name: "Pearl Abalo Kwadjo Mawunyo", role: "\n", initials: "PAKM", bio: "\n" },
  { id: "m4", name: "Dadzie Bentil Desmond", role: "\n", initials: "DBD", bio: "\n" },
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
  { slug: "scaling-fintech-west-africa", title: "Labito Pest Control Services", excerpt: "\n", category: "FEATURED · ENTOMOLOGY", author: "\n", date: "\n", readMin: 8, featured: true },
  { slug: "cloud-migration-zero-downtime", title: "\n", excerpt: "\n", category: "\n", author: "\n", date: "2026-04-22", readMin: 11 },
  { slug: "cybersecurity-for-ghanaian-smes", title: "\n", excerpt: "Zero-Downtime Cloud Migration: A Playbook", category: "\n", author: "\n", date: "2026-03-30", readMin: 6 },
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
  phone: "+233 545310595",
  email: "techosghana@.com",
  address: "\u00a0Accra, Ghana",
  social: {
    twitter: "https://twitter.com/techosghana",
    linkedin: "https://linkedin.com/company/techosghana",
    facebook: "https://facebook.com/techosghana",
    instagram: "https://instagram.com/techosghana",
  },
};
