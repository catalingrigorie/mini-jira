import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Loading() {
    return (
        <section className="flex flex-1 flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <Skeleton className="h-8 w-32" />
                    <Skeleton className="mt-2 h-4 w-48" />
                </div>
                <Skeleton className="h-10 w-28" />
            </div>

            <div className="grid flex-1 gap-4 md:grid-cols-3">
                {(["todo", "in-progress", "done"] as const).map((status) => {
                    const label = status.replace("-", " ");
                    return (
                        <Card key={status} className="flex h-full flex-col bg-muted/30">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center justify-between text-sm font-semibold capitalize">
                                    <span>{label}</span>
                                    <Badge variant="secondary">
                                        <span className="opacity-0">0</span>
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-2 overflow-auto">
                                <Skeleton className="h-24 w-full" />
                                <Skeleton className="h-24 w-full" />
                                <Skeleton className="h-24 w-full" />
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
