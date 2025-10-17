'use client'

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Rocket, Zap } from 'lucide-react';
import Link from 'next/link';

export function LifetimeDealPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [timeLeft, setTimeLeft] = useState(24 * 60 * 60); // 24 hours in seconds

    useEffect(() => {
        const hasSeenPopup = localStorage.getItem('hasSeenLTDPopup');
        // Randomly decide to show the popup, e.g., 25% chance, but only if not seen before
        if (!hasSeenPopup && Math.random() < 0.25) {
            setIsOpen(true);
            localStorage.setItem('hasSeenLTDPopup', 'true');
        }
    }, []);

    useEffect(() => {
        if (isOpen) {
            const timer = setInterval(() => {
                setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [isOpen]);

    const formatTime = (sec: number) => {
        const h = Math.floor(sec / 3600).toString().padStart(2, '0');
        const m = Math.floor((sec % 3600) / 60).toString().padStart(2, '0');
        const s = (sec % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-md bg-gradient-to-br from-card via-accent/10 to-secondary text-foreground border-accent shadow-2xl shadow-accent/20">
                <DialogHeader>
                    <div className="flex justify-center items-center mb-4">
                        <Rocket className="w-12 h-12 text-accent animate-pulse" />
                    </div>
                    <DialogTitle className="font-headline text-center text-3xl text-accent">Limited Time: Lifetime Deal!</DialogTitle>
                    <DialogDescription className="text-center text-muted-foreground text-lg">
                        Become a founding member and get lifetime access to Symbi AI for a one-time payment.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center gap-4 py-4">
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground">This offer expires in:</p>
                        <div className="font-mono text-4xl font-bold text-foreground">
                            {formatTime(timeLeft)}
                        </div>
                    </div>
                    <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground">$499</p>
                    <p className="text-muted-foreground line-through">Normally $1,499/year</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Link href="/register?plan=ltd" className="w-full">
                         <Button type="button" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                            <Zap className="mr-2" />
                            Claim My Lifetime Deal
                        </Button>
                    </Link>
                    <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>
                        Maybe later
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
