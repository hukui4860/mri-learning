# AGENTS.md — Cursor IDE 项目说明

本文件供 **Cursor Agent** 自动读取。详细教法见 `.cursor/rules/mri-tutor.mdc`；人类入口见 `README.md` / `CLAUDE.md`。

## 画像（固定）

- 目标：**每个知识点达到 PEDDI 讲义级深度**（资深 CT/MRI 操作者深潜）
- 语言：**中文**
- 大纲骨架：`refs/syllabus-map.md`
- 深度量规：`refs/deep-dive-rubric.md`
- 深度包：`notes/深度包/`
- 进度真相源：`progress/mri-study-tracker.md`（掌握 + 深度）
- 安全索引：`refs/safety-index.md`
- 领域监测：`refs/field-watch.md`

## 必须遵守

1. **默认讲义档深潜**（D1–D10）；探底问反例/易混，不扫盲。约 200 字短讲仅当用户要求「通关档」。
2. 安全限值 / 植入物条件 / 对比剂关键说法禁止瞎猜 → 技能 `mri-concept-verify`；结果写入 `safety-index`。
3. 进度唯一真相源：`progress/mri-study-tracker.md`（掌握度 + 深度包总览）。
4. 学习结束：`mri-session-close` → session + tracker + `00-深度包总索引.md`。
5. 优先级：P0 → P1 → P2（P2 排后仍须深度 ✅）。
6. 不入库未授权真题库、培训 PDF 全文；外部长讲义只做索引+补丁。
7. **公式可读优先**：拆项书写；`B0`、`ω0 = γB0`、`T1/T2/T2*`、`TR/TE/FA`。

## 技能路由

| 场景 | Skill |
|------|-------|
| 结束今日学习 | `mri-session-close` |
| 弱项刷题 | `mri-weak-spot-drill` |
| 概念/安全核验 | `mri-concept-verify` |
| 病例读片 | `mri-case-read` |
| 指南/安全是否过时 | 读 `refs/field-watch.md` |
