"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Play, Square } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { useUser } from "@/hooks/useUser";

export default function TimeTracker() {
    const { user, profile } = useUser();
    const queryClient = useQueryClient();
    const [description, setDescription] = useState("");
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [startTime, setStartTime] = useState<Date | null>(null);

    // TODO: Fetch active timer from backend on mount

    const startMutation = useMutation({
        mutationFn: async () => {
            await api.post("/time-tracking/start", {
                userId: profile?.id,
                description,
                taskId: undefined, // Could bind to a task selector
            });
        },
        onSuccess: () => {
            setIsTimerRunning(true);
            setStartTime(new Date());
        },
    });

    const stopMutation = useMutation({
        mutationFn: async () => {
            await api.post("/time-tracking/stop", {
                userId: profile?.id,
            });
        },
        onSuccess: () => {
            setIsTimerRunning(false);
            setStartTime(null);
            setDescription("");
            queryClient.invalidateQueries({ queryKey: ["time-entries"] });
        },
    });

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Time Tracker</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center space-x-2">
                    <Input
                        placeholder="What are you working on?"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={isTimerRunning}
                        className="flex-1"
                    />
                    {isTimerRunning ? (
                        <Button
                            size="icon"
                            variant="destructive"
                            onClick={() => stopMutation.mutate()}
                            disabled={stopMutation.isPending}
                        >
                            <Square className="h-4 w-4" />
                        </Button>
                    ) : (
                        <Button
                            size="icon"
                            onClick={() => startMutation.mutate()}
                            disabled={startMutation.isPending}
                        >
                            <Play className="h-4 w-4" />
                        </Button>
                    )}
                </div>
                {isTimerRunning && startTime && (
                    <p className="mt-2 text-xs text-muted-foreground animate-pulse">
                        Tracking time...
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
