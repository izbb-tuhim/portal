import { LucideIcon } from 'lucide-react';

export interface NavigationItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
  color: string;
  bgImage: string;
}

export interface HeaderProps {
  title: string;
  subtitle: string;
}