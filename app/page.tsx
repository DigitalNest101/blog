import { getBlogs } from "@/lib/blogs";
import { Blog } from "@/lib/types";
import BlogCard from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PenLine, Rss } from "lucide-react";

export const revalidate = 0;

export default async function HomePage() {
  let blogs: Blog[] = [];
  try {
    blogs = await getBlogs();
  } catch {
    // Table may not exist yet — user needs to run the SQL schema
  }

  return (
    <div>
      {/* Hero */}
      <div className="text-center py-16 mb-10">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <Rss className="w-3.5 h-3.5" />
          Your personal blog space
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-4 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
          Ideas worth sharing
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
          Discover thoughtful articles, tutorials, and stories from passionate writers.
        </p>
        <Link href="/blogs/new">
          <Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
            <PenLine className="w-4 h-4" />
            Write a Post
          </Button>
        </Link>
      </div>

      {/* Blog List */}
      {blogs.length === 0 ? (
        <div className="text-center py-24 text-muted-foreground">
          <p className="text-xl font-medium mb-2">No posts yet</p>
          <p className="text-sm">Be the first to write something!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}
