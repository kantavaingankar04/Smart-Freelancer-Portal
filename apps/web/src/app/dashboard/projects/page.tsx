"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import { useUser } from "@/hooks/useUser";

export default function ProjectsPage() {
    const { user } = useUser();

    // 1. Fetch User's Workspaces
    const { data: workspaces, isLoading: loadingWorkspaces } = useQuery({
        queryKey: ["workspaces"],
        queryFn: async () => {
            const res = await api.get("/workspaces");
            return res.data;
        },
        enabled: !!user,
    });

    const activeWorkspaceId = workspaces?.[0]?.id;

    // 2. Fetch Projects for Workspace
    const { data: projects, isLoading: loadingProjects } = useQuery({
        queryKey: ["projects", activeWorkspaceId],
        queryFn: async () => {
            const res = await api.get(`/projects?workspaceId=${activeWorkspaceId}`);
            return res.data;
        },
        enabled: !!activeWorkspaceId,
    });

    const isLoading = loadingWorkspaces || loadingProjects;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
                    <p className="text-muted-foreground">
                        Manage your ongoing and past projects.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> New Project
                </Button>
            </div>

            <div className="rounded-md border">
                {isLoading ? (
                    <div className="p-8 text-center text-muted-foreground">Loading projects...</div>
                ) : !projects?.length ? (
                    <div className="p-8 text-center text-muted-foreground">No projects found. Create one to get started.</div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Project Name</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Deadline</TableHead>
                                <TableHead className="text-right">Budget</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projects.map((project: any) => (
                                <TableRow key={project.id}>
                                    <TableCell className="font-medium">
                                        <Link href={`/dashboard/projects/${project.id}`} className="hover:underline">
                                            {project.title}
                                        </Link>
                                    </TableCell>
                                    <TableCell>{project.client?.name || "N/A"}</TableCell>
                                    <TableCell>
                                        <Badge variant={project.status === "ACTIVE" ? "default" : "secondary"}>
                                            {project.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {project.deadline
                                            ? new Date(project.deadline).toLocaleDateString()
                                            : project.endDate
                                                ? new Date(project.endDate).toLocaleDateString()
                                                : "N/A"}
                                    </TableCell>
                                    <TableCell className="text-right">{project.budget ? `$${project.budget}` : "N/A"}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/dashboard/projects/${project.id}`}>View</Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>
        </div>
    );
}
