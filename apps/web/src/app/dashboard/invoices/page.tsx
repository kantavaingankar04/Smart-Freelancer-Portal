"use client";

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
import { Plus, Download } from "lucide-react";

const invoices = [
    {
        id: "INV-001",
        client: "Acme Corp",
        amount: "$2,500.00",
        status: "PAID",
        date: "2024-01-15",
    },
    {
        id: "INV-002",
        client: "Startup Inc",
        amount: "$1,200.00",
        status: "PENDING",
        date: "2024-02-01",
    },
    {
        id: "INV-003",
        client: "Local Biz",
        amount: "$800.00",
        status: "OVERDUE",
        date: "2024-01-20",
    },
];

export default function InvoicesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Invoices</h2>
                    <p className="text-muted-foreground">
                        View and manage your invoices and payments.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Create Invoice
                </Button>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead>Client</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell>{invoice.client}</TableCell>
                                <TableCell>{invoice.amount}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        invoice.status === "PAID" ? "default" :
                                            invoice.status === "PENDING" ? "secondary" : "destructive"
                                    }>
                                        {invoice.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{invoice.date}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
