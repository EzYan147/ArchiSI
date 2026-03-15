import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4106 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/energy/overview`);
    const payload = await response.json();

    if (!response.ok || !payload?.data?.summary?.todayTotal || !Array.isArray(payload?.data?.trend)) {
      throw new Error("Energy payload shape is invalid");
    }

    console.log(`energy ok: total=${payload.data.summary.todayTotal} trend=${payload.data.trend.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
