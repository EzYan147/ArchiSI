import { startServer } from "../src/server.js";

async function main() {
  const { server, port } = await startServer({ port: 4111 });

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/v1/me`);
    const payload = await response.json();

    if (!response.ok || !payload?.data?.user?.name || !Array.isArray(payload?.data?.permissions)) {
      throw new Error("Auth payload shape is invalid");
    }

    console.log(`auth ok: user=${payload.data.user.name} permissions=${payload.data.permissions.length}`);
  } finally {
    await new Promise((resolve) => server.close(() => resolve(undefined)));
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
