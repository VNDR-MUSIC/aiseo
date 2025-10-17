'use client'

import { useMemo, useState } from 'react';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Loader2, Inbox } from 'lucide-react';
import { markdown } from 'markdown';

type Content = {
    id: string;
    title: string;
    body: string;
    createdAt: {
        seconds: number;
        nanoseconds: number;
    } | null;
}

export function SavedContentList() {
    const { user } = useUser();
    const firestore = useFirestore();

    const contentQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(
            collection(firestore, 'content'),
            where('userId', '==', user.uid),
            orderBy('createdAt', 'desc')
        );
    }, [firestore, user]);

    const { data: content, isLoading, error } = useCollection<Content>(contentQuery);
    
    if (isLoading) {
        return (
            <Card className="flex h-[50vh] items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-accent" />
            </Card>
        )
    }

    if (error) {
        return (
            <Card className="flex h-[50vh] flex-col items-center justify-center text-center">
                <CardHeader>
                    <CardTitle className="text-destructive">Error Loading Content</CardTitle>
                    <CardDescription>{error.message}</CardDescription>
                </CardHeader>
            </Card>
        );
    }
    
    if (!content || content.length === 0) {
        return (
             <Card className="flex h-[50vh] flex-col items-center justify-center text-center">
                <CardHeader>
                     <div className="mx-auto bg-primary/20 p-4 rounded-full mb-4">
                        <Inbox className="size-12 text-accent" />
                    </div>
                    <CardTitle className="font-headline">No Content Yet</CardTitle>
                    <CardDescription>
                        Your generated blog posts will appear here once you create them.
                    </CardDescription>
                </CardHeader>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Your Generated Content</CardTitle>
                <CardDescription>
                    Here are the blog posts you've created with the AI.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full">
                    {content.map((item) => (
                        <AccordionItem value={item.id} key={item.id}>
                            <AccordionTrigger className="font-headline text-accent hover:no-underline">
                                <div className="text-left">
                                    <span>{item.title}</span>
                                     <p className="text-xs text-muted-foreground font-body font-normal">
                                        {item.createdAt ? new Date(item.createdAt.seconds * 1000).toLocaleString() : 'Date unavailable'}
                                    </p>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="prose prose-invert max-w-none font-body rounded-md border bg-secondary/50 p-4" dangerouslySetInnerHTML={{ __html: markdown.toHTML(item.body) }} />
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}
