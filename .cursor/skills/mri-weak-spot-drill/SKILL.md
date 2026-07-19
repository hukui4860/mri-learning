---
name: mri-weak-spot-drill
description: >-
  Drills weak spots from progress/mri-study-tracker.md with 5-10 concept or
  protocol questions and error-cause tags for MRI systematic study. Use when the
  user asks for 弱项, 错题练, drill, or gap practice.
---

# MRI Weak Spot Drill（弱项突击）

## 步骤

1. 读取 `progress/mri-study-tracker.md`：高严重缺口、掌握度低的节点。
2. 优先顺序：**P0 缺口 → P1 缺口 →（可选）P2**。
3. 出题 **5–10 道**（概念判断 / 参数方向 / 伪影对策 / 安全筛查）；题干自拟，不粘贴未授权真题原文。
4. 用户作答后批改；每题标注错因标签之一：
   - `概念混淆` / `参数方向反了` / `序列张冠李戴` / `安全流程漏项` / `审题不清` / `数字未核验`
5. 将本轮结果摘要写入当日 `sessions/.../session-notes.md`（若无则创建草稿），并提醒收工时跑 `mri-session-close`。
6. 涉及具体安全限值/植入物条件时先遵循 `mri-concept-verify`。

## 输出格式

```markdown
## 弱项来源
- Tracker 缺口：...

## 题目
1. （概念）...
2. （参数）...

## 批改与错因
| 题号 | 对错 | 错因标签 | 要点 |
|------|------|----------|------|
```

## 注意

讲解仍遵守约 200 字；可分题讲。参数题强调「方向与权衡」，避免假装存在唯一厂商参数。
