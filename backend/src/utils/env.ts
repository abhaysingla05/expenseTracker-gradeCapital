import { z } from "zod";

const envSchema = z.object({
  PORT: z.string().optional(),
  DATABASE_PATH: z.string().optional(),
  AI_API_URL: z.string().url().optional(),
  AI_MODEL: z.string().optional(),
  AI_API_KEY: z.string().optional(),
  LOG_LEVEL: z.string().optional(),
});

export function validateEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    throw new Error(`Invalid environment variables: ${parsed.error.message}`);
  }
}
