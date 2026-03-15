import { spawn } from "node:child_process";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";
const scripts = [
  "server:verify",
  "server:verify:park",
  "server:verify:building",
  "server:verify:document",
  "server:verify:model",
  "server:verify:alert",
  "server:verify:device",
  "server:verify:lease",
  "server:verify:energy",
  "server:verify:miniapp",
  "server:verify:cim",
  "server:verify:auth",
  "server:verify:realtime",
];

function runScript(scriptName) {
  return new Promise((resolve, reject) => {
    const child =
      process.platform === "win32" && scriptName === "build"
        ? spawn(
            "C:\\windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe",
            ["-Command", `${npmCommand} run ${scriptName}`],
            {
              stdio: "inherit",
              shell: false,
            },
          )
        : process.platform === "win32"
          ? spawn(process.env.ComSpec || "cmd.exe", ["/d", "/s", "/c", `${npmCommand} run ${scriptName}`], {
              stdio: "inherit",
              shell: false,
            })
          : spawn(npmCommand, ["run", scriptName], {
              stdio: "inherit",
              shell: false,
            });

    child.on("exit", (code) => {
      if (code === 0) {
        resolve(undefined);
        return;
      }

      reject(new Error(`Script failed: ${scriptName}`));
    });

    child.on("error", reject);
  });
}

async function main() {
  for (const scriptName of scripts) {
    console.log(`\n>>> ${scriptName}`);
    await runScript(scriptName);
  }

  console.log("\nAll module verification steps passed. Run `npm.cmd run build` before release.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
