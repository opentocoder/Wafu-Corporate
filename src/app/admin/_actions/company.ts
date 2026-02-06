"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateCompanyInfo(formData: FormData) {
  const entries = Array.from(formData.entries());

  try {
    for (const [key, value] of entries) {
      if (key.startsWith("info-")) {
        const infoKey = key.replace("info-", "");
        await prisma.companyInfo.update({
          where: { key: infoKey },
          data: { value: value as string },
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
  const years = formData.getAll("year") as string[];
  const events = formData.getAll("event") as string[];

  try {
    await prisma.companyHistory.deleteMany();

    for (let i = 0; i < years.length; i++) {
      if (years[i] && events[i]) {
        await prisma.companyHistory.create({
          data: { year: years[i], event: events[i], order: i },
        });
      }
    }
  } catch {
    return { error: "沿革の更新に失敗しました。" };
  }

  revalidatePath("/admin/company");
  revalidatePath("/about");
}
