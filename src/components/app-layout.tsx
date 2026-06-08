
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, History, LayoutDashboard, PlusCircle, Building2, Users, Droplets, Info } from 'lucide-react';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { Button } from './ui/button';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();
  const db = useFirestore();

  const userRef = useMemoFirebase(() => (db && user ? doc(db, 'users', user.uid) : null), [db, user]);
  const { data: profile } = useDoc(userRef);

  const isBankAdminRole = profile?.role === 'bank_admin';

  const userMenuItems = [
    { label: 'Community Feed', icon: Users, href: '/home' },
    { label: 'Certified Banks', icon: Building2, href: '/banks' },
    { label: 'Impact History', icon: History, href: '/history' },
    { label: 'App Settings', icon: Settings, href: '/settings' },
    { label: 'About LifeLine', icon: Info, href: '/about' },
  ];

  const bankMenuItems = [
    { label: 'Growth Dashboard', icon: LayoutDashboard, href: '/bank/dashboard' },
    { label: 'Inventory Stock', icon: Droplets, href: '/bank/stock' },
    { label: 'Institution Profile', icon: Settings, href: '/onboarding' },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="p-2">
          <SidebarHeader>
            <div className="flex items-center gap-2 py-4 px-2">
              <Link href={isBankAdminRole ? "/bank/dashboard" : "/home"} className="flex items-center gap-2 group relative perspective-[1000px]">
                <div className="text-[2.5rem] leading-none interactive-3d-logo select-none drop-shadow-xl" role="img" aria-label="Anatomical Human Heart">🫀</div>
                <span className="font-headline text-2xl font-black tracking-tight group-hover:text-primary transition-colors duration-300">LifeLine</span>
              </Link>
            </div>
          </SidebarHeader>

          {isBankAdminRole ? (
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 font-bold text-primary uppercase text-[10px] tracking-widest">Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {bankMenuItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild tooltip={item.label} isActive={pathname === item.href} className="h-12 mb-1 group">
                        <Link href={item.href} className="flex items-center gap-3 w-full">
                          <div className={`p-2 rounded-xl transition-all duration-500 flex-shrink-0 ${
                            pathname === item.href 
                              ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110 rotate-3" 
                              : "bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary group-hover:scale-110 group-hover:-rotate-6"
                          }`}>
                            <item.icon className="size-4" />
                          </div>
                          <span className={`font-medium transition-all duration-300 ${
                            pathname === item.href 
                              ? "text-primary font-bold translate-x-1" 
                              : "group-hover:translate-x-2 group-hover:text-foreground"
                          }`}>
                            {item.label}
                          </span>
                          {pathname === item.href && (
                            <div className="ml-auto w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ) : (
            <SidebarGroup>
              <SidebarGroupLabel className="px-2 font-bold text-primary uppercase text-[10px] tracking-widest">Community</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {userMenuItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild tooltip={item.label} isActive={pathname === item.href} className="h-12 mb-1 group">
                        <Link href={item.href} className="flex items-center gap-3 w-full">
                          <div className={`p-2 rounded-xl transition-all duration-500 flex-shrink-0 ${
                            pathname === item.href 
                              ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110 rotate-3" 
                              : "bg-muted/50 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary group-hover:scale-110 group-hover:-rotate-6"
                          }`}>
                            <item.icon className="size-4" />
                          </div>
                          <span className={`font-medium transition-all duration-300 ${
                            pathname === item.href 
                              ? "text-primary font-bold translate-x-1" 
                              : "group-hover:translate-x-2 group-hover:text-foreground"
                          }`}>
                            {item.label}
                          </span>
                          {pathname === item.href && (
                            <div className="ml-auto w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]" />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="lg:hidden" />
          <div className="ml-auto flex items-center gap-4">
            {!isBankAdminRole && (
              <Button asChild className="font-bold shadow-md rounded-full bg-accent text-accent-foreground px-6">
                <Link href="/request" className="flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Request Blood
                </Link>
              </Button>
            )}
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-auto bg-background/50">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
