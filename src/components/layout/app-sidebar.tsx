import Link from 'next/link';
import { LayoutDashboard, Bell, Thermometer } from 'lucide-react';
import { Logo } from '@/components/icons';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export function AppSidebar() {
  return (
    <Sidebar className="group-data-[variant=inset]:border-r">
      <SidebarHeader>
        <div className="flex items-center gap-3 p-2 group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:justify-center">
          <Logo className="size-8 shrink-0" />
          <div className="flex flex-col gap-0.5 group-data-[collapsible=icon]:hidden">
            <h1 className="font-headline text-lg font-semibold">CemenTAI</h1>
            <p className="text-xs text-muted-foreground">Prototype</p>
          </div>
        </div>
      </SidebarHeader>
      <Separator className="group-data-[collapsible=icon]:hidden"/>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive tooltip="Dashboard">
              <Link href="/">
                <LayoutDashboard />
                Dashboard
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Alerts">
              <Link href="#">
                <Bell />
                Alerts
                <SidebarMenuBadge>3</SidebarMenuBadge>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Sensors">
              <Link href="#">
                <Thermometer />
                Sensors
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
