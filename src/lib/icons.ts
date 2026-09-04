import {
  Code2,
  Globe,
  Smartphone,
  Lightbulb,
  Megaphone,
  GraduationCap,
  Church,
  BedDouble,
  Briefcase,
  Cpu,
  Car,
  MessageSquare,
  Server,
  ShieldCheck,
  Cloud,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Code2,
  Globe,
  Smartphone,
  Lightbulb,
  Megaphone,
  GraduationCap,
  Church,
  BedDouble,
  Briefcase,
  Cpu,
  Car,
  MessageSquare,
  Server,
  ShieldCheck,
  Cloud,
  Wrench,
};

export const iconNames = Object.keys(iconMap);

export function getIcon(name: string | null | undefined): LucideIcon {
  return (name && iconMap[name]) || Code2;
}
