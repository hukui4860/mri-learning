---
name: mri-session-close
description: >-
  Closes an MRI study session by writing sessions/YYYY-MM-DD notes and updating
  progress/mri-study-tracker.md (dual-write), then listing three next actions.
  Use when the user ends today's study, says session close, 结束学习, 收工,
  or when reminded to dual-write.
---

# MRI Session Close（会话结束双写）

## 何时执行

用户表示今日学习结束，或提醒尚未更新 `sessions/` / `progress/`。

## 步骤

1. **确定日期目录** `sessions/YYYY-MM-DD/`（以实际学习日为准；缺则创建）。
2. **写过程笔记** `session-notes.md`（可复制 `sessions/SESSION-TEMPLATE.md`）：
   - 模块节点（如 M1.3、M3.1）与优先级 P0/P1/P2
   - 深潜进度：对应 `notes/深度包/` 文件与量规 D1–D10 完成了哪些
   - 学了什么、练了什么题、口头验收、错因标签
   - 安全/限值若引用：来源链接或标明「待核验」
3. **更新真相源** `progress/mri-study-tracker.md`：
   - 勾选或调整节点「掌握」与「深度」两列
   - 重算「掌握度总览」与「深度包总览」
   - 追加「最近会话」一行
   - 更新缺口看板（若有）
4. **同步深度索引** `notes/深度包/00-深度包总索引.md`（节点深度状态与路径）。
5. 若本会话做了安全核验：确认 `refs/safety-index.md` 已同步（否则补一行）。
6. **输出收工摘要**（中文，简短）：
   - 今日成果 3 条以内（含深度包路径）
   - **明日 3 个 action**（具体到模块+节点+深度板块）
7. **不复制**版权讲义全文或未授权真题入库。

## 双写完成标准

- [ ] `sessions/YYYY-MM-DD/session-notes.md` 存在且非空
- [ ] `progress/mri-study-tracker.md` 的「最近会话」、掌握度与深度总览已反映本次
- [ ] 若写了深度包：`00-深度包总索引.md` 已同步
- [ ] 已给出明日 3 个 action
- [ ] 若涉及安全数字：`safety-index` 已更新或标待核验

## 反模式

- 只聊天不落盘
- 只改 session 不改 tracker（或反之）
- 把 P2 高级内容误标成主进度完成项而挤占 P0
