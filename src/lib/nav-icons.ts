import {
  BookOpen,
  ChartCandlestick,
  FileText,
  House,
  Info,
  Layers,
  Lock,
  Mail,
  Receipt,
  Shield,
  type LucideIcon,
} from "lucide-react";

export const navIcons: Record<string, LucideIcon> = {
  "/": House,
  "/services": Layers,
  "/signals": ChartCandlestick,
  "/learning": BookOpen,
  "/about": Info,
  "/contact": Mail,
};

export const legalIcons: Record<string, LucideIcon> = {
  "/disclaimer": Shield,
  "/privacy": Lock,
  "/terms": FileText,
  "/refund": Receipt,
};
