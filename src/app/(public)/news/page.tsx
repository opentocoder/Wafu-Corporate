import { prisma } from "@/lib/prisma";
import { NewsListClient } from "./NewsListClient";

export default async function NewsPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { date: "desc" },
    select: { slug: true, title: true, date: true, category: true },
  });

  return <NewsListClient posts={posts} />;
}
