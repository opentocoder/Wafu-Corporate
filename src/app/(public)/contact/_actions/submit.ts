"use server";

import { prisma } from "@/lib/prisma";

export async function submitContact(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { error: "必須項目を入力してください。" };
  }

  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return { error: "入力内容が長すぎます。" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "正しいメールアドレスを入力してください。" };
  }

  try {
    await prisma.contactSubmission.create({
      data: {
        name,
        furigana: (formData.get("furigana") as string) || null,
        email,
        phone: (formData.get("phone") as string) || null,
        category: (formData.get("category") as string) || null,
        message,
      },
    });
  } catch {
    return { error: "送信に失敗しました。しばらくしてからお試しください。" };
  }

  return { success: true };
}
