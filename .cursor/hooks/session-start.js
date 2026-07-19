#!/usr/bin/env node
/**
 * sessionStart：注入 MRI 学习画像、进度/监测路径等上下文。
 * 输出：{ env, additional_context }
 */
const fs = require("fs");
const path = require("path");

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (c) => (data += c));
    process.stdin.on("end", () => resolve(data));
    setTimeout(() => resolve(data), 2000);
  });
}

function findWatchDate(repoRoot) {
  const p = path.join(repoRoot, "refs", "field-watch.md");
  try {
    const text = fs.readFileSync(p, "utf8");
    const m = text.match(/\|\s*(\d{4}-\d{2}-\d{2})\s*\|/);
    return m ? m[1] : "未知";
  } catch {
    return "文件不存在";
  }
}

function listRecentSessions(repoRoot, n = 3) {
  const root = path.join(repoRoot, "sessions");
  try {
    const dates = fs
      .readdirSync(root, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(d.name))
      .map((d) => d.name)
      .sort()
      .reverse()
      .slice(0, n);
    if (dates.length === 0) return "（尚无历史会话）";
    return dates
      .map((d) => {
        const note = path.join("sessions", d, "session-notes.md");
        return `- ${note}`;
      })
      .join("\n");
  } catch {
    return "（sessions 目录不可读）";
  }
}

async function main() {
  await readStdin();
  const repoRoot = process.cwd();
  const watchDate = findWatchDate(repoRoot);
  const recent = listRecentSessions(repoRoot, 3);

  const additional_context = [
    "## MRI 系统学习会话上下文（sessionStart hook）",
    "",
    "- 目标：**磁共振成像专业知识系统掌握**",
    "- 路径：基础 → 原理 → 硬件/序列 → 安全 → 临床 → 高级",
    "- 进度真相源：`progress/mri-study-tracker.md`",
    "- 大纲地图：`refs/syllabus-map.md`",
    "- 安全索引：`refs/safety-index.md`",
    `- field-watch 上次日志日期：${watchDate}`,
    "- 安全/限值必须走 `mri-concept-verify`；结束学习走 `mri-session-close`",
    "",
    "### 最近会话路径",
    recent,
  ].join("\n");

  const out = {
    env: {
      MRI_GOAL: "系统掌握",
      MRI_TRACKER: "progress/mri-study-tracker.md",
      MRI_WATCH: "refs/field-watch.md",
      MRI_SYLLABUS: "refs/syllabus-map.md",
      MRI_SAFETY: "refs/safety-index.md",
    },
    additional_context,
  };

  process.stdout.write(JSON.stringify(out));
  process.exit(0);
}

main().catch(() => {
  process.stdout.write("{}");
  process.exit(0);
});
