# 和風企業官網 (Wafu Corporate)

和の美意識を追求した日本語企業サイトテンプレート。CMS 管理画面付き。

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![Prisma](https://img.shields.io/badge/Prisma-7-2d3748)
![SQLite](https://img.shields.io/badge/SQLite-3-003b57)

## Features

**Frontend**
- GSAP ScrollTrigger + Framer Motion によるスクロール演出
- Lenis による滑らかなスクロール体験
- 明朝体（Shippori Mincho / Noto Serif JP）による和の書体
- 和色カラーパレット（絹鼠・墨・朱・藍・金・鉄紺）
- 縦書き + 横書きの混合レイアウト
- レスポンシブ対応（Desktop / Tablet / Mobile）

**CMS 管理画面**
- Auth.js v5 によるメール/パスワード認証
- 投稿管理（CRUD）— お知らせ記事の作成・編集・削除・公開制御
- 会社情報編集 — 概要テーブル + 沿革の追加・削除
- お問い合わせ管理 — 閲覧・既読/未読・削除
- ダッシュボード — 投稿数・未読お問い合わせ数・最新項目

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| Animation | GSAP 3 + Framer Motion 12 + Lenis |
| Database | SQLite + Prisma 7 (driver adapter) |
| Auth | Auth.js v5 (Credentials + JWT) |
| Runtime | Node.js 20+ |

## Getting Started

```bash
# Clone
git clone https://github.com/yourname/wafu-corporate.git
cd wafu-corporate

# Install
npm install

# Setup environment
cp .env.example .env
# Edit .env — change AUTH_SECRET to a random string

# Setup database
npx prisma db push
npx prisma db seed

# Start dev server
npm run dev
```

Open http://localhost:3000

### Admin Login

```
URL:      http://localhost:3000/admin/login
Email:    admin@example.co.jp
Password: admin123
```

> **Note**: Change the default password in production. Edit `prisma/seed.ts` before seeding, or update via Prisma Studio (`npx prisma studio`).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                # Root layout (html/body/fonts)
│   ├── (public)/                 # Public pages (no URL prefix)
│   │   ├── layout.tsx            # Header + Footer + SmoothScroll
│   │   ├── page.tsx              # Home (Hero + Concept + Services + News)
│   │   ├── about/                # Company info + History
│   │   ├── news/                 # News list + [slug] detail
│   │   ├── access/               # Access / Map
│   │   ├── contact/              # Contact form
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── admin/
│   │   ├── layout.tsx            # Admin shell
│   │   ├── login/                # Login page (standalone layout)
│   │   ├── (dashboard)/          # Authenticated area
│   │   │   ├── page.tsx          # Dashboard
│   │   │   ├── posts/            # Post CRUD
│   │   │   ├── company/          # Company info editor
│   │   │   └── contacts/         # Contact submissions
│   │   └── _actions/             # Server Actions
│   └── api/auth/                 # Auth.js route handler
├── components/
│   ├── admin/                    # Admin UI components
│   ├── layout/                   # Header, Footer, SmoothScroll
│   ├── sections/                 # Home page sections
│   └── ui/                       # Shared UI (ScrollReveal, TextReveal)
├── lib/
│   ├── auth.ts                   # Auth.js config
│   ├── prisma.ts                 # Prisma client singleton
│   └── navigation.ts             # Nav items
└── proxy.ts                      # Next.js 16 proxy (auth middleware)

prisma/
├── schema.prisma                 # 6 models
└── seed.ts                       # Seed data (news, company, services, admin)
```

## Database Schema

| Model | Description |
|-------|-------------|
| `User` | Admin users (email + bcrypt password) |
| `Post` | News posts (title, slug, date, category, content, published) |
| `CompanyInfo` | Company details as key-value pairs |
| `CompanyHistory` | Company timeline events (year + event) |
| `Service` | Business services (title, description, image) |
| `ContactSubmission` | Contact form entries (name, email, message, isRead) |

## Pages

| Path | Description |
|------|-------------|
| `/` | Home — Hero + Concept + Services + News Preview |
| `/about` | Company overview + History timeline |
| `/news` | News list |
| `/news/[slug]` | News detail |
| `/access` | Access map + Transportation |
| `/contact` | Contact form |
| `/admin/login` | Admin login |
| `/admin` | Dashboard |
| `/admin/posts` | Post management |
| `/admin/posts/new` | Create post |
| `/admin/posts/[id]/edit` | Edit post |
| `/admin/company` | Company info editor |
| `/admin/contacts` | Contact submissions |
| `/admin/contacts/[id]` | Submission detail |

## Color Palette (和色)

| Name | Hex | Usage |
|------|-----|-------|
| 絹鼠 (kinari) | `#FBFAF5` | Background |
| 墨 (sumi) | `#595857` | Text |
| 朱 (shu) | `#EB6101` | Accent / CTA |
| 藍 (ai) | `#165E83` | Links |
| 金 (kin) | `#E6B422` | Decorative lines |
| 鉄紺 (tetsukon) | `#17184B` | Footer / Admin sidebar |
| 白練 (shironeri) | `#F3F3F2` | Section background |
| 桜 (sakura) | `#FEF4F4` | Subtle highlight |

## Scripts

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
npx prisma studio # Open Prisma Studio (DB GUI)
npx prisma db seed # Re-seed database
```

## Deployment

1. Set `AUTH_SECRET` environment variable (use `openssl rand -base64 32`)
2. For production, switch SQLite to PostgreSQL:
   - Update `prisma/schema.prisma` provider
   - Update `src/lib/prisma.ts` adapter
   - Set `DATABASE_URL` to your PostgreSQL connection string
3. Change default admin password before deploying

## License

MIT
