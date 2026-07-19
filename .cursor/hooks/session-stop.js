#!/usr/bin/env node
/**
 * stop：若本会话讨论了学习但未改 sessions/ 或 progress/，提醒执行 mri-session-close。
 * Windows 注意：followup_message 偶发未被捕获，失败时应 fail-open 输出 {}。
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

function latestMtime(dir) {
  let latest = 0;
  try {
    const walk = (p) => {
      for (const ent of fs.readdirSync(p, { withFileTypes: true })) {
        const full = path.join(p, ent.name);
        if (ent.isDirectory()) walk(full);
        else {
          const st = fs.statSync(full);
          if (st.mtimeMs > latest) latest = st.mtimeMs;
        }
      }
    };
    if (fs.existsSync(dir)) walk(dir);
  } catch {
    /* ignore */
  }
  return latest;
}

async function main() {
  const raw = await readStdin();
  let input = {};
  try {
    input = raw ? JSON.parse(raw) : {};
  } catch {
    input = {};
  }

  const loopCount = Number(input.loop_count || 0);
  const status = input.status || "completed";

  if (status !== "completed" || loopCount > 0) {
    process.stdout.write("{}");
    process.exit(0);
  }

  const root = process.cwd();
  const sessionsM = latestMtime(path.join(root, "sessions"));
  const progressM = latestMtime(path.join(root, "progress"));
  const newest = Math.max(sessionsM, progressM);
  const fiveMinutes = 5 * 60 * 1000;
  const recentlyUpdated = newest > 0 && Date.now() - newest < fiveMinutes;

  if (recentlyUpdated) {
    process.stdout.write("{}");
    process.exit(0);
  }

  const followup_message = [
    "【MRI stop hook】检测到本会话结束前 5 分钟内未更新 `sessions/` 或 `progress/`。",
    "若本轮讨论了考点：请执行技能 **mri-session-close**（双写 session-notes + mri-study-tracker），并给出明日 3 个 action。",
    "若本轮不是学习会话（例如只改配置），回复「跳过双写」即可。",
  ].join(" ");

  process.stdout.write(JSON.stringify({ followup_message }));
  process.exit(0);
}

main().catch(() => {
  process.stdout.write("{}");
  process.exit(0);
});
