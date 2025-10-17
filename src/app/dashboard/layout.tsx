"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  Lightbulb,
  PenSquare,
  FileText,
  BookOpen,
  LogOut,
  Settings,
  User,
  HelpCircle,
  Building,
  HardHat,
} from "lucide-react"
import { Logo, LogoWithText } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const userAvatar = PlaceHolderImages.find(p => p.id === "user-avatar");

const user = {
  name: "Admin User",
  email: "admin@symbi.ai",
  avatar: userAvatar?.imageUrl || "",
  role: "admin",
}

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", role: "admin" },
  { href: "/dashboard/predictive-insights", icon: Lightbulb, label: "Predictive Insights", role: "admin" },
  { href: "/dashboard/content-generation", icon: PenSquare, label: "Content Generation", role: "content reviewer" },
  { href: "/dashboard/reports", icon: FileText, label: "Reports", role: "client manager" },
  { href: "/dashboard/legal", icon: BookOpen, label: "Legal Docs", role: "admin" },
];

const secondaryNavItems = [
    { href: "/how-it-works", icon: HardHat, label: "How It Works" },
    { href: "/about", icon: Building, label: "About Us" },
    { href: "/what-it-means", icon: HelpCircle, label: "What It Means" },
]

const userRoles: Record<string, string[]> = {
    'admin': ['admin', 'content reviewer', 'client manager', 'moderator'],
    'moderator': ['moderator', 'content reviewer', 'client manager'],
    'client manager': ['client manager'],
    'content reviewer': ['content reviewer'],
}

function hasAccess(itemRole: string, userRole: string): boolean {
    const allowedRoles = userRoles[userRole] || [];
    return allowedRoles.includes(itemRole);
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" side="left" variant="sidebar">
        <SidebarHeader className="items-center justify-center gap-2 p-4 group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:p-2">
            <div className="group-data-[collapsible=icon]:hidden flex">
                <LogoWithText />
            </div>
            <div className="hidden group-data-[collapsible=icon]:flex">
                <Logo />
            </div>
            <SidebarTrigger className="absolute right-2 top-3 group-data-[collapsible=icon]:hidden" />
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            {navItems.filter(item => hasAccess(item.role, user.role)).map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={{
                    children: item.label,
                    className: "bg-card border-border shadow-lg",
                  }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarMenu className="mt-auto">
             {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={{
                        children: item.label,
                        className: "bg-card border-border shadow-lg",
                    }}
                    >
                    <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                    </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-auto w-full justify-start gap-2 p-2 text-left group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0 group-data-[collapsible=icon]:size-10">
                    <Avatar className="size-8">
                        {user.avatar && <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person portrait" />}
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col group-data-[collapsible=icon]:hidden">
                        <span className="text-sm font-medium text-foreground">{user.name}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="start" className="w-56">
                <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem><User className="mr-2" /><span>Profile</span></DropdownMenuItem>
                <DropdownMenuItem><Settings className="mr-2" /><span>Settings</span></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <Link href="/login" className="flex items-center w-full">
                        <LogOut className="mr-2" />
                        <span>Log out</span>
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
           </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-transparent max-h-screen overflow-auto">
        <div className="p-4 sm:p-6 lg:p-8">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
