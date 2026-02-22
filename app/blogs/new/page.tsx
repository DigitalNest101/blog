"use client";

import { useState } from "react";
import { createBlog } from "@/lib/blogs";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Loader2, PenLine, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

function slugify(str: string) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function NewBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(true);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    author: "",
    cover_image_url: "",
    tags: "",
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setForm((f) => ({ ...f, title, slug: slugify(title) }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error("Title and content are required.");
      return;
    }
    setLoading(true);
    try {
      const blog = await createBlog({
        title: form.title.trim(),
        slug: form.slug || slugify(form.title),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        author: form.author.trim() || "Anonymous",
        cover_image_url: form.cover_image_url.trim() || null,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
        published,
      });
      toast.success("Post created!");
      router.push(`/blogs/${blog.slug}`);
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to create post";
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-1.5 -ml-2 text-muted-foreground">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </Link>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <PenLine className="w-5 h-5 text-primary" />
            <CardTitle className="text-2xl">New Post</CardTitle>
          </div>
          <CardDescription>Write and publish a new blog post.</CardDescription>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Title */}
            <div className="space-y-1.5">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                placeholder="My awesome post"
                value={form.title}
                onChange={handleTitleChange}
                required
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                name="slug"
                placeholder="auto-generated-from-title"
                value={form.slug}
                onChange={handleChange}
              />
            </div>

            {/* Author */}
            <div className="space-y-1.5">
              <Label htmlFor="author">Author</Label>
              <Input
                id="author"
                name="author"
                placeholder="Jane Doe"
                value={form.author}
                onChange={handleChange}
              />
            </div>

            {/* Cover Image */}
            <div className="space-y-1.5">
              <Label htmlFor="cover_image_url">Cover Image URL</Label>
              <Input
                id="cover_image_url"
                name="cover_image_url"
                placeholder="https://..."
                value={form.cover_image_url}
                onChange={handleChange}
              />
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                name="tags"
                placeholder="nextjs, react, supabase (comma separated)"
                value={form.tags}
                onChange={handleChange}
              />
            </div>

            {/* Excerpt */}
            <div className="space-y-1.5">
              <Label htmlFor="excerpt">Excerpt</Label>
              <Textarea
                id="excerpt"
                name="excerpt"
                placeholder="Short summary of your post..."
                rows={2}
                value={form.excerpt}
                onChange={handleChange}
              />
            </div>

            {/* Content */}
            <div className="space-y-1.5">
              <Label htmlFor="content">Content *</Label>
              <Textarea
                id="content"
                name="content"
                placeholder="Write your post content here..."
                rows={12}
                value={form.content}
                onChange={handleChange}
                required
              />
            </div>

            <Separator />

            {/* Footer actions */}
            <div className="flex items-center justify-between pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => setPublished((p) => !p)}
              >
                {published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                {published ? "Published" : "Draft"}
              </Button>

              <div className="flex gap-2">
                <Link href="/">
                  <Button type="button" variant="ghost">
                    Cancel
                  </Button>
                </Link>
                <Button type="submit" disabled={loading} className="gap-2">
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {loading ? "Publishing..." : "Publish Post"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
