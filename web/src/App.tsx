import { useEffect, useState } from 'react';
import { createBook, fetchBooks, type Book } from './booksApi';
import { BookForm } from './BookForm';
import { BookList } from './BookList';

type LoadState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; books: Book[] };

export function App() {
  const [list, setList] = useState<LoadState>({ status: 'loading' });
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    fetchBooks(request.signal)
      .then((books) => setList({ status: 'ready', books }))
      .catch(() => {
        if (!request.signal.aborted) setList({ status: 'error' });
      });

    return () => request.abort();
  }, [loadAttempt]);

  async function addBook(title: string) {
    const book = await createBook(title);
    setList((current) =>
      current.status === 'ready'
        ? { status: 'ready', books: [...current.books, book] }
        : current,
    );
  }

  function retryLoad() {
    setList({ status: 'loading' });
    setLoadAttempt((attempt) => attempt + 1);
  }

  return (
    <main>
      <header className="page-header">
        <h1>Читательский список</h1>
      </header>
      <section className="panel" aria-labelledby="add-heading">
        <h2 id="add-heading">Добавить книгу</h2>
        <BookForm onAdd={addBook} disabled={list.status !== 'ready'} />
      </section>
      <section className="panel" aria-labelledby="list-heading">
        <h2 id="list-heading">Книги</h2>
        {list.status === 'loading' && <p role="status">Загружаем список…</p>}
        {list.status === 'error' && (
          <>
            <p className="error" role="alert">Не удалось загрузить список книг.</p>
            <button type="button" className="secondary" onClick={retryLoad}>
              Повторить загрузку
            </button>
          </>
        )}
        {list.status === 'ready' && <BookList books={list.books} />}
      </section>
    </main>
  );
}
