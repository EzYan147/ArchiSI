import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4105 });

  try {
    const [ordersResponse, plansResponse] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/api/v1/work-orders`),
      fetch(`http://127.0.0.1:${port}/api/v1/maintenance-plans`),
    ]);

    const ordersPayload = await ordersResponse.json();
    const plansPayload = await plansResponse.json();

    if (!ordersResponse.ok || !Array.isArray(ordersPayload?.items) || ordersPayload.items.length === 0) {
      throw new Error("Work-order payload shape is invalid");
    }

    if (!plansResponse.ok || !Array.isArray(plansPayload?.items) || plansPayload.items.length === 0) {
      throw new Error("Maintenance-plan payload shape is invalid");
    }

    console.log(`work-orders ok: orders=${ordersPayload.items.length} plans=${plansPayload.items.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
