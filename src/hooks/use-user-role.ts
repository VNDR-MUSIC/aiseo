
'use client'

import { useMemo } from 'react';
import { doc } from 'firebase/firestore';
import { useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';

type UserProfile = {
    role: string;
}

export function useUserRole() {
    const { user, isUserLoading: isUserHookLoading } = useUser();
    const firestore = useFirestore();

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        // The user's profile is stored in the 'users' collection with their UID as the document ID.
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userProfile, isLoading: isDocLoading, error } = useDoc<UserProfile>(userDocRef);

    // The role is derived from the fetched user profile.
    const role = useMemo(() => userProfile?.role, [userProfile]);

    // The overall loading state depends on both the user auth state and the document fetch state.
    const isLoading = isUserHookLoading || (!!user && isDocLoading);

    return { role, isLoading, error };
}
