# 和風企業官網 任务计划

## 项目概述

**项目名称**: 和風企業官網
**技术栈**: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
**目标**: 构建一个具有日本古风美学的通用企业官网，如百年温泉旅馆般雅致
**语言**: 纯日语
**模式**: 团队模式 (Commander + Worker)
**需求文档**: docs/requirements.md

---

## Phase 1: 项目初始化 [FR-全部基础]

### 1.1 Next.js 项目创建
- **描述**: create-next-app, App Router + TS + Tailwind + ESLint + src-dir
- **FR映射**: 基础设施
- **依赖**: 无
- **验收标准**: `npm run dev` 启动，localhost:3000 可访问

### 1.2 字体配置
- **描述**: next/font/google 加载 Shippori Mincho (标题 400/700) + Noto Serif JP (正文 400/700) + Zen Old Mincho (展示 400/700)。preload:false, display:swap, CSS 变量
- **FR映射**: FR-001/003 字体需求
- **依赖**: 1.1
- **验收标准**: 页面文字为明朝体，DevTools 确认字体加载

### 1.3 全局样式（和色 + 工具类）
- **描述**:
  - Tailwind 和色: kinari #FBFAF5, sumi #595857, shu #EB6101, ai #165E83, kin #E6B422, tetsukon #17184B, matcha #C5C56A, sakura #FEF4F4, shironeri #F3F3F2, oitake #769164
  - 自定义工具类: writing-vertical-rl, text-orientation-mixed
  - 全局排版: letter-spacing 0.05em, line-height 1.8
  - CSS 组件: 和纸纹理 bg, 金色装饰线, 格子纹样
- **FR映射**: FR-003/004 视觉需求
- **依赖**: 1.1
- **验收标准**: bg-kinari/text-sumi 等类名可用，纵书工具类生效

### 1.4 基础布局组件 + 依赖安装
- **描述**:
  - 安装: lenis, gsap, framer-motion
  - Header 组件 [FR-002]: 固定导航, Logo, 菜单 (6 项), Mobile 汉堡菜单
  - Footer 组件 [FR-009]: tetsukon 背景, Logo, 导航, 公司信息, Copyright
  - RootLayout: Header + main + Footer + Lenis 包裹
- **FR映射**: FR-002, FR-009
- **依赖**: 1.2, 1.3
- **验收标准**: 页面有 Header/Footer，6 项导航可见，Mobile 有汉堡菜单

---

## Phase 2: 核心页面 [FR-001/003/004/005/006]

### 2.1 Hero 区域
- **描述** [FR-001]:
  - 全屏背景图 (100vh, object-cover, Unsplash 日式图片)
  - 纵书主标题 (Shippori Mincho, writing-mode: vertical-rl)
  - 横书副标题
  - 半透明叠加层
  - 底部滚动指示器 (细线动画)
  - Framer Motion 淡入
  - Mobile: 纵书→横书
- **FR映射**: FR-001
- **依赖**: 1.4
- **验收标准**: 全屏 Hero, 纵书标题可读, 滚动指示器有动画, Mobile 横书

### 2.2 コンセプト区域
- **描述** [FR-003]:
  - 和纸纹理背景
  - 纵书+横书混排
  - Zen Old Mincho 标题
  - 大量留白 (padding >= 80px)
  - 非对称布局
  - ScrollTrigger 淡入
  - 金色装饰线
- **FR映射**: FR-003
- **依赖**: 1.4
- **验收标准**: 纹理背景可见, 排版优雅, 滚动动画正常

### 2.3 事業内容区域
- **描述** [FR-004]:
  - 区域标题 (纵书 + 金色装饰线)
  - 3列服务卡片 (Desktop), 2列(Tablet), 1列(Mobile)
  - 卡片: 图片 + 明朝体标题 + 描述
  - 悬停: 图片微缩放 + 文字淡入
  - 3-6 项示例服务数据
