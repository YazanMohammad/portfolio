import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import EditBlogForm from "./EditBlogForm";

interface EditBlogPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditBlogPage(props: EditBlogPageProps) {
    const params = await props.params;
    const post = await prisma.blogPost.findUnique({
        where: { id: params.id },
    });

    if (!post) {
        notFound();
    }

    return <EditBlogForm initialData={post} />;
}
