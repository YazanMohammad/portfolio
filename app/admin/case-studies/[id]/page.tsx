import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import EditCaseStudyForm from "./EditCaseStudyForm";

interface EditCaseStudyPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditCaseStudyPage(props: EditCaseStudyPageProps) {
    const params = await props.params;
    const caseStudy = await prisma.caseStudy.findUnique({
        where: { id: params.id },
    });

    if (!caseStudy) {
        notFound();
    }

    return <EditCaseStudyForm initialData={caseStudy} />;
}
