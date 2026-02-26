# Rick and Morty Node Wrapper

A REST API wrapper built with Node.js, Express, and TypeScript that consumes the [Rick and Morty API](https://rickandmortyapi.com/).

## Tech Stack

- **Node.js** + **TypeScript**
- **Express 5**
- **Jest** + **ts-jest** for testing
- **Docker** support

---

## Getting Started

### Local Development
```bash
npm install
npm run dev        # starts dev server with hot reload on port 3000
```

### Run Tests
```bash
npm test           # run tests once
npm run test:watch # run tests in watch mode
```

### Production Build
```bash
npm run build      # compiles TypeScript to /dist
npm start          # runs tests then starts the server
```

### Docker
```bash
docker build -t rick-and-morty-wrapper .
docker run -p 3000:3000 rick-and-morty-wrapper
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/search?term=rick&limit=10` | Search characters, locations & episodes by name |
| GET | `/top-pairs?min=5&max=50&limit=20` | Get character pairs that appear together most across episodes |

**`/search` params:** `term` (required), `limit` (optional)  
**`/top-pairs` params:** `min`, `max`, `limit` (all optional, default limit: 20)

---

## Project Structure
```
src/
├── index.ts                    # Entry point, starts the server
├── app.ts                      # Express app & route definitions
├── types.ts                    # Shared TypeScript interfaces
├── lib/
│   ├── apiRequest.ts           # Base fetch helper + pagination utility
│   └── apiRequest.test.ts
├── controllers/
│   ├── searchController.ts     # Handles /search request/response
│   └── topPairsController.ts   # Handles /top-pairs request/response
└── services/
    ├── searchService.ts        # Parallel search across all entity types
    ├── searchService.test.ts
    └── topPairsService.ts      # Counts & ranks character co-appearances
```