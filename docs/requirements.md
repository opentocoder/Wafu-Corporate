# 需求文档 - 和風企業官網

## Project Overview

构建一个具有日本古风美学的通用企业官方网站。设计灵感来自百年温泉旅馆（星のや、佐嘉平川屋等），使用传统和色配色、明朝体字体、纵书排版。纯日语，Next.js 15 + TypeScript + Tailwind CSS v4。

## Actors

| Actor | Description | Permissions |
|-------|-------------|-------------|
| Visitor | 网站访客 | 浏览所有页面、提交联系表单 |

> 注意: 这是一个纯展示型企业官网，无后台管理、无用户认证系统。

## Functional Requirements

### FR-001: Hero 区域（トップ）
- **描述**: 首页全屏英雄区域，营造沉浸式第一印象
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 全屏背景图片（100vh 高度，object-cover）
  - 纵书日语主标题 (writing-mode: vertical-rl)，使用 Shippori Mincho 字体
  - 副标题或品牌标语（横书，Noto Serif JP）
  - 半透明深色叠加层确保文字可读性
  - 底部滚动指示器（细线 + 动画）
  - 页面加载时文字淡入动画 (Framer Motion)
  - 响应式：Mobile 下纵书改为横书

### FR-002: 导航系统（ナビゲーション）
- **描述**: 全站导航，固定顶部，和风极简设计
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 固定顶部导航栏 (position: fixed/sticky)
  - Logo 区域（家纹风印章设计，左侧）
  - 桌面端：横向菜单链接（コンセプト/事業内容/会社概要/お知らせ/アクセス/お問い合わせ）
  - Mobile 端：汉堡菜单按钮 + 全屏菜单覆盖层
  - 滚动后导航栏背景变半透明（scroll 事件）
  - 当前页面高亮指示
  - 平滑滚动到对应锚点（首页为单页滚动）

### FR-003: コンセプト区域（理念/品牌故事）
- **描述**: 品牌理念展示区域，传达企业核心价值观
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 和纸纹理背景（CSS 重复纹理，低透明度）
  - 纵书 + 横书混合排版
  - 主要标题使用 Zen Old Mincho 展示字体
  - 大量留白 (ma 空间，padding >= 80px)
  - 非对称布局（图片偏左/右，文字对侧）
  - GSAP ScrollTrigger 淡入效果（滚动时内容浮现）
  - 金色装饰线分隔元素

### FR-004: 事業内容区域（服务展示）
- **描述**: 展示企业核心业务/服务，便当盒式网格布局
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 区域标题（纵书，金色装饰线下方）
  - 3 列服务卡片网格（桌面端），2 列（平板），1 列（手机）
  - 每张卡片：图片 + 明朝体标题 + 简短描述
  - 悬停效果：图片微缩放 + 文字淡入
  - 卡片之间使用细线或间距分隔
  - 示例服务数据 3-6 项

### FR-005: 会社概要页面
- **描述**: 公司基本信息展示页面
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 公司信息表格（定义列表 dl/dt/dd 或 table）：社名、所在地、設立、代表者、資本金、事業内容、従業員数、TEL、FAX
  - 沿革（历史）时间线：年份 + 事件，竖线连接
  - 代表者致辞区块：照片（圆形或方形）+ 致辞文字
  - 和纸背景纹理

### FR-006: お知らせ（新闻公告）
- **描述**: 企业新闻列表和详情页
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 列表页：日期 (YYYY.MM.DD) + 分类标签 + 标题，每行一条
  - 水平线分隔每条新闻
  - 分类标签样式（お知らせ、イベント、メディア 等）
  - 详情页：标题 + 日期 + 分类 + 正文内容
  - 动态路由 /news/[slug]
  - 示例数据 3-5 条新闻（硬编码 JSON 数据）
  - 返回列表按钮

