"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PenLine, BookOpen } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <BookOpen className="w-5 h-5" />
          Blogs by Adam
        </Link>

        <nav className="flex items-center gap-3">
          <Link href="/">
            <Button
              variant={pathname === "/" ? "default" : "ghost"}
              size="sm"
            >
              All Posts
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-5" />
          <Link href="/blogs/new">
            <Button size="sm" className="gap-1.5">
              <PenLine className="w-4 h-4" />
              New Post
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
