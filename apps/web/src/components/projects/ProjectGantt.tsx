"use client";

import { useState } from "react";
import { Gantt, Task as GanttTask, ViewMode } from "gantt-task-react";
import "gantt-task-react/dist/index.css";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ProjectGanttProps {
    tasks: any[];
}

export default function ProjectGantt({ tasks }: ProjectGanttProps) {
    const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Day);

    const ganttTasks: GanttTask[] = tasks
        .filter((task) => task.startDate && task.dueDate)
        .map((task) => ({
            start: new Date(task.startDate!),
            end: new Date(task.dueDate!),
            name: task.title,
            id: task.id,
            type: "task",
            progress: task.status === "DONE" ? 100 : task.status === "IN_PROGRESS" ? 50 : 0,
            isDisabled: true,
            styles: { progressColor: "#3b82f6", progressSelectedColor: "#2563eb" },
        }));

    if (ganttTasks.length === 0) {
        return (
            <Card>
                <CardContent className="p-6 text-center text-muted-foreground">
                    No tasks with both Start Date and Due Date found for Gantt view.
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Select
                    value={viewMode}
                    onValueChange={(v) => setViewMode(v as ViewMode)}
                >
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="View Mode" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value={ViewMode.Day}>Day</SelectItem>
                        <SelectItem value={ViewMode.Week}>Week</SelectItem>
                        <SelectItem value={ViewMode.Month}>Month</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="overflow-x-auto rounded-md border bg-white p-2 dark:bg-gray-900">
                <Gantt
                    tasks={ganttTasks}
                    viewMode={viewMode}
                    columnWidth={60}
                    listCellWidth="" // Hide list column for cleaner look if desired
                />
            </div>
        </div>
    );
}
