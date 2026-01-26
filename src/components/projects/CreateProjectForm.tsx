"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createProject } from "@/app/actions";
import { toast } from "sonner";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Define the initial state type
const initialState = {
    message: "",
    success: false,
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button disabled={pending}>
            {pending ? "Creating..." : "Create"}
        </Button>
    );
}

export function CreateProjectForm() {
    const router = useRouter();

    // We need to wrap the server action to match the signature expected by useActionState
    // or modify the server action. Let's keep the server action valid for direct calls too.
    // The server action currently returns { success: boolean }. useActionState expects (state, payload) => newState.

    const formAction = async (prevState: any, formData: FormData) => {
        const name = formData.get("name") as string;
        console.log("Submitting form with name:", name);
        if (!name) return { success: false, message: "Name is required" };

        try {
            const result = await createProject(name);
            console.log("createProject result:", result);
            return result || { success: true };
        } catch (e) {
            console.error("createProject failed:", e);
            return { success: false, message: "Failed to create project" };
        }
    };

    const [state, action] = useActionState(formAction, initialState);

    useEffect(() => {
        if (state.success) {
            toast.success("Project created!");
            // If no custom success handler (like closing modal), go to list or close modal
            // In intercepting route context, router.back() closes the modal.
            // In full page context, router.back() might go back to list (or wherever they came from).
            // Let's try router.back() as default for standard "Create" flow.
            router.back();
        } else if (state.message) {
            toast.error(state.message);
        }
    }, [state, router]);

    return (
        <form action={action} className="space-y-4">
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                    Project Name
                </label>
                <Input
                    id="name"
                    name="name"
                    placeholder="e.g. Mobile app"
                    required
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="secondary" type="button" onClick={() => router.back()}>
                    Cancel
                </Button>
                <SubmitButton />
            </div>
        </form>
    );
}
