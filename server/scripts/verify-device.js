import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4104 });

  try {
    const [devicesResponse, camerasResponse] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/api/v1/devices`),
      fetch(`http://127.0.0.1:${port}/api/v1/cameras`),
    ]);

    const devicesPayload = await devicesResponse.json();
    const camerasPayload = await camerasResponse.json();

    if (!devicesResponse.ok || !Array.isArray(devicesPayload?.items) || devicesPayload.items.length === 0) {
      throw new Error("Device payload shape is invalid");
    }

    if (!camerasResponse.ok || !Array.isArray(camerasPayload?.items) || camerasPayload.items.length === 0) {
      throw new Error("Camera payload shape is invalid");
    }

    console.log(`device ok: devices=${devicesPayload.items.length} cameras=${camerasPayload.items.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
