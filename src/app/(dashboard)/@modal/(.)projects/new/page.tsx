import { Modal } from "@/components/Modal";
import { CreateProjectForm } from "@/components/projects/CreateProjectForm";

export default function CreateProjectModal() {
    return (
        <Modal title="Create Project">
            <CreateProjectForm />
        </Modal>
    );
}
