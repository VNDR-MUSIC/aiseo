'use client'

import { useMemo } from 'react';
import { collection, limit, query } from 'firebase/firestore';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';

type BrandProfile = {
    id: string;
    companyName: string;
    missionStatement?: string;
    brandVoice?: string;
    targetAudience?: string;
    keyProducts?: string;
}

// This hook fetches the single brand profile for the current user.
// Since we are enforcing a single profile per user, we query the collection and limit to 1.
export function useBrandProfile() {
    const { user } = useUser();
    const firestore = useFirestore();

    const profileQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        // Query the brandProfile subcollection and get the first document.
        return query(collection(firestore, 'users', user.uid, 'brandProfile'), limit(1));
    }, [firestore, user]);

    const { data: profiles, isLoading, error } = useCollection<BrandProfile>(profileQuery);

    // The profile is the first (and only) item in the array, or null if it doesn't exist.
    const profile = useMemo(() => (profiles && profiles.length > 0 ? profiles[0] : null), [profiles]);

    return { profile, isLoading, error };
}

    