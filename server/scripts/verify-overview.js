import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4100 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/overview`);
    const payload = await response.json();

    if (!response.ok) {
      throw new Error(`Unexpected status ${response.status}`);
    }

    if (!payload?.data?.station?.name || !Array.isArray(payload?.data?.metrics)) {
      throw new Error("Overview payload shape is invalid");
    }

    console.log(`overview ok: ${payload.data.station.name} / metrics=${payload.data.metrics.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
