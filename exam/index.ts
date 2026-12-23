import cors from 'cors';
import express, {
  type ErrorRequestHandler,
  type Request,
  type Response,
} from 'express';

interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  availability: string;
}

const books: Book[] = [
  { id: 1, title: 'Introduction to Computing', author: 'Churwyn dumape  ', genre: 'Textbook', availability: 'available' },
  { id: 2, title: 'Math In the modern wolrd', author: 'Hazenne Gudes ', genre: 'Textbook', availability: 'checked out' },
  { id: 3, title: 'Networking 1', author: ' Jh gallardo', genre: 'Reference', availability: 'available' },
  { id: 4, title: 'Networking 2', author: ' Cedrick Maasin', genre: 'Fiction', availability: 'available' },
  { id: 5, title: 'Advance Database', author: ' Windel Bomoong', genre: 'Fiction', availability: 'checked out' },
  { id: 6, title: ' Networking 4 ', author: '   Cris BAyubay', genre: 'Technical', availability: 'available' },
  { id: 7, title: ' Code', author: ' Pao', genre: 'Technical', availability: 'available' },
  { id: 8, title: ' English Dictionary', author: ' Joshua MAgno', genre: 'Reference', availability: ' library' },
];

const app = express();
const port = Number(process.env.PORT) || 4000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? /http:\/\/localhost:\d+$/ }));
app.use(express.json());

app.get('/api/books', (_req: Request, res: Response) => {
  res.status(200).json(books);
});

app.get('/api/books/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ message: 'Book ID must be a  integer.' });
    return;
  }

  const book = books.find((item) => item.id === id);

  if (!book) {
    res.status(404).json({ message: `No book found with ID ${id}.` });
    return;
  }

  res.status(200).json(book);
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: ' not found.' });
});

const jsonErrorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    res.status(400).json({ message: 'Request body contains invalid .' });
    return;
  }

  console.error(error);
  res.status(500).json({ message: ' server error.' });
};

app.use(jsonErrorHandler);

app.listen(port, () => console.log(`Book Catalog API listening at http://localhost:${port}`));

