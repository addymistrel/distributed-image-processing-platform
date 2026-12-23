import { z } from 'zod';

import { ConfigError } from '../errors/config-error.js';

export const baseEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});

export type BaseEnv = z.infer<typeof baseEnvSchema>;

type EnvSource = Readonly<Record<string, string | undefined>>;

export function loadEnv<TSchema extends z.ZodType>(
  schema: TSchema,
  source: EnvSource = process.env,
): z.infer<TSchema> {
  const result = schema.safeParse(source);

  if (!result.success) {
    const issues = result.error.issues.map(
      (issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`,
    );
    throw new ConfigError(issues);
  }

  return result.data;
}
