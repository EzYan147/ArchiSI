import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4102 });

  try {
    const [sceneResponse, ifcResponse, modelsResponse, floorsResponse] = await Promise.all([
      fetch(`http://127.0.0.1:${port}/api/v1/models/scene`),
      fetch(`http://127.0.0.1:${port}/api/v1/models/ifc`),
      fetch(`http://127.0.0.1:${port}/api/v1/models`),
      fetch(`http://127.0.0.1:${port}/api/v1/models/model-wuhan-xkt/floors`),
    ]);

    const scenePayload = await sceneResponse.json();
    const ifcPayload = await ifcResponse.json();
    const modelsPayload = await modelsResponse.json();
    const floorsPayload = await floorsResponse.json();

    if (!sceneResponse.ok || !scenePayload?.data?.focusedZone) {
      throw new Error("Scene payload shape is invalid");
    }

    if (!ifcResponse.ok || !ifcPayload?.data?.sampleFile) {
      throw new Error("IFC payload shape is invalid");
    }

    if (!modelsResponse.ok || !Array.isArray(modelsPayload?.items) || modelsPayload.items.length === 0) {
      throw new Error("Models payload shape is invalid");
    }

    if (!floorsResponse.ok || !Array.isArray(floorsPayload?.items) || floorsPayload.items.length === 0) {
      throw new Error("Floors payload shape is invalid");
    }

    console.log(
      `models ok: models=${modelsPayload.items.length} scene=${scenePayload.data.focusedZone} floors=${floorsPayload.items.length}`,
    );
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
