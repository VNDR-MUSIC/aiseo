
'use client'

import { useUser } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

export default function IntegrationsPage() {
  const { user } = useUser();
  const { toast } = useToast();

  if (!user) {
    return null; // Or a loading state
  }

  const embedCode = `
<!-- Symbi AI Tracking Snippet -->
<script>
  (function(s, y, m, b, i) {
    s['SymbiObject'] = i;
    s[i] = s[i] || function() {
      (s[i].q = s[i].q || []).push(arguments)
    };
    s[i].l = 1 * new Date();
    var a = y.createElement(m),
        g = y.getElementsByTagName(m)[0];
    a.async = 1;
    a.src = b;
    g.parentNode.insertBefore(a, g)
  })(window, document, 'script', 'https://cdn.symbi-ai.com/tracker.js', 'symbi');

  symbi('init', '${user.uid}');
  symbi('pageview');
</script>
<!-- End Symbi AI Tracking Snippet -->
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    toast({
      title: 'Copied to Clipboard!',
      description: 'The tracking snippet has been copied.',
    });
  };

  return (
    <div className="grid gap-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Integrations</h1>
        <p className="text-muted-foreground">
          Integrate Symbi AI with your website to start the data ingestion and analysis process.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Your Tracking Snippet</CardTitle>
          <CardDescription>
            Copy and paste this snippet into the `<head>` section of your website's HTML. This will allow Symbi to analyze your site structure and content.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
            <div>
                <Label className="mb-2 block">Embed Code</Label>
                <pre className="p-4 rounded-md bg-secondary/50 text-sm overflow-x-auto">
                    <code>
                        {embedCode}
                    </code>
                </pre>
            </div>
            <Button onClick={handleCopy} className="w-fit bg-accent hover:bg-accent/90 text-accent-foreground">
                <Copy className="mr-2 h-4 w-4" />
                Copy Code
            </Button>
        </CardContent>
      </Card>

      <Card className="border-dashed">
          <CardHeader>
              <CardTitle className="font-headline text-accent">What This Does</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
              <p>
                  This script is the first step in creating your brand's unique "DNA". It allows our system to perform a comprehensive analysis of your existing digital assets—your website content, structure, and metadata.
              </p>
              <p>
                  It does <strong className="text-foreground">not</strong> collect any personal information from your visitors. Its sole purpose is to understand your brand's voice, key offerings, and current market positioning to provide the best possible AI optimizations.
              </p>
          </CardContent>
      </Card>
    </div>
  );
}
