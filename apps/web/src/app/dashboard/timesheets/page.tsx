"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useUser } from "@/hooks/useUser";
import TimeTracker from "@/components/time-tracking/TimeTracker";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function TimesheetsPage() {
    const { user, profile } = useUser();

    const { data: entries, isLoading } = useQuery({
        queryKey: ["time-entries", profile?.id],
        queryFn: async () => {
            if (!profile?.id) return [];
            const res = await api.get(`/time-tracking/entries?userId=${profile?.id}`);
            return res.data;
        },
        enabled: !!profile?.id,
    });

    const formatDuration = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        return `${h}h ${m}m`;
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Timesheets</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <div className="md:col-span-4">
                    <TimeTracker />
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Billable</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">Loading entries...</TableCell>
                            </TableRow>
                        ) : !entries?.length ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">No time entries found.</TableCell>
                            </TableRow>
                        ) : (
                            entries.map((entry: any) => (
                                <TableRow key={entry.id}>
                                    <TableCell>{new Date(entry.startTime).toLocaleDateString()}</TableCell>
                                    <TableCell>{entry.description || "No description"}</TableCell>
                                    <TableCell>{entry.duration ? formatDuration(entry.duration) : "Running..."}</TableCell>
                                    <TableCell>
                                        <Badge variant={entry.isBillable ? "default" : "outline"}>
                                            {entry.isBillable ? "Biillable" : "Non-billable"}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
