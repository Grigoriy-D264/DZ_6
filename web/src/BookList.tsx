import { useState } from 'react';
import type { Book } from './booksApi';

export function BookList({ books }: { books: Book[] }) {
  const [query, setQuery] = useState('');

  if (books.length === 0) {
    return <p role="status">Список пока пуст. Добавьте первую книгу.</p>;
  }

  const search = query.trim().toLocaleLowerCase('ru');
  const results = books.filter(({ title }) => title.toLocaleLowerCase('ru').includes(search));

  return (
    <>
      <label htmlFor="book-search">Поиск по названию</label>
      <input
        id="book-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {results.length === 0 ? (
        <p role="status">Книги по этому запросу не найдены.</p>
      ) : (
        <ul className="book-list">
          {results.map((book) => <li key={book.id}>{book.title}</li>)}
        </ul>
      )}
    </>
  );
}
