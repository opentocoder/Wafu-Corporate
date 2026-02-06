# 和風企業官網 - Claude 开发指令

> **CAS (Claude Autonomy System) 自主开发系统**
>
> **核心原则：完全自主交付！用户只要完美成品！**

---

## 🚨 完全自主原则

用户确认计划后就离开了，**绝对不会回答任何问题**！

必须 100% 自主完成：功能可用、无 Bug、无安全问题、代码质量高。

---

## 👥 CAS 角色系统

| 角色 | 运行环境 | 职责 |
|------|----------|------|
| **Commander** | Manjaro 主机 | 验收任务、分配工作、质量把关、**不写代码** |
| **Worker** | Ubuntu-dev | 写代码、运行测试、更新进度 |
| **单人模式** | 当前环境 | 一人身兼两职，自己开发自己验收 |

### 工作流程

```
Commander 分配任务 → Worker 执行 → Commander 验收（L3/L4 验证）
     ↑                                    ↓
     └────────── 不通过则返工 ────────────┘
```

**验收标准**: 功能可用 + 测试通过 + 无安全问题 + 浏览器验证(Web)

---

## 📚 Skills 系统（重要！）

**每个任务开始前必须先读取对应 Skill！**

```
Read: $CAS_ROOT/plugins/cas-loop/skills/skills-index.md
```

| 任务类型 | 自动读取 Skill |
|----------|---------------|
| 数据库设计 | `database/schema-designer` |
| React/UI | `frameworks/react-best-practices` + `design/frontend-design` |
| 验收任务 | `testing/acceptance-test` |
| Bug 修复 | `debugging/bug-fix` |

---

## 🔄 Phase 检查点

**每完成一个 Phase 必须：**
1. 更新 `progress.md` 标记完成
2. 更新 `.cas/context.json` 记录决策
3. `git commit -m "Phase X: xxx 完成"`
4. 运行验证（Web: 必须达到 L3）

---

## 📋 每次对话开始

1. 读 `progress.md` → 当前进度
2. 读 `task_plan.md` → 下一个任务
3. 读 `PROJECT-SPEC.md` → 技术规格（如有）
4. 读 Skills 索引 → 了解自动触发规则
5. 启动: `/cas-loop:cas-loop`

---

## 📁 项目信息

- **项目**: 和風企業官網
- **技术栈**: Next.js+TypeScript+Tailwind
- **模式**: team

## ⚡ 快速命令

| 命令 | 说明 |
|------|------|
| `/cas-loop:cas-loop` | 启动自动循环（单人模式） |
| `/cas-loop:commander` | 启动总指挥（Manjaro） |
| `/cas-loop:worker` | 启动员工（Ubuntu-dev） |
| `/cas-loop:status` | 查看当前状态 |
| `/cas-loop:recover` | 恢复会话上下文 |

---
*CAS v1.2 - 完全自主交付*
