export type Project = {
    id: number;
    name: string;
};

export type TaskStatus = "todo" | "in-progress" | "done";

export type Task = {
    id: number;
    projectId: number;
    title: string;
    status: TaskStatus;
};

// Global augmentation for development persistence
declare global {
    var prisma: undefined; // Just to avoid namespace pollution if we were using prisma
    var __db_projects: Project[] | undefined;
    var __db_tasks: Task[] | undefined;
}

// Initial Data
const initialProjects: Project[] = [
    { id: 1, name: "Mini Jira" },
    { id: 2, name: "Internal Tool" },
    { id: 3, name: "Mobile App Redesign" },
    { id: 4, name: "Marketing Website" },
    { id: 5, name: "API Migration" },
    { id: 6, name: "Customer Portal" },
    { id: 7, name: "Analytics Dashboard" },
    { id: 8, name: "Security Audit" },
];

const initialTasks: Task[] = [
    { id: 1, projectId: 1, title: "Setup Next.js", status: "done" },
    { id: 2, projectId: 1, title: "Build UI Components", status: "in-progress" },
    { id: 3, projectId: 1, title: "Implement Auth", status: "todo" },
];

// Initialize or reuse global store
const getProjects = () => {
    if (!global.__db_projects) {
        global.__db_projects = [...initialProjects];
    }
    return global.__db_projects;
};

const getTasks = () => {
    if (!global.__db_tasks) {
        global.__db_tasks = [...initialTasks];
    }
    return global.__db_tasks;
};


export const db = {
    projects: {
        getAll: async () => [...getProjects()],
        getById: async (id: number) => getProjects().find((p) => p.id === id),
        create: async (name: string) => {
            const projects = getProjects();
            const newProject = { id: Date.now(), name };
            projects.push(newProject);
            return newProject;
        },
        delete: async (id: number) => {
            const projects = getProjects();
            const index = projects.findIndex(p => p.id === id);
            if (index !== -1) {
                projects.splice(index, 1);
            }
        },
    },
    tasks: {
        getAll: async (projectId: number) => getTasks().filter((t) => t.projectId === projectId),
        create: async (projectId: number, title: string) => {
            const tasks = getTasks();
            const newTask: Task = {
                id: Date.now(),
                projectId,
                title,
                status: "todo"
            };
            tasks.push(newTask);
            return newTask;
        },
        updateStatus: async (taskId: number, status: TaskStatus) => {
            const tasks = getTasks();
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.status = status;
            }
            return task;
        }
    },
};
