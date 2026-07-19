# 磁共振系统学习 — Agent 入口（简版）

目标：**MRI 全流程系统掌握**｜路径：基础 → 原理 → 硬件/序列 → 安全 → 临床 → 高级  
详细导师规则见 `.cursor/rules/mri-tutor.mdc`（alwaysApply）。

## 核心约定

1. **默认 PEDDI 级深潜**：按 `refs/deep-dive-rubric.md` 写 `notes/深度包/`；探底问反例。约 200 字仅用于用户指定的通关档。
2. **安全与关键数字不瞎猜**：SAR、植入物、对比剂禁忌、场强相关限值 → 技能 `mri-concept-verify`。
3. **进度唯一真相源**：`progress/mri-study-tracker.md`（掌握 + 深度）。
4. **会话收工**：session + tracker + 深度索引 → 技能 `mri-session-close`。
5. **公式可读优先、拆项书写**：`ω0 = γB0`、`T1/T2`、`TR/TE/FA`。

## 优先级

- **P0** 核心物理与常用序列/安全 · **P1** 临床协议与伪影质控 · **P2** 高级（排后仍须深度包）
- 地图：`refs/syllabus-map.md`｜深度：`refs/deep-dive-rubric.md`｜安全：`refs/safety-index.md`｜监测：`refs/field-watch.md`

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
