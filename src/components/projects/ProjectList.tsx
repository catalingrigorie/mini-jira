"use client";

import { useOptimistic, useTransition } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";
import { Project } from "@/lib/db";
import { deleteProject } from "@/app/actions";

export function ProjectList({ initialProjects }: { initialProjects: Project[] }) {

    const [optimisticProjects, setOptimisticProjects] = useOptimistic(
        initialProjects,
        (state, action: { type: "delete"; payload: number }) => {
            if (action.type === "delete") {
                return state.filter(p => p.id !== action.payload);
            }
            return state;
        }
    );

    const [isPending, startTransition] = useTransition();

    const handleDeleteProject = (id: number) => {
        startTransition(async () => {
            setOptimisticProjects({ type: "delete", payload: id });
            await deleteProject(id);
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
                <Button asChild>
                    <Link href="/projects/new">Create Project</Link>
                </Button>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-base">All projects</CardTitle>
                </CardHeader>
                <CardContent>
                    {optimisticProjects.length === 0 ? (
                        <div className="text-sm text-muted-foreground">No projects yet.</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead className="w-0 text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {optimisticProjects.map((p) => (
                                    <TableRow key={p.id}>
                                        <TableCell className="font-medium">
                                            <Link className="hover:underline" href={`/projects/${p.id}`}>
                                                {p.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDeleteProject(p.id)}
                                                aria-label={`Delete ${p.name}`}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
