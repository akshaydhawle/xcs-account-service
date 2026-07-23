# Account Service

NestJS TypeScript sample API for XCS account-service ECS deployment.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/ht` | Health check |
| GET | `/v1/accounts` | List accounts |
| GET | `/v1/accounts/:id` | Get account |
| POST | `/v1/accounts` | Create account |
| PUT | `/v1/accounts/:id` | Replace account |
| PATCH | `/v1/accounts/:id` | Partial update |
| DELETE | `/v1/accounts/:id` | Delete account |

## Local

```bash
cp .env.example .env
npm ci
npm run start:dev
```

## Docker (multi-environment)

```bash
# development
docker build --target development --build-arg APP_ENV=dev -t account-service:dev .

# staging / test
docker build --target staging --build-arg APP_ENV=tst -t account-service:tst .

# production (default ECS image)
docker build --target production --build-arg APP_ENV=prd -t account-service:prd .
```

Default listen port: **8000** (matches ECS task definition).
