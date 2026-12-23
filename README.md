# Distributed Image Processing Platform

A system of Node.js microservices that processes images asynchronously. Upload requests are
queued in RabbitMQ, processed with `sharp` by autoscaled workers on Kubernetes, and monitored
with Prometheus and Grafana.

> 🚧 Work in progress. This README grows with each feature branch.

## Repository layout

| Path                    | Package             | Purpose                                            |
| ----------------------- | ------------------- | -------------------------------------------------- |
| `services/image-api`    | `@dip/image-api`    | Service A: uploads, auth, publishes jobs           |
| `services/image-worker` | `@dip/image-worker` | Service B: consumes jobs, processes with sharp     |
| `services/stats-api`    | `@dip/stats-api`    | Service C: job statistics and Prometheus metrics   |
| `apps/web`              | `@dip/web`          | React + Vite + shadcn/ui frontend                  |
| `packages/shared`       | `@dip/shared`       | Shared contracts, queue names, config and logger   |
| `infra/`                | –                   | Docker Compose for local RabbitMQ, MinIO, Postgres |

## Prerequisites

- Node.js ≥ 24 (see `.nvmrc`)
- pnpm 12 (`npm install -g pnpm`)
- Docker Desktop

## Getting started

```bash
pnpm install        # installs all workspaces and sets up the git hooks
pnpm infra:up       # starts RabbitMQ, MinIO and Postgres
pnpm build          # builds every package in dependency order (Turborepo)
```

| Tool                | URL                    | Default credentials            |
| ------------------- | ---------------------- | ------------------------------ |
| RabbitMQ management | http://localhost:15672 | `admin` / `admin123`           |
| MinIO console       | http://localhost:9001  | `minioadmin` / `minioadmin123` |
| Postgres            | `localhost:5432`       | `dip` / `dip123`               |

These are development defaults only. To change credentials or host ports (for example, if
another project already uses port 5672 or 9000), copy `infra/.env.example` to `infra/.env` and
edit it.

## Scripts

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `pnpm build`      | `turbo run build` across all packages      |
| `pnpm dev`        | runs every package's dev/watch task        |
| `pnpm lint`       | ESLint in every package                    |
| `pnpm typecheck`  | TypeScript type checking without emitting  |
| `pnpm test`       | Vitest in every package                    |
| `pnpm format`     | Prettier writes formatting fixes           |
| `pnpm infra:up`   | starts the local infrastructure containers |
| `pnpm infra:down` | stops them (data volumes are kept)         |

## Conventions

- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org/), enforced by
  commitlint: `type(scope): subject`, e.g. `feat(image-api): add job status endpoint`.
- **Git hooks** (Husky): `pre-commit` runs lint-staged, `commit-msg` runs commitlint, and
  `pre-push` runs lint, typecheck and tests.
- **Code style**: Prettier (2 spaces, single quotes, semicolons, 100 columns) and ESLint rules
  for complexity and function size.
