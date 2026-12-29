import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';

interface Book {
  id: string;
  title: string;
}

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];

  list() {
    return this.books;
  }

  create(title: string) {
    const book: Book = { id: randomUUID(), title };
    this.books.push(book);
    return book;
  }
}
