import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { hashSync } from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // Admin user
  await prisma.user.upsert({
    where: { email: "admin@example.co.jp" },
    update: {},
    create: {
      email: "admin@example.co.jp",
      name: "管理者",
      password: hashSync("admin123", 10),
    },
  });

  // Posts (from news data)
  const posts = [
    {
      title: "春の特別展『和の心』を開催いたします",
      slug: "spring-exhibition-2026",
      date: "2026.02.01",
      category: "イベント",
      content:
        "来たる三月、東京国立博物館にて春の特別展『和の心』を開催いたします。日本の伝統工芸品を中心に、現代アーティストとのコラボレーション作品も展示いたします。皆様のご来場を心よりお待ちしております。",
    },
    {
      title: "NHK『日本の美』にて弊社の取り組みが紹介されました",
      slug: "media-coverage-nhk",
      date: "2026.01.15",
      category: "メディア",
      content:
        "NHKの番組『日本の美』にて、弊社が推進する伝統工芸品の保存・継承プロジェクトが紹介されました。番組では、職人の技術と現代のデザインが融合する過程が詳しく取り上げられました。",
    },
    {
      title: "新年のご挨拶",
      slug: "new-year-greeting",
      date: "2026.01.01",
      category: "お知らせ",
      content:
        "謹んで新年のお慶びを申し上げます。旧年中は格別のお引き立てを賜り、厚く御礼申し上げます。本年も日本の伝統文化の発展に尽力してまいります。変わらぬご愛顧を賜りますようお願い申し上げます。",
    },
    {
      title: "京都にて伝統工芸ワークショップを開催",
      slug: "kyoto-workshop",
      date: "2025.12.10",
      category: "イベント",
      content:
        "京都の工房にて、陶芸と漆芸のワークショップを開催いたしました。国内外から多くの方にご参加いただき、日本の伝統技術の魅力を体感していただきました。",
    },
    {
      title: "2025年度 活動報告書を公開いたしました",
      slug: "annual-report-2025",
      date: "2025.11.20",
      category: "お知らせ",
      content:
        "2025年度の活動報告書を公開いたしました。本年度は伝統工芸支援プロジェクトを中心に、文化体験イベントの開催、海外文化交流事業の拡大など、多岐にわたる活動を展開いたしました。",
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  // Company Info
  const companyInfoItems = [
    { key: "社名", value: "株式会社サンプル", order: 0 },
    { key: "所在地", value: "〒100-0001 東京都千代田区千代田1-1-1", order: 1 },
    { key: "設立", value: "令和二年（2020年）四月", order: 2 },
    { key: "代表者", value: "代表取締役 山田 太郎", order: 3 },
    { key: "資本金", value: "1,000万円", order: 4 },
    {
      key: "事業内容",
      value:
        "伝統工芸支援、文化体験企画、空間デザイン、海外文化交流、地域活性化、コンサルティング",
      order: 5,
    },
    { key: "従業員数", value: "25名（2026年1月現在）", order: 6 },
    { key: "TEL", value: "03-1234-5678", order: 7 },
    { key: "FAX", value: "03-1234-5679", order: 8 },
  ];

  for (const item of companyInfoItems) {
    await prisma.companyInfo.upsert({
      where: { key: item.key },
      update: { value: item.value, order: item.order },
      create: item,
    });
  }

  // Company History
  const historyItems = [
    { year: "2020", event: "東京都千代田区にて設立", order: 0 },
    { year: "2021", event: "伝統工芸支援プロジェクト開始", order: 1 },
    { year: "2022", event: "京都支社開設。文化体験事業を本格展開", order: 2 },
    {
      year: "2023",
      event: "海外文化交流事業を開始。パリにて日本文化展を開催",
      order: 3,
    },
    {
      year: "2024",
      event: "地域活性化コンサルティング事業を開始",
      order: 4,
    },
    {
      year: "2025",
      event: "年間文化イベント来場者数10万人を達成",
      order: 5,
    },
    { year: "2026", event: "新たな挑戦へ", order: 6 },
  ];

  // Clear existing history and re-create
  await prisma.companyHistory.deleteMany();
  for (const item of historyItems) {
    await prisma.companyHistory.create({ data: item });
  }

  // Services
  const serviceItems = [
    {
      title: "伝統工芸支援",
      description:
        "日本各地の伝統工芸品の保存・継承を支援し、職人の技術を次世代へつなぎます。",
      image:
        "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
      order: 0,
    },
    {
      title: "文化体験企画",
      description:
        "茶道、華道、書道など、日本の伝統文化を体験できるイベントやワークショップを企画運営いたします。",
      image:
        "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80",
      order: 1,
    },
    {
      title: "空間デザイン",
      description:
        "和の美意識を取り入れた空間設計を行い、伝統と現代が調和する場を創造いたします。",
      image:
        "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=600&q=80",
      order: 2,
    },
    {
      title: "海外文化交流",
      description:
        "日本文化の海外発信と国際交流事業を通じて、文化の架け橋となります。",
      image:
        "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
      order: 3,
    },
    {
      title: "地域活性化",
      description:
        "地方の伝統文化や資源を活かした地域活性化プロジェクトを推進いたします。",
      image:
        "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=600&q=80",
      order: 4,
    },
    {
      title: "コンサルティング",
      description:
        "日本の美意識やおもてなしの精神を企業経営に取り入れるコンサルティングを提供いたします。",
      image:
        "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=600&q=80",
      order: 5,
    },
  ];

  await prisma.service.deleteMany();
  for (const item of serviceItems) {
    await prisma.service.create({ data: item });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
