"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, MoreHorizontal, Plus } from "lucide-react";
import KanbanBoard from "@/components/projects/KanbanBoard";
import ProjectGantt from "@/components/projects/ProjectGantt";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

import { AIPriorityButton } from "@/components/projects/AIPriorityButton";
import { ProposalGenerator } from "@/components/projects/ProposalGenerator";
import { useState, useEffect } from "react";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
    const { data: project, isLoading } = useQuery({
        queryKey: ["project", params.id],
        queryFn: async () => {
            const res = await api.get(`/projects/${params.id}`);
            return res.data;
        }
    });

    const [tasks, setTasks] = useState<any[]>([]);

    useEffect(() => {
        if (project?.tasks) {
            setTasks(project.tasks);
        }
    }, [project]);

    if (isLoading) return <div className="p-8 text-center">Loading project...</div>;
    if (!project) return <div className="p-8 text-center text-red-500">Project not found</div>;

    return (
        <div className="flex h-full flex-col space-y-6">
            <div className="flex items-center justify-between border-b pb-4">
                <div className="space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight">{project.title}</h2>
                    <div className="flex items-center text-sm text-muted-foreground">
                        <span className="mr-2">{project.client?.name || "No Client"}</span>
                        {project.deadline && (
                            <>
                                <span className="mx-2">•</span>
                                <CalendarIcon className="mr-1 h-3 w-3" /> Due {new Date(project.deadline).toLocaleDateString()}
                            </>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <ProposalGenerator project={project} />
                    <AIPriorityButton tasks={tasks} onPrioritized={setTasks} />
                    <Button variant="outline" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                    <Button size="sm">
                        <Plus className="mr-2 h-4 w-4" /> Add Task
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="board" className="flex-1 space-y-4">
                <div className="flex items-center justify-between">
                    <TabsList>
                        <TabsTrigger value="board">Board</TabsTrigger>
                        <TabsTrigger value="gantt">Gantt</TabsTrigger>
                        <TabsTrigger value="list">List</TabsTrigger>
                        <TabsTrigger value="files">Files</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="board" className="h-full">
                    <KanbanBoard tasks={tasks} />
                </TabsContent>
                <TabsContent value="gantt" className="h-full">
                    <ProjectGantt tasks={tasks} />
                </TabsContent>
                <TabsContent value="list">
                    <div className="flex items-center justify-center p-8 text-muted-foreground">
                        List view coming soon...
                    </div>
                </TabsContent>
                <TabsContent value="files">
                    <div className="flex items-center justify-center p-8 text-muted-foreground">
                        Files view coming soon...
                    </div>
                </TabsContent>
                <TabsContent value="settings">
                    <div className="flex items-center justify-center p-8 text-muted-foreground">
                        Project settings coming soon...
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
