import type { IconType } from "react-icons";

export interface SidebarProps {
  onToggle?: (expanded: boolean) => void;
}

export interface MenuItem {
  name: string;
  icon: IconType;
  path?: string;
  submenu?: { name: string; path: string }[];
}
