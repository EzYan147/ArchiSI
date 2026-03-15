import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4101 });

  try {
    const [documentsResponse, drawingsResponse] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/api/v1/documents`),
      fetch(`http://127.0.0.1:${port}/api/v1/drawings`),
    ]);

    const documentsPayload = await documentsResponse.json();
    const drawingsPayload = await drawingsResponse.json();

    if (!documentsResponse.ok || !Array.isArray(documentsPayload?.items) || documentsPayload.items.length === 0) {
      throw new Error("Document payload shape is invalid");
    }

    if (!drawingsResponse.ok || !Array.isArray(drawingsPayload?.items) || drawingsPayload.items.length === 0) {
      throw new Error("Drawing payload shape is invalid");
    }

    console.log(`documents ok: documents=${documentsPayload.items.length} drawings=${drawingsPayload.items.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
