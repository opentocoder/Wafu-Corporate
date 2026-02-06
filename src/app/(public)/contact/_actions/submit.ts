"use server";

import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

// Simple in-memory rate limiter (per IP, 5 submissions per 15 minutes)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}

const VALID_CATEGORIES = ["general", "service", "partnership", "media", "other"];

export async function submitContact(formData: FormData) {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (!checkRateLimit(ip)) {
    return { error: "送信回数の上限に達しました。しばらくしてからお試しください。" };
  }

  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  if (!name || !email || !message) {
    return { error: "必須項目を入力してください。" };
  }

  if (name.length > 100 || email.length > 254 || message.length > 5000) {
    return { error: "入力内容が長すぎます。" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "正しいメールアドレスを入力してください。" };
  }

  const furigana = (formData.get("furigana") as string)?.trim() || null;
  const phone = (formData.get("phone") as string)?.trim() || null;
  const category = (formData.get("category") as string)?.trim() || null;

  if (furigana && furigana.length > 100) {
    return { error: "入力内容が長すぎます。" };
  }
  if (phone && (phone.length > 20 || !/^[\d\-+() ]+$/.test(phone))) {
    return { error: "正しい電話番号を入力してください。" };
  }
  if (category && !VALID_CATEGORIES.includes(category)) {
    return { error: "不正なお問い合わせ種別です。" };
  }

  try {
    await prisma.contactSubmission.create({
      data: { name, furigana, email, phone, category, message },
    });
  } catch {
    return { error: "送信に失敗しました。しばらくしてからお試しください。" };
  }

  return { success: true };
}
