# Bookshelf Explorer 📚

> A responsive React frontend that searches and displays books from the Open Library REST API — containerized with Docker and served via Nginx.

---

## Features

- **Live book search** — searches millions of books via the Open Library API
- **Trending books** — loads today's trending books on startup
- **Book detail modal** — click any book for a full description, stats, and subjects
- **Pagination** — navigate through large result sets
- **Filtering chips** — quick-search popular categories
- **Loading skeletons** — graceful loading states instead of blank screens
- **Error handling** — clear error messages with retry buttons
- **Fully responsive** — works on mobile, tablet, and desktop
- **Dockerized** — two-stage Docker build with Nginx for production

---

## Project Structure

```
bookshelf/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookCard.js      # Individual book card
│   │   ├── BookModal.js     # Detail view modal
│   │   └── SearchBar.js     # Search input + suggestion chips
│   ├── hooks/
│   │   └── useBookSearch.js # API calls + state management
│   ├── App.js               # Root component + layout
│   ├── App.css              # All styles (design tokens + components)
│   └── index.js             # React entry point
├── Dockerfile               # Multi-stage build (Node → Nginx)
├── docker-compose.yml       # Run production or dev container
├── nginx.conf               # Nginx SPA routing + caching
└── package.json
```

---

## Running with Docker (Recommended)

### Prerequisites
- [Docker](https://docs.docker.com/get-docker/) installed

### Option A — Docker Compose (easiest)
```bash
git clone https://github.com/YOUR_USERNAME/bookshelf-explorer.git
cd bookshelf-explorer

docker-compose up --build
```
Open **http://localhost:3000**

### Option B — Docker CLI
```bash
# Build the image
docker build -t bookshelf-explorer .

# Run the container
docker run -p 3000:80 bookshelf-explorer
```
Open **http://localhost:3000**

---

## Running Locally (Without Docker)

### Prerequisites
- Node.js 18+ and npm

```bash
git clone https://github.com/YOUR_USERNAME/bookshelf-explorer.git
cd bookshelf-explorer

# Install dependencies
npm install

# Start development server
npm start
```
Open **http://localhost:3000**

---

## API Used

**[Open Library API](https://openlibrary.org/developers/api)** — free, no API key required.

| Endpoint | Used for |
|----------|----------|
| `GET /search.json?q=...` | Full-text book search |
| `GET /trending/daily.json` | Today's trending books |
| `GET /works/{id}.json` | Book description + extra details |
| `https://covers.openlibrary.org/b/id/{id}-M.jpg` | Book cover images |

---

## Error Handling

| Scenario | Behaviour |
|----------|-----------|
| Network failure | Error banner with retry button |
| API returns non-200 | Error message with status code |
| No search results | Friendly empty state |
| Missing cover image | Illustrated placeholder |
| Request cancelled (new search) | Silently ignored (no flicker) |

---

## Docker Details

The Dockerfile uses a **two-stage build**:

1. **Stage 1 (`builder`)** — Node 20 Alpine installs dependencies and runs `npm run build`
2. **Stage 2 (`production`)** — Nginx Alpine serves the static build folder

This keeps the final image small (~25 MB vs ~400 MB for a Node image).

```bash
# Check image size after build
docker images bookshelf-explorer
```

---

## Success Criteria Checklist

- [x] Git repository with all source code
- [x] Dockerfile builds a working container image
- [x] App runs locally via Docker and displays a list of books
- [x] Fetches and renders real data from Open Library API
- [x] Error handling on failed API calls with retry
- [x] README with clear setup instructions

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 |
| Styling | Plain CSS with custom properties |
| API | Open Library (public REST API) |
| Container | Docker (multi-stage) |
| Web server | Nginx Alpine |
| Fonts | Playfair Display, Inter, JetBrains Mono |
