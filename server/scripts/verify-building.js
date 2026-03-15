import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4108 });

  try {
    const listResponse = await fetch(`http://127.0.0.1:${port}/api/v1/zones`);
    const listPayload = await listResponse.json();

    if (!listResponse.ok || !Array.isArray(listPayload?.items) || listPayload.items.length === 0) {
      throw new Error("Zone list payload shape is invalid");
    }

    const detailId = listPayload.items[0].id;
    const detailResponse = await fetch(`http://127.0.0.1:${port}/api/v1/zones/${detailId}`);
    const detailPayload = await detailResponse.json();

    if (!detailResponse.ok || detailPayload?.data?.id !== detailId) {
      throw new Error("Zone detail payload shape is invalid");
    }

    console.log(`zone ok: list=${listPayload.items.length} detail=${detailPayload.data.id}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
