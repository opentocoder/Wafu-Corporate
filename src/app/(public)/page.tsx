import { prisma } from "@/lib/prisma";
import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Services } from "@/components/sections/Services";
import { NewsPreview } from "@/components/sections/NewsPreview";

export default async function Home() {
  const [services, posts] = await Promise.all([
    prisma.service.findMany({
      orderBy: { order: "asc" },
      select: { title: true, description: true, image: true },
    }),
    prisma.post.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
      select: { slug: true, title: true, date: true, category: true },
    }),
  ]);

  return (
    <>
      <Hero />
      <Concept />
      <Services services={services} />
      <NewsPreview posts={posts} />
    </>
  );
}
