'use client'

import Link from "next/link";
import { LogoWithText } from "./logo";
import { Button } from "./ui/button";
import { LifetimeDealPopup } from "./lifetime-deal-popup";

export function PublicPageLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center">
                    <div className="mr-4 flex">
                        <Link href="/" className="mr-6 flex items-center space-x-2">
                           <LogoWithText />
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="/how-it-works" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            How It Works
                        </Link>
                        <Link href="/who-needs-this" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            Who Needs This?
                        </Link>
                        <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            About
                        </Link>
                        <Link href="/what-it-means" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            What It Means
                        </Link>
                    </nav>
                    <div className="flex flex-1 items-center justify-end space-x-4">
                        <nav className="flex items-center space-x-2">
                           <Link href="/login">
                               <Button variant="ghost">Login</Button>
                           </Link>
                           <Link href="/register">
                               <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button>
                           </Link>
                        </nav>
                    </div>
                </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="py-10 bg-background text-center text-muted-foreground border-t">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
                        <div>
                            <LogoWithText />
                            <p className="mt-2 text-sm">The future of digital presence.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground mb-2">Company</h4>
                            <ul className="space-y-2">
                                <li><Link href="/about" className="hover:text-foreground transition">About Us</Link></li>
                                <li><Link href="/#pricing" className="hover:text-foreground transition">Pricing</Link></li>
                                <li><Link href="/dashboard" className="hover:text-foreground transition">Dashboard</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-foreground mb-2">Resources</h4>
                            <ul className="space-y-2">
                                <li><Link href="/how-it-works" className="hover:text-foreground transition">How It Works</Link></li>
                                <li><Link href="/who-needs-this" className="hover:text-foreground transition">Who Needs This?</Link></li>
                                <li><Link href="/what-it-means" className="hover:text-foreground transition">What It All Means</Link></li>
                                <li><Link href="/symbi" className="hover:text-foreground transition">Learning Center</Link></li>
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-foreground mb-2">Legal</h4>
                            <ul className="space-y-2">
                                <li><Link href="/legal/terms" className="hover:text-foreground transition">Terms & Conditions</Link></li>
                                <li><Link href="/legal/privacy" className="hover:text-foreground transition">Privacy Policy</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 border-t pt-8">
                        <p>© {new Date().getFullYear()} Symbi. All rights reserved.</p>
                    </div>
                </div>
            </footer>
            <LifetimeDealPopup />
        </div>
    );
}
