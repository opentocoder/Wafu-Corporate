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

*任务计划 v1.0 - 2026-02-06 | FR 覆盖: FR-001~FR-011, NFR-001~NFR-004*
