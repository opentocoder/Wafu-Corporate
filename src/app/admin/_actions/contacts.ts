"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function markAsRead(id: string) {
  await prisma.contactSubmission.update({
    where: { id },
    data: { isRead: true },
  });
  revalidatePath("/admin/contacts");
}

export async function markAsUnread(id: string) {
  await prisma.contactSubmission.update({
    where: { id },
    data: { isRead: false },
  });
  revalidatePath("/admin/contacts");
}

export async function deleteContact(id: string) {
  await prisma.contactSubmission.delete({ where: { id } });
  revalidatePath("/admin/contacts");
  redirect("/admin/contacts");
}
