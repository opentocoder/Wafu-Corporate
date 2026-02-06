"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateCompanyInfo(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  const entries = Array.from(formData.entries());

  // Fetch existing keys to use as whitelist
  const existingKeys = (await prisma.companyInfo.findMany({ select: { key: true } })).map(
    (i) => i.key
  );

  try {
    for (const [key, value] of entries) {
      if (key.startsWith("info-")) {
        const infoKey = key.replace("info-", "");
        if (!existingKeys.includes(infoKey)) continue; // skip unknown keys
        const val = (value as string).trim();
        if (val.length > 1000) {
          return { error: `「${infoKey}」の値が長すぎます。` };
        }
        await prisma.companyInfo.update({
          where: { key: infoKey },
          data: { value: val },
        });
      }
    }
  } catch {
    return { error: "会社情報の更新に失敗しました。" };
  }

  revalidatePath("/admin/company");
  revalidatePath("/about");
}

export async function updateCompanyHistory(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const years = formData.getAll("year") as string[];
  const events = formData.getAll("event") as string[];

  try {
    await prisma.$transaction(async (tx) => {
      await tx.companyHistory.deleteMany();

      for (let i = 0; i < years.length; i++) {
        const year = years[i]?.trim();
        const event = events[i]?.trim();
        if (year && event) {
          if (year.length > 20 || event.length > 500) {
            throw new Error("入力内容が長すぎます。");
          }
          await tx.companyHistory.create({
            data: { year, event, order: i },
          });
        }
      }
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "沿革の更新に失敗しました。";
    return { error: msg };
  }

  revalidatePath("/admin/company");
  revalidatePath("/about");
}
