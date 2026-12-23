import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { baseEnvSchema, ConfigError, loadEnv } from '../src/index.js';

const serviceSchema = baseEnvSchema.extend({
  PORT: z.coerce.number().int().positive(),
  RABBITMQ_URL: z.url(),
});

describe('loadEnv', () => {
  it('returns typed values and applies defaults', () => {
    const env = loadEnv(serviceSchema, {
      PORT: '3000',
      RABBITMQ_URL: 'amqp://guest:guest@localhost:5672',
    });

    expect(env.PORT).toBe(3000);
    expect(env.NODE_ENV).toBe('development');
    expect(env.LOG_LEVEL).toBe('info');
  });

  it('throws ConfigError listing every invalid variable', () => {
    const load = (): unknown => loadEnv(serviceSchema, { PORT: 'abc' });

    expect(load).toThrow(ConfigError);

    try {
      load();
    } catch (error) {
      const issues = (error as ConfigError).issues;
      expect(issues).toHaveLength(2);
      expect(issues.some((issue) => issue.startsWith('PORT'))).toBe(true);
      expect(issues.some((issue) => issue.startsWith('RABBITMQ_URL'))).toBe(true);
    }
  });

  it('rejects values outside an enum', () => {
    expect(() => loadEnv(baseEnvSchema, { NODE_ENV: 'staging' })).toThrow(/NODE_ENV/);
  });
});
