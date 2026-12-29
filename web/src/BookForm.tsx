import { useRef, useState, type FormEvent } from 'react';

interface BookFormProps {
  onAdd: (title: string) => Promise<void>;
  disabled: boolean;
}

export function BookForm({ onAdd, disabled }: BookFormProps) {
  const titleInput = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [invalidTitle, setInvalidTitle] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (disabled || submitting) return;

    setSuccessMessage('');
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setInvalidTitle(true);
      setError('Введите название книги.');
      titleInput.current?.focus();
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onAdd(trimmedTitle);
      setSuccessMessage(`Книга «${trimmedTitle}» добавлена.`);
      setTitle('');
    } catch {
      setError('Не удалось добавить книгу. Повторите попытку.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="book-title">Название</label>
      <div className="input-row">
        <input
          id="book-title"
          ref={titleInput}
          value={title}
          placeholder="Например, Марсианин"
          aria-invalid={invalidTitle}
          aria-describedby={error ? 'form-error' : undefined}
          disabled={submitting}
          onChange={(event) => {
            setTitle(event.target.value);
            setInvalidTitle(false);
            setError('');
            setSuccessMessage('');
          }}
        />
        <button type="submit" disabled={disabled || submitting}>
          {submitting ? 'Добавляем…' : 'Добавить'}
        </button>
      </div>
      {error && <p id="form-error" className="error" role="alert">{error}</p>}
      <div role="status">
        {successMessage && <p>{successMessage}</p>}
      </div>
    </form>
  );
}
