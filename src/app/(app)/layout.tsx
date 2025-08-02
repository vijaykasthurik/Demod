
"use client";
import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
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
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Home, PawPrint, Calendar, ShoppingCart, Dog, Stethoscope, Award, Phone, LogOut, Settings, Search, PlusCircle, Bell } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/my-pet', label: 'My Pet', icon: PawPrint },
  { href: '/daily-planner', label: 'Daily Planner', icon: Calendar },
  { href: '/store', label: 'Store', icon: ShoppingCart },
  { href: '/olx-market', label: 'Dog Market', icon: Dog },
  { href: '/grooming', label: 'Grooming', icon: Stethoscope },
  { href: '/certificates', label: 'Certificates', icon: Award },
  { href: '/contact', label: 'Contact Us', icon: Phone },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
            <div className="flex items-center gap-2">
                <PawPrint className="h-8 w-8 text-primary"/>
                <h1 className="text-xl font-bold font-headline text-foreground">Hound Hub</h1>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                     <SidebarMenuButton asChild>
                        <Link href="/">
                            <LogOut />
                            <span>Logout</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-background px-4 sticky top-0 z-30 sm:px-6">
            <div className="flex items-center gap-4">
              <div className="md:hidden">
                <SidebarTrigger />
              </div>
              <h2 className="text-lg font-semibold hidden md:block">Welcome, Pet Parent!</h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" asChild>
                <Link href="/grooming">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Book Appointment
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/store">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Go to Store
                </Link>
              </Button>
              
              <Button variant="ghost" size="icon" className="rounded-full">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar>
                      <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="user avatar" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                      <Link href="/">Logout</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 bg-secondary/50 min-h-[calc(100dvh-4rem)]">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
