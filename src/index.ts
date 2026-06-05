import express from "express";
import "dotenv/config";
import { checkDatabaseConnection, closeDatabaseConnection } from "./db";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Server is running"
  });
});

app.get("/health/db", async (req, res) => {
  try {
    await checkDatabaseConnection();
    res.json({ status: "ok" });
  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Database connection failed"
    });
  }
});

async function startServer(): Promise<void> {
  await checkDatabaseConnection();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

process.on("SIGINT", async () => {
  await closeDatabaseConnection();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await closeDatabaseConnection();
  process.exit(0);
});

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
