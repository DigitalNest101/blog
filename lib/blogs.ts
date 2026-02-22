import { supabase } from "./supabase";
import { Blog, BlogInsert, BlogUpdate } from "./types";

export async function getBlogs(): Promise<Blog[]> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error) return null;
  return data;
}

export async function getBlogById(id: string): Promise<Blog | null> {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data;
}

export async function createBlog(blog: BlogInsert): Promise<Blog> {
  const { data, error } = await supabase
    .from("blogs")
    .insert(blog)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateBlog(id: string, blog: BlogUpdate): Promise<Blog> {
  const { data, error } = await supabase
    .from("blogs")
    .update({ ...blog, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteBlog(id: string): Promise<void> {
  const { error } = await supabase.from("blogs").delete().eq("id", id);
  if (error) throw error;
}
