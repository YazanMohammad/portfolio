import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import { TestimonialEditForm } from "@/components/admin/TestimonialEditForm";

interface EditTestimonialPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditTestimonialPage(props: EditTestimonialPageProps) {
    const params = await props.params;
    const testimonial = await prisma.testimonial.findUnique({
        where: { id: params.id },
    });

    if (!testimonial) {
        notFound();
    }

    return <TestimonialEditForm initialData={testimonial} />;
}
