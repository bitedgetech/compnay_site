import {
    Sidebar,
    SidebarProvider,
    SidebarTrigger,
    SidebarInset,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
  } from '@/components/ui/sidebar';
import { Home, Settings, Wand2, Newspaper } from 'lucide-react';
  
  export default function DashboardLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center gap-2 font-bold p-2">
                    <Wand2 className="h-6 w-6 text-primary" />
                    <span className="text-xl group-data-[collapsible=icon]:hidden">BitEdge</span>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard" tooltip="Home" isActive>
                            <Home />
                            <span>Home</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="#" tooltip="Projects">
                            <Wand2 />
                            <span>Projects</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="#" tooltip="Reports">
                            <Newspaper />
                            <span>Reports</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
            <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="#" tooltip="Settings">
                            <Settings />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <div className="p-4">
                <header className="flex items-center justify-between">
                    <SidebarTrigger />
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                </header>
                <main className="mt-4">
                    {children}
                </main>
            </div>
        </SidebarInset>
      </SidebarProvider>
    );
  }
  