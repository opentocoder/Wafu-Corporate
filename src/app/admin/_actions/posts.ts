"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const CUID_REGEX = /^c[a-z0-9]{24}$/;

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const title = (formData.get("title") as string)?.trim();
  const slug = (formData.get("slug") as string)?.trim();
  const date = (formData.get("date") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();
  const published = formData.get("published") === "on";

  if (!title || !slug || !date || !category || !content) {
    return { error: "すべての必須項目を入力してください。" };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 200) {
    return { error: "スラッグは半角英数字とハイフンのみ（200文字以内）使用できます。" };
  }
  if (title.length > 200 || content.length > 50000) {
    return { error: "タイトルまたは本文が長すぎます。" };
  }

  try {
    await prisma.post.create({ data: { title, slug, date, category, content, published } });
  } catch {
    return { error: "投稿の作成に失敗しました（スラッグが重複している可能性があります）。" };
  }
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!CUID_REGEX.test(id)) return { error: "不正なIDです。" };

  const title = (formData.get("title") as string)?.trim();
  const slug = (formData.get("slug") as string)?.trim();
  const date = (formData.get("date") as string)?.trim();
  const category = (formData.get("category") as string)?.trim();
  const content = (formData.get("content") as string)?.trim();
  const published = formData.get("published") === "on";

  if (!title || !slug || !date || !category || !content) {
    return { error: "すべての必須項目を入力してください。" };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 200) {
    return { error: "スラッグは半角英数字とハイフンのみ（200文字以内）使用できます。" };
  }
  if (title.length > 200 || content.length > 50000) {
    return { error: "タイトルまたは本文が長すぎます。" };
  }

  try {
    await prisma.post.update({ where: { id }, data: { title, slug, date, category, content, published } });
  } catch {
    return { error: "投稿の更新に失敗しました（スラッグが重複している可能性があります）。" };
  }
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}

export async function deletePost(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!CUID_REGEX.test(id)) return { error: "不正なIDです。" };

  try {
    await prisma.post.delete({ where: { id } });
  } catch {
    return { error: "投稿の削除に失敗しました。" };
  }
  revalidatePath("/admin/posts");
  revalidatePath("/news");
  redirect("/admin/posts");
}
