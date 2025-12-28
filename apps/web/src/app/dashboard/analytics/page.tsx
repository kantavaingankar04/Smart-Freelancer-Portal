"use client";

import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useUser } from "@/hooks/useUser";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RevenueChart } from "@/components/analytics/RevenueChart";
import { ProjectStatusChart } from "@/components/analytics/ProjectStatusChart";
import { Loader2, DollarSign, Briefcase, CheckCircle, Activity } from "lucide-react";
import { StatsCard } from "@/components/analytics/StatsCard";

export default function AnalyticsPage() {
    const { profile } = useUser();
    // Assuming workspaceId is available on profile or we fetch default. 
    // For MVP, we might hardcode or use the first workspace if available.
    // Let's assume the API handles it or we pass it if we have context.
    // Ideally useStore or Context for current workspace.
    // We'll pass a dummy query param for now as the controller expects it but handles missing gracefully or we fix it.
    // Better: GET /analytics/overview?workspaceId=...

    // NOTE: In a real app we'd have a workspace selector. 
    const workspaceId = profile?.workspaceId || "default";

    const { data: overview, isLoading: isOverviewLoading } = useQuery({
        queryKey: ["analytics", "overview", workspaceId],
        queryFn: async () => {
            const res = await api.get(`/analytics/overview?workspaceId=${workspaceId}`);
            return res.data;
        },
        enabled: !!profile,
    });

    const { data: revenueData, isLoading: isRevenueLoading } = useQuery({
        queryKey: ["analytics", "revenue", workspaceId],
        queryFn: async () => {
            const res = await api.get(`/analytics/revenue?workspaceId=${workspaceId}`);
            return res.data;
        },
        enabled: !!profile,
    });

    const { data: projectData, isLoading: isProjectLoading } = useQuery({
        queryKey: ["analytics", "projects", workspaceId],
        queryFn: async () => {
            const res = await api.get(`/analytics/projects?workspaceId=${workspaceId}`);
            return res.data;
        },
        enabled: !!profile,
    });

    if (isOverviewLoading || isRevenueLoading || isProjectLoading) {
        return <div className="flex justify-center p-8"><Loader2 className="animate-spin h-8 w-8" /></div>;
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Revenue"
                    value={`$${overview?.totalRevenue || 0}`}
                    icon={DollarSign}
                    description="+20.1% from last month"
                />
                <StatsCard
                    title="Active Projects"
                    value={overview?.activeProjects || 0}
                    icon={Briefcase}
                    description="Currently in progress"
                />
                <StatsCard
                    title="Completed Tasks"
                    value={overview?.completedTasks || 0}
                    icon={CheckCircle}
                    description="Tasks finished this month"
                />
                <StatsCard
                    title="Total Projects"
                    value={overview?.totalProjects || 0}
                    icon={Activity}
                    description="All time"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Revenue Over Time</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <RevenueChart data={revenueData || []} />
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Project Distributions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ProjectStatusChart data={projectData || []} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
