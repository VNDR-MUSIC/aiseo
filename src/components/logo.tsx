import { Rocket } from 'lucide-react';
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center bg-card p-2 rounded-lg border">
         <Rocket className="w-5 h-5 text-accent" />
    </div>
  );
}

export function LogoWithText(props: {className?: string}) {
  return (
    <div className={`flex items-center gap-2 ${props.className}`}>
        <div className="p-2 bg-primary/20 rounded-lg">
             <Rocket className="w-5 h-5 text-accent" />
        </div>
        <span className="font-headline text-lg font-bold text-foreground">Symbi AI</span>
    </div>
  );
}
