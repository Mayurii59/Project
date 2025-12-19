import { spawn } from "child_process";

// This file exists to make `node server.js` work for developers who
// expect to run a JS file to start the frontend. It simply forwards
// to `npm run dev` (Vite). It's ESM because the frontend package.json
// sets "type": "module".

const cmd = process.platform === "win32" ? "npm.cmd" : "npm";
const args = ["run", "dev"];

console.log(`Starting frontend dev server: ${cmd} ${args.join(" ")}`);

const child = spawn(cmd, args, { stdio: "inherit" });

child.on("exit", (code) => {
  process.exit(code ?? 0);
});

child.on("error", (err) => {
  console.error("Failed to start dev server:", err);
  process.exit(1);
});
