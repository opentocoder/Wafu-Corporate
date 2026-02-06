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

  try {
    await prisma.post.create({ data });
  } catch {
    return { error: "投稿の作成に失敗しました。" };
  }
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

  try {
    await prisma.post.update({ where: { id }, data });
  } catch {
    return { error: "投稿の更新に失敗しました。" };
  }
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  try {
    await prisma.post.delete({ where: { id } });
  } catch {
    return { error: "投稿の削除に失敗しました。" };
  }
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}
