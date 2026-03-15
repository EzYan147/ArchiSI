import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4109 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/mobile-inspection/overview`);
    const payload = await response.json();

    if (!response.ok || !payload?.data?.staff?.activeToday || !Array.isArray(payload?.data?.tools)) {
      throw new Error("Mobile-inspection payload shape is invalid");
    }

    console.log(`mobile-inspection ok: active=${payload.data.staff.activeToday} tools=${payload.data.tools.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