- **FR映射**: FR-004
- **依赖**: 1.4
- **验收标准**: 网格正确, 悬停效果流畅, 响应式列数正确

### 2.4 会社概要页面
- **描述** [FR-005]:
  - 公司信息表格 (社名/所在地/設立/代表者/資本金/事業内容/従業員数/TEL/FAX)
  - 沿革时间线 (年份+事件, 竖线连接)
  - 代表者致辞 (照片+文字)
  - 和纸背景
- **FR映射**: FR-005
- **依赖**: 1.4
- **验收标准**: 信息表格清晰, 时间线布局正确

### 2.5 お知らせ页面
- **描述** [FR-006]:
  - 列表页: YYYY.MM.DD + 分类标签 + 标题, 水平线分隔
  - 分类标签样式 (お知らせ/イベント/メディア)
  - 详情页: /news/[slug] 动态路由
  - 3-5 条硬编码示例新闻
  - 返回列表按钮
- **FR映射**: FR-006
- **依赖**: 1.4
- **验收标准**: 列表显示新闻, 点击进入详情, 返回按钮可用

---

## Phase 3: 互动与体验 [FR-010]

### 3.1 Lenis 流畅滚动
- **描述**: ReactLenis 包裹, lerp:0.1, duration:1.2, 与 GSAP ScrollTrigger 集成
- **FR映射**: FR-010
- **依赖**: 2.1
- **验收标准**: 滚动丝滑流畅

### 3.2 GSAP ScrollTrigger 卷动动画
- **描述**: 各区域淡入 (opacity+y, power2.out, 0.8-1.2s), 图片视差 (0.1-0.3), 金色线生长
- **FR映射**: FR-010
- **依赖**: 3.1
- **验收标准**: 滚动时各区域优雅淡入

### 3.3 Framer Motion 页面过渡
- **描述**: 页面切换 fade 效果 (0.6-0.8s), AnimatePresence
- **FR映射**: FR-010
- **依赖**: 2.1
- **验收标准**: 页面切换有过渡, 不突兀

### 3.4 Hero 文字逐字显现
- **描述**: Hero 标题逐字出现, 配合纵书方向, GSAP 或自定义
- **FR映射**: FR-010
- **依赖**: 3.2
- **验收标准**: 首次加载标题逐字出现

---

## Phase 4: 功能完善 [FR-007/008/011, NFR-002]

### 4.1 アクセス页面
- **描述** [FR-007]: Google Maps iframe, 地址 (〒格式), 交通方式 (电车/车/巴士), tel: 链接
- **FR映射**: FR-007
- **依赖**: 1.4
- **验收标准**: 地图显示, 交通信息清晰, 电话可点击

### 4.2 お問い合わせ表单
- **描述** [FR-008]: 字段 (お名前/フリガナ/メール/電話/種別/内容), 客户端验证, 提交成功提示
- **FR映射**: FR-008
- **依赖**: 1.4
- **验收标准**: 表单可填写, 验证正常, 提交有反馈

### 4.3 响应式适配
- **描述** [FR-011]: Desktop/Tablet/Mobile 三断点, 纵书↔横书切换, 汉堡菜单, 图片 sizes, clamp() 字体
- **FR映射**: FR-011
- **依赖**: 2.1-2.5
- **验收标准**: 三种尺寸布局正确

### 4.4 SEO 配置
- **描述** [NFR-002]: Metadata API, JSON-LD Corporation, sitemap.ts, robots.ts, lang="ja"
- **FR映射**: NFR-002
- **依赖**: 2.1-2.5
- **验收标准**: meta 标签正确, JSON-LD 验证通过

---

## Phase 5: 品质保证 [NFR-001/003/004]

### 5.1 性能优化
- **描述** [NFR-001]: 图片 AVIF/WebP, 字体优化, Bundle 分析
- **验收标准**: Lighthouse >= 90

### 5.2 跨浏览器测试
- **描述** [NFR-004]: Chrome/Safari/Firefox
- **验收标准**: 三大浏览器正常

