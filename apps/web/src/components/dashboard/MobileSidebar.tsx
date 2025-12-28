"use client";

import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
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
import { useState } from "react";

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

export function MobileSidebar() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
                <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Smart Freelancer
                    </h2>
                    <div className="space-y-1 mt-4">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                onClick={() => setOpen(false)}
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
            </SheetContent>
        </Sheet>
    );
}
