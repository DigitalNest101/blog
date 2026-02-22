"use client";

import { Blog } from "@/lib/types";
import { deleteBlog } from "@/lib/blogs";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Calendar, Trash2, Pencil, Eye } from "lucide-react";

export default function BlogCard({ blog }: { blog: Blog }) {
  const router = useRouter();

  const handleDelete = async () => {
    try {
      await deleteBlog(blog.id);
      toast.success("Post deleted successfully");
      router.refresh();
    } catch {
      toast.error("Failed to delete post");
    }
  };

  const formattedDate = new Date(blog.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Card className="group flex flex-col h-full hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-0.5 border-border/60">
      {blog.cover_image_url && (
        <div className="overflow-hidden rounded-t-lg">
          <img
            src={blog.cover_image_url}
            alt={blog.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <CardHeader className="pb-2 flex-none">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {blog.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs font-medium">
              {tag}
            </Badge>
          ))}
          {!blog.published && (
            <Badge variant="outline" className="text-xs text-muted-foreground">
              Draft
            </Badge>
          )}
        </div>
        <h2 className="text-lg font-semibold leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {blog.title}
        </h2>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-muted-foreground line-clamp-3">{blog.excerpt}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-3 border-t border-border/60">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="w-3.5 h-3.5" />
          {formattedDate}
        </div>
        <div className="flex items-center gap-1">
          <Link href={`/blogs/${blog.slug}`}>
            <Button variant="ghost" size="icon" className="h-8 w-8" title="View">
              <Eye className="w-4 h-4" />
            </Button>
          </Link>
          <Link href={`/blogs/${blog.slug}/edit`}>
            <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this post?</AlertDialogTitle>
                <AlertDialogDescription>
                  "{blog.title}" will be permanently deleted. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardFooter>
    </Card>
  );
}
