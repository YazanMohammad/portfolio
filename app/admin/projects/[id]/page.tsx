import { ProjectForm } from "@/components/ProjectForm";
import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";

export const revalidate = 0;

interface EditProjectPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditProjectPage(props: EditProjectPageProps) {
    const params = await props.params;
    const project = await prisma.customProject.findUnique({
        where: { id: params.id },
    });

    if (!project) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Edit Project {params.id}</h1>
            <ProjectForm initialData={project} />
        </div>
    );
}
