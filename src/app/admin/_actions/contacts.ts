"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function markAsRead(id: string) {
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
  try {
    await prisma.contactSubmission.delete({ where: { id } });
  } catch {
    return { error: "削除に失敗しました。" };
  }
  revalidatePath("/admin/contacts");
  redirect("/admin/contacts");
}
