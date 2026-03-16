import "dotenv/config";
import express from "express";
import cors from "cors";
import expensesRouter from "./routes/expenses";
import { initializeDatabase } from "./database/expenses.repo";
import logger from "./utils/logger";
import { validateEnv } from "./utils/env";

validateEnv();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/expenses", expensesRouter);

initializeDatabase();

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error(err, "Unhandled error");
  res.status(500).json({ success: false, error: "Internal server error" });
});

app.listen(port, () => {
  logger.info(`Backend listening on http://localhost:${port}`);
});
