# Diagram2TF (Hackathon MVP)

Backend FastAPI + PostgreSQL (JSONB) con auth JWT.

## Levantar con Docker (recomendado para el equipo)

1) Crear `.env` desde el ejemplo:

```bash
cp .env.example .env
```

2) Levantar Postgres + API:

```bash
docker compose up --build
```

3) Probar que está vivo:
- `GET http://127.0.0.1:8000/health`
- Docs: `http://127.0.0.1:8000/docs`

## Probar auth (curl)

### Register

```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"supersecreto"}'
```

### Login (devuelve JWT)

```bash
curl -X POST http://127.0.0.1:8000/api/v1/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=test@example.com&password=supersecreto"
```

### Endpoint protegido

```bash
curl http://127.0.0.1:8000/api/v1/users/me \
  -H "Authorization: Bearer TOKEN_AQUI"
```
