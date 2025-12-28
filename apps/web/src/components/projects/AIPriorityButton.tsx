"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import api from "@/lib/api";
// import { useToast } from "@/hooks/use-toast";

interface AIPriorityButtonProps {
    tasks: any[];
    onPrioritized: (prioritizedTasks: any[]) => void;
}

export function AIPriorityButton({ tasks, onPrioritized }: AIPriorityButtonProps) {
    const [loading, setLoading] = useState(false);
    // const { toast } = useToast();

    const handlePrioritize = async () => {
        if (!tasks.length) return;
        setLoading(true);
        try {
            const res = await api.post("/ai/prioritize", { tasks });
            // res.data should be the array of tasks with priorityScore
            // Merge back with original tasks if needed, or replace. 
            // The service returns minimal { id, priorityScore, reasoning }.
            // We need to merge this back into full task objects.

            const prioritizedMap = new Map<string, any>(res.data.map((t: any) => [t.id, t]));

            const newTasks = tasks.map(t => {
                const p = prioritizedMap.get(t.id);
                return p ? { ...t, priorityScore: p.priorityScore, aiReasoning: p.reasoning } : t;
            }).sort((a, b) => (b.priorityScore || 0) - (a.priorityScore || 0));

            onPrioritized(newTasks);
            alert("AI Prioritization Complete: Tasks have been sorted by priority.");
        } catch (error) {
            console.error(error);
            alert("Failed to prioritize tasks.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Button
            onClick={handlePrioritize}
            disabled={loading || tasks.length === 0}
            variant="outline"
            className="gap-2 border-violet-500 text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-950"
        >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            AI Prioritize
        </Button>
    );
}
