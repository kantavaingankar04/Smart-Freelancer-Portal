"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Get token to sync with backend if needed, but for now redirect
            router.push("/dashboard");
        } catch (error: any) {
            console.error(error);
            if (error.code === 'auth/api-key-not-valid' || error.message?.includes('api-key')) {
                // FALLBACK: Use Dev Token
                localStorage.setItem("auth_token_manual", "DEV_TOKEN_123");
                alert("Development Mode: Logged in using Dev Token!");
                window.location.href = "/dashboard";
                return;
            }
            alert("Failed to login. Check credentials.");
        } finally {
            // setLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Enter your email and password to access your account.</CardDescription>
            </CardHeader>
            <form onSubmit={handleLogin}>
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
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            <Link href="#" className="text-sm underline">Forgot password?</Link>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            required
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-2">
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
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
                        Don't have an account? <Link href="/auth/register" className="underline">Sign up</Link>
                    </div>
                </CardFooter>
            </form>
        </Card>
    );
}
