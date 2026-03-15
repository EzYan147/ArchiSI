import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4112 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/realtime/bootstrap?stationId=station_wuhan`);
    const payload = await response.json();

    if (!response.ok || !payload?.data?.wsUrl || !Array.isArray(payload?.data?.channels)) {
      throw new Error("Realtime payload shape is invalid");
    }

    console.log(
      `realtime ok: channels=${payload.data.channels.length} alerts=${payload.data.snapshot.alerts.length} workOrders=${payload.data.snapshot.workOrders.length}`,
    );
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
