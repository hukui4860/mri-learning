---
name: mri-concept-verify
description: >-
  Verifies MRI safety limits, implant conditions, contrast contraindications,
  and other critical numeric claims via authoritative public sources before
  teaching. Use when citing SAR, 植入物, 对比剂禁忌, 限值, or when the user asks
  to 核验.
---

# MRI Concept Verify（概念/安全核验）

## 触发条件（任一即强制）

- SAR / 射频加热相关**具体限值**
- 植入物 MR 条件（Safe / Conditional / Unsafe）及**条件参数**
- 对比剂禁忌、肾功能相关阈值、妊娠相关硬性说法
- 指南中的分级数字、推荐强度若当作考点断言

## 步骤

1. 明确待核验命题（一句话 + 关键数字/条件）。
2. 检索公开权威源（优先顺序）：
   1. 学会指南公开摘要 / 官方安全说明
   2. 国家标准或监管公开文本
   3. 设备/植入物厂商公开条件页（型号级）
3. **输出模板**：

```markdown
## 核验结论
- 命题：...
- 结论：已核验 / 待核验 / 与旧记忆冲突
- 要点：（短复述，勿整章粘贴）
- 来源：[标题](URL)（日期若可知）
- 大纲映射：模块节点（见 syllabus-map）
```

4. 同步（双索引，对齐 NSE `law-index` 习惯）：
   - 必写：`refs/safety-index.md`「核验记录」+ 对应议题状态（已核验/待核验/已修订待对照）
   - 可选：`refs/resource-index.md`「核验记录」留资源向备注
5. 若检索失败：标 **待核验**，给出拟检索关键词与入口，**禁止假装已确认**。
6. 领域级变化（指南换版感）记入 `refs/field-watch.md` 检查日志。

## 反模式

- 用「一般都是……」代替核验
- 把某一厂家默认参数当成普适真理
- 用研究论文结论直接替代临床安全条件