### 5.3 无障碍检查
- **描述** [NFR-003]: alt 文字, 键盘导航, 颜色对比度
- **验收标准**: 无严重 a11y 问题

### 5.4 最终视觉审查
- **描述**: 浏览器全页面检查, 和风美学一致性
- **验收标准**: 所有页面符合 PROJECT-SPEC.md

---

## Phase 6: Route Group 重构 [FR-CMS-001]

### 6.1 Route Group 分离
- **描述**: 将公共页面移入 `(public)` route group，隔离 admin 布局
  - git mv: page.tsx, about/, news/, access/, contact/, robots.ts, sitemap.ts → `(public)/`
  - 创建 `(public)/layout.tsx`: 提取 SmoothScroll/Header/Footer/JSON-LD
  - 简化 `layout.tsx`: 只保留 html/body/fonts/globals.css/metadata
- **Actor**: 系统架构
- **Priority**: P1
- **依赖**: Phase 5 完成
- **子功能**:
  - 7 个文件/目录 git mv 到 (public)/
  - 创建 (public)/layout.tsx 包含 SmoothScroll+Header+Footer+JSON-LD
  - 简化根 layout.tsx 为 html/body/fonts/globals.css
  - 所有公共页面 URL 不变
- **验收标准**: 所有公共页面渲染一致，`npm run build` 通过

---

## Phase 7: 数据库 + Prisma [FR-CMS-002]

### 7.1 Prisma + SQLite 初始化
- **描述**: 安装 Prisma, 创建 schema, seed 数据
- **Actor**: Admin
- **Priority**: P1
- **依赖**: 6.1
- **子功能**:
  - 安装 prisma, @prisma/client, bcryptjs, @types/bcryptjs, tsx
  - 创建 .env (DATABASE_URL="file:./dev.db", AUTH_SECRET)
  - 创建 prisma/schema.prisma (User, Post, CompanyInfo, CompanyHistory, Service, ContactSubmission)
  - 创建 src/lib/prisma.ts (Prisma client singleton)
  - 创建 prisma/seed.ts (迁移硬编码 news/company/services + admin 用户 bcrypt)
  - package.json 添加 prisma.seed 配置
  - 运行 prisma db push + prisma db seed
- **验收标准**: prisma studio 显示所有 seeded 数据

---

## Phase 8: 认证系统 [FR-CMS-003]

### 8.1 Auth.js 配置
- **描述**: NextAuth v5 + Credentials provider + middleware 保护
- **Actor**: Admin
- **Priority**: P1
- **依赖**: 7.1
- **子功能**:
  - 安装 next-auth@beta, @auth/prisma-adapter
  - 创建 src/lib/auth.ts (Credentials provider, bcrypt 验证, JWT sessions)
  - 创建 src/app/api/auth/[...nextauth]/route.ts
  - 创建 src/middleware.ts (matcher: /admin/:path*, 排除 /admin/login)
  - 创建 src/app/admin/login/layout.tsx (独立布局无 sidebar)
  - 创建 src/app/admin/login/page.tsx (和風登录表单: email/password)
  - 创建 src/app/admin/_actions/auth.ts (login/logout Server Actions)
- **验收标准**: /admin 重定向到登录, admin@example.co.jp/admin123 登录成功, 公共页面不受影响

---

## Phase 9: Admin 布局 + 仪表盘 [FR-CMS-004]

### 9.1 Admin Layout + Dashboard
- **描述**: Admin 专属布局 + 仪表盘统计
- **Actor**: Admin
- **Priority**: P1
- **依赖**: 8.1
- **子功能**:
  - 创建 src/app/admin/layout.tsx (tetsukon sidebar + kinari content area)
  - 创建 src/components/admin/Sidebar.tsx (ダッシュボード/投稿管理/会社情報/お問い合わせ)
  - 创建 src/components/admin/AdminHeader.tsx (用户名 + ログアウト)
  - 创建 src/app/admin/page.tsx (投稿数/未読問い合わせ数/最近項目)
