import { BadRequestException, Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(@Inject(BooksService) private readonly books: BooksService) {}

  @Get()
  list() {
    return this.books.list();
  }

  @Post()
  create(@Body() body: { title?: unknown } | null | undefined) {
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    if (!title) {
      throw new BadRequestException('Введите название книги.');
    }

    return this.books.create(title);
  }
}
