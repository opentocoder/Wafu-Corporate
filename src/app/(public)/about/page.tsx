import { prisma } from "@/lib/prisma";
import { AboutClient } from "./AboutClient";

export default async function AboutPage() {
  const [companyInfo, history] = await Promise.all([
    prisma.companyInfo.findMany({ orderBy: { order: "asc" } }),
    prisma.companyHistory.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <AboutClient
      companyInfo={companyInfo.map((i) => ({ label: i.key, value: i.value }))}
      history={history.map((h) => ({ year: h.year, event: h.event }))}
    />
  );
}