- **验收标准**: 登录后看到仪表盘, sidebar 导航可用, ログアウト可用

---

## Phase 10: 投稿管理 CRUD [FR-CMS-005]

### 10.1 投稿 CRUD
- **描述**: 投稿的完整 CRUD 管理
- **Actor**: Admin
- **Priority**: P1
- **依赖**: 9.1
- **子功能**:
  - 创建 src/app/admin/_actions/posts.ts (createPost, updatePost, deletePost)
  - 创建 src/components/admin/PostForm.tsx (title/slug/date/category/content/published)
  - 创建 src/components/admin/DeleteButton.tsx (确认删除 client component)
  - 创建 src/app/admin/posts/page.tsx (投稿一覧表)
  - 创建 src/app/admin/posts/new/page.tsx (新規投稿)
  - 创建 src/app/admin/posts/[id]/edit/page.tsx (投稿編集)
- **验收标准**: 完整 CRUD 循环 (新規→一覧→編集→削除)

---

## Phase 11: 会社情報 + お問い合わせ管理 [FR-CMS-006/007]

### 11.1 会社情報管理
- **描述**: 公司信息和沿革的管理界面
- **Actor**: Admin
- **Priority**: P2
- **依赖**: 9.1
- **子功能**:
  - 创建 src/app/admin/_actions/company.ts (updateCompanyInfo, updateCompanyHistory)
  - 创建 src/components/admin/CompanyInfoForm.tsx (inline key-value 编辑)
  - 创建 src/components/admin/CompanyHistoryForm.tsx (可增删列表)
  - 创建 src/app/admin/company/page.tsx (会社情報+沿革编辑器)
- **验收标准**: 编辑后 /about 页面反映变更

### 11.2 お問い合わせ管理
- **描述**: 联系表单提交的查看和管理
- **Actor**: Admin
- **Priority**: P2
- **依赖**: 9.1
- **子功能**:
  - 创建 src/app/admin/_actions/contacts.ts (markAsRead, deleteContact)
  - 创建 src/app/admin/contacts/page.tsx (一覧: 既読/未読表示)
  - 创建 src/app/admin/contacts/[id]/page.tsx (詳細表示)
- **验收标准**: 查看/管理お問い合わせ, 既読/未読切换

---

## Phase 12: 公共面 DB 集成 [FR-CMS-008]

### 12.1 公共页面数据库集成
- **描述**: 替换硬编码数据为 Prisma 查询，保持动画不变
- **Actor**: Visitor
- **Priority**: P1
- **依赖**: 11.1, 11.2
- **子功能**:
  - 创建 src/app/(public)/contact/_actions/submit.ts (公共表单 Server Action)
  - news/page.tsx → Server Component + Client child
  - news/[slug]/page.tsx → Prisma 查询替代 import
  - about/page.tsx → Server Component + client child
  - NewsPreview.tsx 接受 posts prop
  - Services.tsx 接受 services prop
  - 首页 page.tsx 使用 Server wrapper
  - robots.ts 添加 /admin disallow
  - sitemap.ts 动态 slugs from DB
  - 删除 src/lib/news.ts
- **验收标准**: 公共页面外观完全一致, contact 表单存 DB, admin 可看提交

---

## Phase 13: 构建验证 + 最终打磨

### 13.1 构建与运行时验证
- **描述**: 全面验证 + 错误处理 + loading 状态
- **Actor**: 全部
- **Priority**: P1
- **依赖**: 12.1
- **子功能**:
  - npm run build 通过所有路由
  - dev server 无 Runtime Error
  - 所有公共页面 HTTP 200
  - admin 登录流程完整
  - Server Actions 错误处理 (try/catch + revalidatePath)
  - useFormStatus loading 状态
- **验收标准**: L4 验证通过 (Build + Server + Pages + Features)

---

*任务计划 v2.0 - 2026-02-06 | Phase 1-5: 静态官网 | Phase 6-13: CMS + Auth + Admin*
