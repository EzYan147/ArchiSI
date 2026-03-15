import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4103 });

  try {
    const listResponse = await fetch(`http://127.0.0.1:${port}/api/v1/alerts`);
    const listPayload = await listResponse.json();

    if (!listResponse.ok || !Array.isArray(listPayload?.items) || listPayload.items.length === 0) {
      throw new Error("Alert list payload shape is invalid");
    }

    const targetAlertId = listPayload.items[0].id;
    const ackResponse = await fetch(`http://127.0.0.1:${port}/api/v1/alerts/${targetAlertId}/ack`, {
      method: "POST",
    });
    const ackPayload = await ackResponse.json();

    if (!ackResponse.ok || ackPayload?.data?.status !== "已确认") {
      throw new Error("Alert ack payload shape is invalid");
    }

    console.log(`alerts ok: list=${listPayload.items.length} ack=${ackPayload.data.id}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
