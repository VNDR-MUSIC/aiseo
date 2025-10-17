import type {Metadata, Viewport} from 'next';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import { Roboto, Open_Sans, Source_Code_Pro } from 'next/font/google';
import { cn } from '@/lib/utils';
import './globals.css';

const fontRoboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-headline',
});

const fontOpenSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-body',
});

const fontSourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-code',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Symbi AI Ranking',
    default: 'Symbi AI Ranking - Dominate AI Search',
  },
  description: 'Symbi is the first platform designed to get your business seen, understood, and chosen by AI. We optimize your digital presence for the new era of AI-driven search, ensuring you are not just visible, but the preferred choice.',
  keywords: ['AI Optimization', 'AGO', 'AI Search', 'SEO', 'GEO', 'Predictive Analytics', 'Brand Visibility'],
  authors: [{ name: 'Symbi AI' }],
  openGraph: {
    title: 'Symbi AI Ranking',
    description: 'Ensure your brand is seen and recommended in the new age of AI-driven search.',
    url: 'https://symbi-ai.com', // Replace with your actual domain
    siteName: 'Symbi AI Ranking',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Symbi AI Ranking - Dominate AI Search',
    description: 'From invisible to indispensable. Optimize your brand for the AI revolution.',
    // creator: '@symbi_ai', // Replace with your Twitter handle
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
  ],
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn(
        "font-body antialiased",
        fontRoboto.variable,
        fontOpenSans.variable,
        fontSourceCodePro.variable
      )}>
        <FirebaseClientProvider>
          <FirebaseErrorListener />
          {children}
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
