import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const bun = process.platform === "win32" ? "bun.exe" : "bun";

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    ...options,
  });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(bun, ["run", "build"], {
  env: { ...process.env, CAPACITOR_BUILD: "true" },
});
run(bun, ["x", "cap", "sync", "android"]);

if (!process.argv.includes("--sync-only")) {
  const wrapper = process.platform === "win32" ? "gradlew.bat" : "gradlew";
  run(path.join(root, "android", wrapper), ["assembleDebug"], {
    cwd: path.join(root, "android"),
  });
}
