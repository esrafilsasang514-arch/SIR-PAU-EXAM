# Book Catalog

A TypeScript Express API and React app for browsing a small sample book collection. Book records are stored in an in-memory array on the backend.

## Run the project

From the project exam, install dependencies and start both apps:

```bash
npm install
npm run dev
```

The website runs at `http://localhost:5173`. The API runs at `http://localhost:4000`.

## Book fields

Each book includes:

- `id`: number
- `title`: string
- `author`: string
- `genre`: string
- `availability`: string

The sample collection includes textbooks, reference books, fiction, and technical books.

## API endpoints

- `GET /api/books` returns all books as a JSON array.
- `GET /api/books/:id` returns one book. It returns `400` for an invalid ID and `404` if the book does not exist.

The React app fetches the books from the API and supports searching by book details and filtering by genre.
