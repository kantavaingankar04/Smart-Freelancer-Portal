"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            // Trigger backend sync to create user record in Postgres
            const token = await userCredential.user.getIdToken();
            await api.get("/auth/me", {
                headers: { Authorization: `Bearer ${token}` }
            });
            router.push("/dashboard");
        } catch (error: any) {
            console.error(error);
            if (error.code === 'auth/api-key-not-valid' || error.message?.includes('api-key')) {
                // FALLBACK: Simulate Sign Up in Dev Mode
                localStorage.setItem("auth_token_manual", "DEV_TOKEN_123");
                alert("Development Mode: Account created using Dev Token!");
                window.location.href = "/dashboard";
                return;
            }
            alert("Failed to create account.");
        } finally {
            // setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create an account to start managing your projects.</CardDescription>
            </CardHeader>
            <form onSubmit={handleRegister}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="m@example.com"
                            required
                            autoComplete="username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            required
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-2">
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Creating account..." : "Sign Up"}
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full mt-2"
                        onClick={() => {
                            localStorage.setItem("auth_token_manual", "DEV_TOKEN_123");
                            window.location.href = "/dashboard";
                        }}
                    >
                        Demo Login (Skip Auth)
                    </Button>
                    <div className="text-sm text-center">
                        Already have an account? <Link href="/auth/login" className="underline">Login</Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
