import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4110 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/cim`);
    const payload = await response.json();

    if (!response.ok || !Array.isArray(payload?.data?.layers) || !Array.isArray(payload?.data?.events)) {
      throw new Error("CIM payload shape is invalid");
    }

    console.log(`cim ok: layers=${payload.data.layers.length} events=${payload.data.events.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
