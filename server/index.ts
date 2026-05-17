import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

async function bootstrap() {
  const app = express();
  const server = createServer(app);

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: false, // Disabled for static SPA serving simplicity unless configured
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Static files serving
  const staticPath = IS_PRODUCTION
    ? path.resolve(__dirname, "public")
    : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // SPA fallback
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  // Global error handler
  app.use(
    (
      err: Error,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      console.error(`[Server Error]: ${err.message}`);
      res.status(500).send("Internal Server Error");
    }
  );

  server.listen(PORT, () => {
    console.log(`🚀 Server gracefully started on port ${PORT}`);
    console.log(
      `🌍 Environment: ${IS_PRODUCTION ? "Production" : "Development"}`
    );
  });

  // Graceful shutdown
  const shutdown = () => {
    console.log("Shutting down server...");
    server.close(() => {
      console.log("Server closed.");
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

bootstrap().catch(err => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
