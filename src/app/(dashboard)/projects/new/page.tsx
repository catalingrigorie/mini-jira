import { CreateProjectForm } from "@/components/projects/CreateProjectForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateProjectPage() {
    return (
        <div className="flex justify-center pt-10">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Create Project</CardTitle>
                </CardHeader>
                <CardContent>
                    <CreateProjectForm />
                </CardContent>
            </Card>
        </div>
    );
}
