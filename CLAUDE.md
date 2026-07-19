# 磁共振系统学习 — Agent 入口（简版）

目标：**MRI 全流程系统掌握**｜路径：基础 → 原理 → 硬件/序列 → 安全 → 临床 → 高级  
详细导师规则见 `.cursor/rules/mri-tutor.mdc`（alwaysApply）。

## 核心约定

1. **苏格拉底**教法；讲解约 **200 字**；必做理解检查。
2. **安全与关键数字不瞎猜**：SAR、植入物、对比剂禁忌、场强相关限值 → 技能 `mri-concept-verify`。
3. **进度唯一真相源**：`progress/mri-study-tracker.md`。
4. **会话双写**：`sessions/YYYY-MM-DD/session-notes.md` + 更新 tracker → 技能 `mri-session-close`。
5. **公式可读优先**：`ω0 = γB0`、`T1/T2`、`TR/TE/FA`（见导师规则与 `refs/symbol-glossary.md`）。

## 优先级

- **P0** 核心物理与常用序列/安全 · **P1** 临床协议与伪影质控 · **P2** 高级/研究向（低优先级）
- 地图：`refs/syllabus-map.md`｜安全：`refs/safety-index.md`｜监测：`refs/field-watch.md`｜资源：`refs/resource-index.md`

## 项目 Skills

| Skill | 何时用 |
|-------|--------|
| `mri-session-close` | 结束今日学习、强制双写 |
| `mri-weak-spot-drill` | 按 tracker 缺口练题 |
| `mri-concept-verify` | 安全限值 / 关键参数说法核验 |
| `mri-case-read` | 临床病例读片与协议讨论骨架 |

## Hooks

- `sessionStart`：注入学习画像、tracker / syllabus / safety / field-watch 路径
- `stop`：若未更新 sessions/progress，提醒执行 `mri-session-close`

## 刻意不做

- 不把未授权真题库、培训 PDF 全文入库
- 不默认开发刷题 App 或重建算法工程（除非用户另行要求）
- 不把 P2 研究向内容挤占 P0 主进度
- 不把未核验安全数字写进「已掌握」
