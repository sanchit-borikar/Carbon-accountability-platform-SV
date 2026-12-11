# VayuDrishti — Carbon Monitoring Prototype

**Explore emissions data, compliance workflows, and model outputs in one dashboard.**

[![CI](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/sanchit-borikar/Carbon-accountability-platform-SV)](LICENSE)
[![Top language](https://img.shields.io/github/languages/top/sanchit-borikar/Carbon-accountability-platform-SV)](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV)
[![Last commit](https://img.shields.io/github/last-commit/sanchit-borikar/Carbon-accountability-platform-SV)](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV/commits/main)

VayuDrishti is a prototype with a React dashboard, FastAPI services, data-ingestion connectors, sensor simulators, ML experiments, and Algorand TestNet contract code. The repository does not establish production monitoring, independently verified emissions, or measured model accuracy; numeric accuracy and impact claims have been removed.

## What is implemented

- React screens for public dashboards, live maps, analytics, alerts, rankings, compliance, and company views.
- FastAPI routes for emissions, compliance, dashboard, ML, blockchain, penalties, and companies.
- Connector modules for OpenAQ, NASA GEOS-CF, Open-Meteo, WAQI, and data.gov.in, plus sensor simulators and MQTT/Kafka ingestion code.
- ML modules for anomaly detection and experiments using XGBoost, LSTM, and Prophet.
- Algorand TestNet contract and client code. The API identifies its blockchain network as TestNet; this is not a production deployment.
- A Docker Compose setup with PostgreSQL and Kafka services.

External data sources, model assets, network configuration, and contract IDs affect what works in a local run. A file or connector in the repository does not imply that a live data source is currently connected.

## Architecture

```mermaid
flowchart LR
  Sources[External feeds and sensor simulators] --> Ingest[Python ingestion connectors]
  Ingest --> Kafka[Kafka / MQTT]
  Kafka --> API[FastAPI services]
  API --> DB[(PostgreSQL)]
  API --> ML[ML experiments]
  API --> Chain[Algorand TestNet code]
  UI[React dashboard] --> API
  UI <--> WS[FastAPI WebSocket feed]
```

## Run locally

Requirements: Docker Compose, Node.js, and npm.

### Start the backend stack

```sh
git clone https://github.com/sanchit-borikar/Carbon-accountability-platform-SV.git
cd Carbon-accountability-platform-SV
cp .env.example .env
# Change DB_PASSWORD to a local development value before starting.
docker compose up --build
```

The API docs are served at `http://localhost:8000/docs` when the backend is healthy. The Compose file also starts the configured data-ingestion/demo services; their external feeds may need separate credentials or may be unavailable.

### Start the frontend

In another terminal:

```sh
cd frontend
npm ci
npm run dev
```

The frontend defaults to `http://localhost:8000` for its API and WebSocket. Override those URLs with `VITE_API_URL` and `VITE_SOCKET_URL` only when the API runs elsewhere. Never put passwords, mnemonics, or server credentials in a `VITE_*` value.

## Checks

```sh
cd frontend
npm ci
npm run lint
npm test
npm run build
```

The test suite covers frontend data-mapping behavior. Python services currently have no automated test suite in this repository; the workflow runs frontend lint, tests, and build.

## Screenshots

<!-- Replace these paths with real captures before publishing. -->

![Public dashboard](docs/screenshots/vayudrishti-public-dashboard.png)
<!-- Capture: show the public dashboard with its data-source/status labels visible; do not crop out prototype or simulation labels. -->

![Live map](docs/screenshots/vayudrishti-live-map.png)
<!-- Capture: show the live-map page with the visible time range and source labels; use a local demo run and do not imply independent verification. -->

## Engineering notes

The project joins data ingestion, a WebSocket feed, a relational database, model experiments, and a browser dashboard. The dashboards should distinguish observed, simulated, and model-generated values so a reviewer can tell what each number represents.

**Personalize before publishing:** add a specific trade-off you handled and what you learned from it; that personal account is not inferable from the source tree.

## Roadmap

- Label every data point as observed, simulated, or model-generated.
- Add data-source provenance, timestamps, and validation status to each dashboard view.
- Replace the starter frontend test with broader API and ingestion tests.
- Document how to deploy the Algorand TestNet contracts and configure IDs.
- Publish evaluation metrics only with a reproducible dataset split and evaluation report.

## License

MIT. See [LICENSE](LICENSE).

## Links

- [Source code](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV)
- [Issues](https://github.com/sanchit-borikar/Carbon-accountability-platform-SV/issues)