### FR-007: アクセス页面（交通方式）
- **描述**: 公司位置和交通方式展示
- **Actor**: Visitor
- **Priority**: P2
- **子功能**:
  - 嵌入式地图（Google Maps iframe 或静态地图图片）
  - 地址信息（日语格式：〒邮编 + 都道府县 + 市区 + 番地）
  - 交通方式说明：电车（最近站 + 步行分钟）、车（IC 出口 + 车程）、巴士路线
  - 电话番号突出显示（可点击 tel: 链接）

### FR-008: お問い合わせ表单
- **描述**: 联系我们表单页面
- **Actor**: Visitor
- **Priority**: P2
- **子功能**:
  - 表单字段：お名前（必填）、フリガナ、メールアドレス（必填，邮箱格式验证）、お電話番号、お問い合わせ種別（下拉选择）、お問い合わせ内容（textarea，必填）
  - 客户端表单验证（必填项 + 邮箱格式）
  - 提交按钮（朱色，和风样式）
  - 提交成功提示信息
  - 和风简约设计（无花哨装饰，明朝体标签）

### FR-009: Footer（フッター）
- **描述**: 网站页脚
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - 深色背景 (鉄紺 #17184B)
  - Logo（白色/金色版本）
  - 导航链接复制（与 Header 一致）
  - 公司基本信息（社名、地址、电话）
  - Copyright 日英双语 (© 2026 株式会社サンプル All Rights Reserved.)
  - SNS 链接图标（可选）

### FR-010: 动画与交互体验
- **描述**: 全站动画效果，营造和风雅致感
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - Lenis 流畅滚动 (lerp: 0.1, duration: 1.2)
  - GSAP ScrollTrigger 各区域淡入 (opacity + translateY, power2.out, 0.8-1.2s)
  - Hero 文字逐字显现效果
  - 图片视差效果（低强度 0.1-0.3）
  - 页面切换过渡动画 (Framer Motion, fade, 0.6-0.8s)
  - 禁止弹跳/弹性动画，只用缓慢有机的缓动

### FR-011: 响应式设计
- **描述**: 三断点响应式适配
- **Actor**: Visitor
- **Priority**: P1
- **子功能**:
  - Desktop >= 1280px: 完整体验，纵书文字，多列布局
  - Tablet 768-1279px: 保持纵书，2 列布局
  - Mobile < 768px: 纵书改横书，单列布局，汉堡菜单
  - 图片响应式 (next/image sizes 属性)
  - 字体大小响应式 (clamp())

## Non-Functional Requirements

### NFR-001: 性能
- Lighthouse Performance >= 90
- LCP < 2.5s
- CLS < 0.1
- 日文字体使用 unicode-range 自动子集化，preload: false
- 图片使用 AVIF/WebP 格式

### NFR-002: SEO
- Next.js Metadata API 静态+动态元数据
- JSON-LD 结构化数据 (Corporation schema)
- sitemap.xml + robots.txt 自动生成
- lang="ja", locale: 'ja_JP'
- 日语 meta description 80-120 字

### NFR-003: 无障碍 (a11y)
- 所有图片有 alt 文字（日语）
- 键盘导航支持
- 颜色对比度符合 WCAG AA
- 纵书文字有语义化 HTML

### NFR-004: 兼容性
- Chrome、Safari、Firefox 最新版
- iOS Safari、Android Chrome
- CSS writing-mode 兼容性处理

## Constraints

- 纯前端展示网站，无后端 API / 数据库
- 新闻数据使用硬编码 JSON（不需要 CMS）
- 联系表单仅前端验证（不实际发送邮件）
- 图片使用 Unsplash/Pexels 免费素材

## Assumptions

- 企业名称使用占位符「株式会社サンプル」
- 所有文案使用日语示例文本
- 地图使用东京某地址作为示例

## Out of Scope

- 用户认证/登录系统
- 后台管理系统 (CMS)
- 多语言支持（仅日语）
- 电商功能
- 实际邮件发送
- 数据库集成
- 博客/评论功能

---

*需求文档 v1.0 - 2026-02-06*
