'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  BookText,
  BotMessageSquare,
  LayoutDashboard,
  Library,
  LineChart,
  Settings,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { GutIcon } from '@/components/icons';
import { Separator } from './ui/separator';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/qa', label: 'AI Q&amp;A', icon: BotMessageSquare },
  { href: '/recommendations', label: 'Recommendations', icon: Sparkles },
  { href: '/symptom-checker', label: 'Symptom Checker', icon: Stethoscope },
  { href: '/progress', label: 'Progress', icon: LineChart },
  { href: '/glossary', label: 'Glossary', icon: BookText },
  { href: '/resources', label: 'Resources', icon: Library },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <GutIcon className="w-8 h-8 text-primary" />
          <h2 className="text-xl font-bold text-primary">Gut Harmony</h2>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href}>
                <SidebarMenuButton
                  isActive={pathname === link.href}
                  tooltip={link.label}
                >
                  <link.icon className="h-5 w-5" />
                  <span>{link.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <Separator className="mb-2" />
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton>
                    <Settings className="h-5 w-5" />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
