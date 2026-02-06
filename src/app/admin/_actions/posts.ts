"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
  const data = {
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    date: formData.get("date") as string,
    category: formData.get("category") as string,
    content: formData.get("content") as string,
    published: formData.get("published") === "on",
  };

  await prisma.post.create({ data });
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
  const data = {
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    date: formData.get("date") as string,
    category: formData.get("category") as string,
    content: formData.get("content") as string,
    published: formData.get("published") === "on",
  };

  await prisma.post.update({ where: { id }, data });
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  await prisma.post.delete({ where: { id } });
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}
