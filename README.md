# LLM-Powered Conversational Analytics for Software Project Management: An Empirical Study

This folder contains a **self-contained, reproducible environment** for reviewers and researchers who want to run and explore the Cube.js analytical layer described in the paper.

Everything runs with a single `docker compose up` command.

---

## Contents

```
opendata/
├── docker-compose.yml          # Orchestrates MySQL + Cube.js
├── mysql/
│   └── init/
│       ├── 01_schema.sql       # 15-table schema (opendata database)
│       └── 02_data.sql         # sample records
└── cubejs/
    ├── cube.js                 # Cube.js driver config (MySQL + boolean typeCast)
    └── schema/
        └── cubes/              # 15 analytical cube definitions
            ├── activity.js
            ├── bug.js
            ├── bug_resolution.js
            ├── bug_status.js
            ├── daily.js
            ├── daily_data_task.js
            ├── daily_user.js
            ├── issue.js
            ├── project.js
            ├── project_phase.js
            ├── releases.js
            ├── sprint.js
            ├── task.js
            ├── task_impediments.js
            └── user.js
```

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) ≥ 20.10
- [Docker Compose](https://docs.docker.com/compose/) ≥ 2.0 (included in Docker Desktop)

No other software is required.

---

## Quick Start

```bash
# 1. Enter the opendata folder
cd opendata

# 2. Start MySQL and Cube.js
docker compose up -d

# 3. Wait ~30 s for MySQL to initialise, then open the Playground
open http://localhost:3000
```

To stop and remove containers:

```bash
docker compose down          # keep MySQL data volume
docker compose down -v       # also remove MySQL data volume
```

---

## Endpoints

| Service         | URL                     | Description                          |
|-----------------|-------------------------|--------------------------------------|
| Cube.js Playground | http://localhost:3000 | Visual query builder (dev mode)     |
| Cube.js REST API   | http://localhost:4000 | `/cubejs-api/v1/load` endpoint      |
| MySQL           | localhost:3306          | User: `opendata` / Pass: `opendata123` |

---

## Data Model

### Relationship overview

```
project
  ├── releases        (one_to_many)
  │     └── sprint    (one_to_many)
  │           ├── issue          (one_to_many)
  │           │     └── task     (one_to_many)
  │           │           └── task_impediments (one_to_many)
  │           ├── daily          (one_to_many)
  │           │     ├── daily_user       (one_to_many)
  │           │     └── daily_data_task  (one_to_many)
  │           └── bug            (one_to_many)
  └── bug             (one_to_many)

bug
  ├── bug_status      (many_to_one)
  ├── bug_resolution  (many_to_one)
  ├── project_phase   (many_to_one)
  └── activity        (many_to_one)

daily_user
  └── user            (many_to_one)
```

### Tables / views (15 selected from 184 in the original schema)

| Table               | Rows | Description                                           |
|---------------------|------|-------------------------------------------------------|
| `project`           | 5    | R&D projects                                          |
| `releases`          | 10   | Software releases per project                         |
| `sprint`            | 20   | Time-boxed iterations within releases                 |
| `issue`             | 40   | Backlog items (User Stories, Features, Tasks)         |
| `task`              | 50   | Concrete units of work derived from issues            |
| `task_impediments`  | 15   | Blockers preventing task completion                   |
| `bug`               | 35   | Defects reported during development / testing         |
| `bug_status`        | 9    | Bug workflow status lookup                            |
| `bug_resolution`    | 7    | Bug resolution reason lookup                          |
| `project_phase`     | 5    | Project lifecycle phase lookup                        |
| `activity`          | 10   | Development / QA activity type lookup                 |
| `daily`             | 25   | Daily stand-up meetings                               |
| `daily_user`        | 50   | Participants in each daily stand-up                   |
| `daily_data_task`   | 25   | Task progress updates shared in stand-ups             |
| `user`              | 15   | System users (developers, testers, managers)          |
| **Total**           | **321** |                                                    |

### Cubes (15 analytical cubes mapping the tables above)

Each cube exposes:
- **measures** – aggregation functions (`count`, extendable to `avg`, `sum`, etc.)
- **dimensions** – filterable / groupable attributes
- **joins** – semantic relationships to other cubes
- **pre_aggregations** – rollup definitions for query caching

| Cube                | Key dimensions                              | Pre-aggregation                       |
|---------------------|---------------------------------------------|---------------------------------------|
| `project`           | name, short_name, is_private, begin_date    | projects_per_year                     |
| `releases`          | name, status, begin_date, end_date          | releases_by_status                    |
| `sprint`            | name, status, begin_date, end_date          | sprints_by_status (monthly)           |
| `issue`             | title, issue_type, status, cardwall_status  | issues_by_status_and_type (monthly)   |
| `task`              | title, status, cardwall_status, due_date    | tasks_by_status (monthly)             |
| `task_impediments`  | impediments                                 | —                                     |
| `bug`               | title, priority, severity, status, env      | bugs_by_priority_status (monthly)     |
| `bug_status`        | title                                       | —                                     |
| `bug_resolution`    | title                                       | —                                     |
| `project_phase`     | title                                       | —                                     |
| `activity`          | title                                       | —                                     |
| `daily`             | creation_date, begin_time, end_time         | dailies_per_month                     |
| `daily_user`        | (joins daily ↔ user)                        | —                                     |
| `daily_data_task`   | assigned_to, story_name, begin/end_status   | —                                     |
| `user`              | name, username, email, system_role          | users_by_role                         |

---

## Example API Queries

All examples use the Cube.js REST API. Replace `<TOKEN>` with any value when
`CUBEJS_DEV_MODE=true` (the token is not validated in dev mode).

### Count bugs by priority

```bash
curl -G http://localhost:4000/cubejs-api/v1/load \
  -H "Authorization: <TOKEN>" \
  --data-urlencode 'query={
    "measures": ["bug.count"],
    "dimensions": ["bug.priority"],
    "order": {"bug.count": "desc"}
  }'
```

### Issues per sprint status

```bash
curl -G http://localhost:4000/cubejs-api/v1/load \
  -H "Authorization: <TOKEN>" \
  --data-urlencode 'query={
    "measures": ["issue.count"],
    "dimensions": ["sprint.status", "issue.status"],
    "order": {"issue.count": "desc"}
  }'
```

### Daily stand-ups per month

```bash
curl -G http://localhost:4000/cubejs-api/v1/load \
  -H "Authorization: <TOKEN>" \
  --data-urlencode 'query={
    "measures": ["daily.count"],
    "timeDimensions": [{
      "dimension": "daily.creation_date",
      "granularity": "month"
    }]
  }'
```

### Open bugs with their resolution

```bash
curl -G http://localhost:4000/cubejs-api/v1/load \
  -H "Authorization: <TOKEN>" \
  --data-urlencode 'query={
    "measures": ["bug.count"],
    "dimensions": ["bug.status", "bug_resolution.title"],
    "filters": [{
      "member": "bug.status",
      "operator": "notEquals",
      "values": ["Closed"]
    }]
  }'
```

---

## Relationship to the Original Schema

The original system contains **184 tables/views** across two production
databases. This open dataset is a representative **15-table subset** chosen
to illustrate the full range of entity types described in the paper:

| Category              | Original tables | Represented here |
|-----------------------|-----------------|------------------|
| Project management    | project, releases, sprint, phases | ✔ all 4 |
| Backlog items         | issue, task, impediments | ✔ all 3 |
| Bug tracking          | bug, bug_status, bug_resolution, activity, phase | ✔ all 5 |
| Stand-up / daily      | daily, daily_user, daily_data_task | ✔ all 3 |
| Users                 | user | ✔ |

All tables have been populated with **synthetic but realistic data** that
preserves referential integrity, realistic status distributions, and
representative text values. No data from the production databases was used.

---

## Troubleshooting

**MySQL takes too long to start**

The `healthcheck` retries up to 10 times with 10-second intervals. On slow
machines, extend `start_period` in `docker-compose.yml`.

**Port 3306 already in use**

Another MySQL instance is running locally. Either stop it or change the host
port mapping in `docker-compose.yml`:

```yaml
ports:
  - "3307:3306"   # use 3307 on the host instead
```

**Cube.js shows "No schema files found"**

Make sure the `cubejs/` directory was not accidentally excluded during `git
clone`. All `.js` files under `cubejs/schema/cubes/` must be present.

**Schema changes not reflected**

Cube.js hot-reloads schema files automatically. If a change is not picked up,
restart the container:

```bash
docker compose restart cubejs
```
