# LLM-Powered Conversational Analytics for Software Project Management

Self-contained analytical environment for the Cube.js layer described in the paper. Everything runs with a single `docker compose up` command.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) >= 20.10
- [Docker Compose](https://docs.docker.com/compose/) >= 2.0 (included in Docker Desktop)

## Running

```bash
cd opendata
docker compose up -d
```

Wait ~30 seconds for MySQL to initialise, then open **http://localhost:3000**.

To stop:

```bash
docker compose down      # keep data volume
docker compose down -v   # also remove data volume
```

## Endpoints

| Service            | URL                   | Credentials                        |
|--------------------|-----------------------|------------------------------------|
| Cube.js Playground | http://localhost:3000 | —                                  |
| Cube.js REST API   | http://localhost:4000 | —                                  |
| MySQL              | localhost:3306        | user `opendata` / pass `opendata123` |
