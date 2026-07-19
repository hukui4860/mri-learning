# 磁共振系统学习库

面向 **磁共振成像（MRI）全流程系统学习** 的 Cursor 工作区：基础知识 → 核心原理 → 硬件与序列 → 安全 → 临床应用 → 高级技术。  
方法骨架借鉴 [CFP-Study](https://github.com/chenran818/CFP-Study)（苏格拉底导师 + 会话归档 + 单一进度表），并启用 Rules / Skills。

**默认学习深度 = PEDDI 讲义级**（机制拆路、公式拆项、机旁反例、易混清单、口头可验收）。量规见 `refs/deep-dive-rubric.md`，产出在 `notes/深度包/`。适合已有 CT/MRI 操作经验、需要深度学习的学习者；通关式短讲仅在明确要求「只要摘要」时使用。

> 说明：你提供的 `https://github.com/hukui4860/-` 当前为 404；本库按 CFP 方法 + 本机「注册核安全工程师考试」项目的 Cursor 工程化实践搭建。若另有正确仓库地址，可再对齐其目录习惯。

## 快速开始（每日怎么用）

1. 用 **Cursor** 打开本目录（务必以此文件夹为工作区根）。
2. 新开 Agent 对话；项目规则 `.cursor/rules/mri-tutor.mdc` 与 `AGENTS.md` 会自动生效。
3. 用自然语言开始学习，例如：
   - 「今天学 Larmor 进动与共振条件，先问我已知什么」
   - 「按 tracker 薄弱点练 8 道概念题」→ 触发技能 `mri-weak-spot-drill`
   - 「这道颅脑病例按读片骨架讲」→ `mri-case-read`
   - 「核验 SAR / 植入物相关安全限值说法」→ `mri-concept-verify`
4. **学完必说**：「执行 mri-session-close」→ 写入 `sessions/YYYY-MM-DD/` 并更新 `progress/mri-study-tracker.md`。
5. 进度只认 tracker；复习时说「根据最近会话和缺口安排今天内容」。

## 目录说明

| 路径 | 作用 |
|------|------|
| `progress/mri-study-tracker.md` | **唯一进度真相源**（阶段 A/B/C、模块掌握度） |
| `sessions/` | 按日过程归档；模板见 `SESSION-TEMPLATE.md` |
| `notes/` | 公式卡 / 对比表 / 复习笔记（可反复默写，非进度真相源） |
| `notes/深度包/` | **PEDDI 级深度讲义**（每节点一包；总索引 `00-深度包总索引.md`） |
| `refs/deep-dive-rubric.md` | 讲义档验收量规（D1–D10） |
| `refs/syllabus-map.md` | 全流程大纲地图（模块与优先级） |
| `refs/symbol-glossary.md` | MRI 符号与可读写法约定 |
| `refs/resource-index.md` | 公开学习资源索引（不含版权教材全文） |
| `refs/safety-index.md` | 安全/关键说法索引与核验状态（对齐 NSE `law-index`） |
| `refs/field-watch.md` | 指南/安全/对比剂监测清单（对齐 NSE `official-watch`） |
| `.cursor/rules/mri-tutor.mdc` | 全局导师规则 |
| `.cursor/skills/` | session-close / weak-spot-drill / concept-verify / case-read |
| `.cursor/hooks.json` | sessionStart 注入画像；stop 提醒双写 |

## 学习优先级

| 优先级 | 范围 |
|--------|------|
| **P0** | 物理基础、弛豫与对比、空间编码与 k-space、常用序列、安全基础 |
| **P1** | 硬件与参数权衡、伪影与质控、对比剂、各系统临床协议与读片逻辑 |
| **P2** | 高级技术深挖（fMRI 实验设计、压缩感知细节、研究级定量等）— 学有余力 |

## 公式书写约定（项目级）

优先可读：`B0`、`ω0 = γB0`、`T1` / `T2` / `T2*`、`TR` / `TE` / `FA`、`SE` / `GRE`；对话与笔记中**不要**默认堆难读 LaTeX。完整表见 `.cursor/rules/mri-tutor.mdc` 与 `refs/symbol-glossary.md`。

## 权威与核验

- 安全限值、植入物条件、对比剂禁忌等：**禁止瞎猜**，走 `mri-concept-verify`。
- 优先公开源：教材章节、学会指南摘要页、设备厂商公开安全说明、国家标准公开文本。
- 无法核验时标 **「待核验」**，并给出检索入口。

## 资料策略

- 大纲：以 `refs/syllabus-map.md` 为学习骨架（非某一本教材目录的机械复制）。
- 授权讲义 / PDF 放本地 `materials/`（见 `.gitignore`），**不入库**版权全文与未授权题库。

## 建议对话口令（可复制）

| 你想做的事 | 对 Agent 说 |
|------------|-------------|
| 开新课（深潜） | 「按 deep-dive-rubric，今天把 M? 写成讲义档深度包」 |
| 开新课（摘要） | 「只要通关档摘要」——例外，不标深度 ✅ |
| 收工双写 | 「执行 mri-session-close」 |
| 刷弱项 | 「执行 mri-weak-spot-drill」 |
| 病例读片 | 「执行 mri-case-read，神经系统」 |
| 查安全/参数说法 | 「执行 mri-concept-verify：……」 |
| 看进度 | 「读 tracker，告诉我今天最该补哪一块」 |
| 查监测表 | 「读 field-watch，看看安全/对比剂有没有待跟进」 |

## Hooks 说明（Windows）

- 依赖本机 `node`（已按 `node .cursor/hooks/*.js` 配置）。
- **务必以本目录为 Cursor 工作区根**，否则会触发其他项目（如 NSE）的 stop hook。
- `sessionStart` 的 `additional_context` 在部分 Cursor 版本可能因时序未注入；`env` 变量仍会设置。
- `stop` 的 `followup_message` 在 Windows 上偶发未被捕获；若未自动提醒，请手动调用 `mri-session-close`。

## 仓库说明

本库存方法、进度与公开索引。授权教材放本地且勿提交。后期若要公开到 GitHub，在仓库 Settings 中调整可见性即可。
