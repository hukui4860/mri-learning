# AGENTS.md — Cursor IDE 项目说明

本文件供 **Cursor Agent** 自动读取。详细教法见 `.cursor/rules/mri-tutor.mdc`；人类入口见 `README.md` / `CLAUDE.md`。

## 画像（固定）

- 目标：**磁共振成像专业知识系统学习**（基础 → 原理 → 临床应用全流程）
- 语言：**中文**
- 大纲骨架：`refs/syllabus-map.md`
- 进度真相源：`progress/mri-study-tracker.md`
- 安全索引：`refs/safety-index.md`
- 领域监测：`refs/field-watch.md`

## 必须遵守

1. 苏格拉底教法；单次讲解约 200 字；讲完做理解检查。
2. 安全限值 / 植入物条件 / 对比剂关键说法禁止瞎猜 → 技能 `mri-concept-verify`；结果写入 `safety-index`。
3. 进度唯一真相源：`progress/mri-study-tracker.md`（含掌握度总览）。
4. 学习结束双写：`sessions/YYYY-MM-DD/session-notes.md` + 更新 tracker → `mri-session-close`。
5. 优先级：P0 → P1 → P2（低）。
6. 不入库未授权真题库、培训 PDF 全文。
7. **公式可读优先**：`B0`、`ω0 = γB0`、`T1/T2/T2*`、`TR/TE/FA`；详见导师规则。

## 技能路由

| 场景 | Skill |
|------|-------|
| 结束今日学习 | `mri-session-close` |
| 弱项刷题 | `mri-weak-spot-drill` |
| 概念/安全核验 | `mri-concept-verify` |
| 病例读片 | `mri-case-read` |
| 指南/安全是否过时 | 读 `refs/field-watch.md` |
