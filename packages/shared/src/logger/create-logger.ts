import { pino, type Logger, type LoggerOptions } from 'pino';

export interface ILoggerOptions {
  readonly service: string;
  readonly level?: string;
  readonly pretty?: boolean;
}

const REDACTED_PATHS = [
  'password',
  '*.password',
  'token',
  '*.token',
  'req.headers.authorization',
  'req.headers.cookie',
];

export function createLogger(options: ILoggerOptions): Logger {
  const config: LoggerOptions = {
    level: options.level ?? 'info',
    base: { service: options.service },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: { paths: REDACTED_PATHS, censor: '[REDACTED]' },
  };

  if (options.pretty === true) {
    config.transport = { target: 'pino-pretty', options: { colorize: true } };
  }

  return pino(config);
}

export type { Logger };
