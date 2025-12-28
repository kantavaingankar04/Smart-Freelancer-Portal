import Link from "next/link";
import {
    LayoutDashboard,
    Briefcase,
    MessageSquare,
    FileText,
    Settings,
    LogOut,
    Clock,
    BarChart,
    Users,
    Building2
} from "lucide-react";
import { cn } from "@/lib/utils";

const routes = [
    {
        label: "Overview",
        icon: LayoutDashboard,
        href: "/dashboard",
    },
    {
        label: "Projects",
        icon: Briefcase,
        href: "/dashboard/projects",
    },
    {
        label: "Clients",
        icon: Building2,
        href: "/dashboard/clients",
    },
    {
        label: "Team",
        icon: Users,
        href: "/dashboard/team",
    },
    {
        label: "Chat",
        icon: MessageSquare,
        href: "/dashboard/chat",
    },
    {
        label: "Invoices",
        icon: FileText,
        href: "/dashboard/invoices",
    },
    {
        label: "Timesheets",
        icon: Clock,
        href: "/dashboard/timesheets",
    },
    {
        label: "Analytics",
        icon: BarChart,
        href: "/dashboard/analytics",
    },
    {
        label: "Settings",
        icon: Settings,
        href: "/dashboard/settings",
    },
];

export function Sidebar({ className }: { className?: string }) {
    return (
        <div className={cn("pb-12 min-h-screen border-r bg-gray-100/40 dark:bg-gray-800/40", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Smart Freelancer
                    </h2>
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary text-muted-foreground",
                                    "hover:bg-gray-100 dark:hover:bg-gray-800"
                                )}
                            >
                                <route.icon className="h-4 w-4" />
                                {route.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
