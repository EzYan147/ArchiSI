import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4107 });

  try {
    const [summaryResponse, deliveryResponse] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/api/v1/station/summary`),
      fetch(`http://127.0.0.1:${port}/api/v1/station/maintenance-programs`),
    ]);

    const summaryPayload = await summaryResponse.json();
    const deliveryPayload = await deliveryResponse.json();

    if (!summaryResponse.ok || !summaryPayload?.data?.name) {
      throw new Error("Station summary payload shape is invalid");
    }

    if (!deliveryResponse.ok || !Array.isArray(deliveryPayload?.data) || deliveryPayload.data.length === 0) {
      throw new Error("Maintenance program payload shape is invalid");
    }

    console.log(`station ok: name=${summaryPayload.data.name} programs=${deliveryPayload.data.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
