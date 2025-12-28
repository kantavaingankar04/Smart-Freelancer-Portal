"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Wand2 } from "lucide-react";
import api from "@/lib/api";

interface ProposalGeneratorProps {
    project: any;
}

export function ProposalGenerator({ project }: ProposalGeneratorProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [generatedProposal, setGeneratedProposal] = useState("");

    // Form state (pre-filled)
    const [clientName, setClientName] = useState(project.client?.name || "Client");
    const [description, setDescription] = useState(project.description || "");
    const [rate, setRate] = useState(project.budget ? `$${project.budget}` : "");

    const handleGenerate = async () => {
        setLoading(true);
        try {
            const res = await api.post("/ai/proposal", {
                project: {
                    title: project.title,
                    client: clientName,
                    description: description,
                    rate: rate
                }
            });
            setGeneratedProposal(res.data);
        } catch (error) {
            console.error(error);
            alert("Failed to generate proposal.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                    <Wand2 className="mr-2 h-4 w-4" />
                    AI Proposal
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Generate Proposal</DialogTitle>
                    <DialogDescription>
                        Use AI to draft a proposal based on project details.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="client" className="text-right">
                            Client
                        </Label>
                        <Input
                            id="client"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="rate" className="text-right">
                            Budget/Rate
                        </Label>
                        <Input
                            id="rate"
                            value={rate}
                            onChange={(e) => setRate(e.target.value)}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="desc">Project Description</Label>
                        <Textarea
                            id="desc"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                        />
                    </div>

                    {generatedProposal && (
                        <div className="grid gap-2">
                            <Label>Generated Proposal</Label>
                            <Textarea
                                value={generatedProposal}
                                onChange={(e) => setGeneratedProposal(e.target.value)}
                                className="min-h-[200px] font-mono text-sm"
                            />
                        </div>
                    )}
                </div>
                <DialogFooter>
                    <Button onClick={handleGenerate} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {generatedProposal ? "Regenerate" : "Generate"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
