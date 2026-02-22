export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image_url: string | null;
  tags: string[];
  author: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type BlogInsert = Omit<Blog, "id" | "created_at" | "updated_at">;
export type BlogUpdate = Partial<BlogInsert>;
