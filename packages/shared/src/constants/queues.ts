export const EXCHANGES = {
  JOBS: 'image-jobs.exchange',
  RETRY: 'image-jobs.retry.exchange',
  DEAD_LETTER: 'image-jobs.dlx',
} as const;

export const QUEUES = {
  JOBS: 'image-jobs',
  RETRY: 'image-jobs.retry',
  DEAD_LETTER: 'image-jobs.dlq',
} as const;

export const ROUTING_KEYS = {
  PROCESS: 'image.process',
} as const;

export const MAX_RETRIES = 3;

export const RETRY_DELAY_MS = 5_000;

export type ExchangeName = (typeof EXCHANGES)[keyof typeof EXCHANGES];

export type QueueName = (typeof QUEUES)[keyof typeof QUEUES];
