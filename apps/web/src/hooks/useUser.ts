"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { User } from "firebase/auth";

export function useUser() {
    const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((user) => {
            setFirebaseUser(user);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const { data: profile, isLoading: isProfileLoading } = useQuery({
        queryKey: ["user", firebaseUser?.uid],
        queryFn: async () => {
            if (!firebaseUser) return null;
            const res = await api.get("/auth/me");
            return res.data;
        },
        enabled: !!firebaseUser,
    });

    return {
        user: firebaseUser,
        profile,
        isLoading: loading || isProfileLoading,
        isAuthenticated: !!firebaseUser,
    };
}
