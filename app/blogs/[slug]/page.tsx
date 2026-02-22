import { getBlogBySlug } from "@/lib/blogs";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Pencil } from "lucide-react";
import DeleteButton from "@/components/DeleteButton";

export const revalidate = 0;

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) return notFound();

  const formattedDate = new Date(blog.created_at).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="max-w-3xl mx-auto">
      {/* Back */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1.5 -ml-2 text-muted-foreground">
            <ArrowLeft className="w-4 h-4" />
            All Posts
          </Button>
        </Link>
      </div>

      {/* Cover */}
      {blog.cover_image_url && (
        <div className="overflow-hidden rounded-xl mb-8 shadow-lg">
          <img
            src={blog.cover_image_url}
            alt={blog.title}
            className="w-full h-72 object-cover"
          />
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {blog.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
        {!blog.published && (
          <Badge variant="outline" className="text-muted-foreground">
            Draft
          </Badge>
        )}
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold tracking-tight mb-4 leading-tight">{blog.title}</h1>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
        <span className="flex items-center gap-1.5">
          <User className="w-4 h-4" />
          {blog.author}
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          {formattedDate}
        </span>
      </div>

      <Separator className="mb-8" />

      {/* Content */}
      <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
        {blog.content}
      </div>

      <Separator className="my-10" />

      {/* Actions */}
      <div className="flex gap-3">
        <Link href={`/blogs/${blog.slug}/edit`}>
          <Button variant="outline" className="gap-2">
            <Pencil className="w-4 h-4" />
            Edit Post
          </Button>
        </Link>
        <DeleteButton id={blog.id} />
      </div>
    </article>
  );
}
