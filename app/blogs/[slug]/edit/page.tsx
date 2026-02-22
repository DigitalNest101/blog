import { getBlogBySlug } from "@/lib/blogs";
import { notFound } from "next/navigation";
import EditBlogForm from "@/components/EditBlogForm";

export const revalidate = 0;

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) return notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <EditBlogForm blog={blog} />
    </div>
  );
}
