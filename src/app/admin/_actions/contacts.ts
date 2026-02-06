"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const CUID_REGEX = /^c[a-z0-9]{24}$/;

export async function markAsRead(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!CUID_REGEX.test(id)) return { error: "不正なIDです。" };
  try {
    await prisma.contactSubmission.update({
      where: { id },
      data: { isRead: true },
    });
  } catch {
    return { error: "更新に失敗しました。" };
  }
  revalidatePath("/admin/contacts");
}

export async function markAsUnread(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!CUID_REGEX.test(id)) return { error: "不正なIDです。" };

  try {
    await prisma.contactSubmission.update({
      where: { id },
      data: { isRead: false },
    });
  } catch {
    return { error: "更新に失敗しました。" };
  }
  revalidatePath("/admin/contacts");
}

export async function deleteContact(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  if (!CUID_REGEX.test(id)) return { error: "不正なIDです。" };

  try {
    await prisma.contactSubmission.delete({ where: { id } });
  } catch {
    return { error: "削除に失敗しました。" };
  }
  revalidatePath("/admin/contacts");
  redirect("/admin/contacts");
}
