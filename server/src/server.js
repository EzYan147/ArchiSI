import { fileURLToPath } from "node:url";
import { createApp } from "./app/createApp.js";

const DEFAULT_PORT = Number(process.env.PORT ?? 4000);

export async function startServer(options = {}) {
  const port = Number(options.port ?? DEFAULT_PORT);
  const app = createApp();

  await new Promise((resolve) => {
    app.listen(port, () => resolve(undefined));
  });

  return {
    server: app,
    port,
  };
}

const entryFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === entryFilePath) {
  startServer().then(({ port }) => {
    console.log(`ArchSI server listening on http://localhost:${port}`);
  });
}
