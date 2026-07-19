---
name: mri-case-read
description: >-
  Guides MRI clinical case discussion with a fixed scoring-style skeleton:
  clinical question, sequence choice, key signs, differentials, protocol notes.
  Use when the user asks for 病例, 读片, case, or protocol discussion.
---

# MRI Case Read（病例读片骨架）

## 何时执行

用户给出病例场景（症状/部位/已有序列），或要求「按骨架讲协议/读片」。

## 固定骨架（按序输出）

1. **临床问题**：这张 MRI 要回答什么？
2. **序列选择**：必选序列 + 可选序列（对应权重/技术）
3. **关键征象**：按序列列出「看什么」
4. **鉴别要点**：2–4 条，抓住可区分点
5. **协议注意**：层厚/方位/脂肪抑制/对比剂/伪影防控（数字慎用，须核验则标注）
6. **理解检查**：1 个短问（例如「为什么这里要用 FLAIR？」）

## 分系统提示（可选用）

| 系统 | 额外提醒 |
|------|----------|
| 神经 | 卒中时间窗逻辑；出血序列组合 |
| 腹盆 | 动态时相目的；屏气/触发 |
| 骨肌 | 线圈与方位；液体敏感序列 |
| 心脏 | 功能 vs 组织特征序列分工 |

## 注意

- 讲解总量仍宜分块；骨架可先列标题再逐段展开。
- 不编造具体患者隐私信息；教学病例用虚构或公开教学生成场景。
- 收工时提醒 `mri-session-close`，把病例归属到 M7.x。
