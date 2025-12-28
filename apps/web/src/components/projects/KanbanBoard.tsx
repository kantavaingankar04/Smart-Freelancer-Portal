"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";

const columns = [
    { id: "TODO", title: "To Do" },
    { id: "IN_PROGRESS", title: "In Progress" },
    { id: "DONE", title: "Done" },
];

interface KanbanBoardProps {
    tasks?: any[];
}

export default function KanbanBoard({ tasks = [] }: KanbanBoardProps) {
    return (
        <div className="flex h-full gap-4 overflow-x-auto pb-4">
            {columns.map((col) => (
                <div key={col.id} className="w-[300px] min-w-[300px] flex-shrink-0 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm text-muted-foreground">{col.title}</h3>
                        <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                            {tasks.filter(t => t.status === col.id).length}
                        </span>
                    </div>

                    <div className="space-y-3">
                        {tasks
                            .filter((task) => task.status === col.id)
                            .map((task) => (
                                <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow">
                                    <CardHeader className="p-4 pb-2 space-y-0 flex flex-row items-start justify-between">
                                        <CardTitle className="text-sm font-medium leading-none">
                                            {task.title}
                                        </CardTitle>
                                        <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent className="p-4 pt-2">
                                        <div className="flex items-center justify-between mt-2">
                                            <Badge variant={task.priority === 'CRITICAL' ? 'destructive' : 'secondary'} className="text-[10px]">
                                                {task.priority}
                                            </Badge>
                                            <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[10px]">
                                                JV
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
