import React, { useEffect, useState } from 'react';
import { BookOpen, Check, Edit3, RotateCcw } from 'lucide-react';

export interface FavoriteBook {
  id: number;
  title: string;
  author: string;
  coverUrl: string;
  reflection: string;
}

const STORAGE_KEY = 'patrick_scallon_favorite_books_v3';

export const DEFAULT_FAVORITE_BOOKS: FavoriteBook[] = [
  {
    id: 1,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    coverUrl: '/assets/books/psychology-of-money.jpg',
    reflection:
      'I like this book because it explores how our emotions, habits and decisions shape our financial success. It emphasizes the importance of patience, discipline and long-term thinking when building wealth.',
  },
  {
    id: 2,
    title: 'The Black Swan',
    author: 'Nassim Nicholas Taleb',
    coverUrl: '/assets/books/black-swan.jpg',
    reflection:
      'I like this book because it challenges conventional thinking about risk and uncertainty. It encourages me to consider unexpected possibilities and approach business and investment decisions with greater adaptability.',
  },
  {
    id: 3,
    title: 'The Courage to Be Disliked',
    author: 'Ichiro Kishimi and Fumitake Koga',
    coverUrl: '/assets/books/courage-to-be-disliked.jpg',
    reflection:
      'I like this book because it challenges the idea that personal fulfilment depends on the approval of others. Its perspective on individuality, personal responsibility and developing the confidence to pursue your own ambitions resonates with me.',
  },
];

function loadBooks(): FavoriteBook[] {
  if (typeof window === 'undefined') return DEFAULT_FAVORITE_BOOKS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FAVORITE_BOOKS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 3) return DEFAULT_FAVORITE_BOOKS;
    return parsed.map((b, i) => ({
      id: i + 1,
      title: typeof b?.title === 'string' ? b.title : DEFAULT_FAVORITE_BOOKS[i].title,
      author: typeof b?.author === 'string' ? b.author : DEFAULT_FAVORITE_BOOKS[i].author,
      coverUrl: typeof b?.coverUrl === 'string' ? b.coverUrl : DEFAULT_FAVORITE_BOOKS[i].coverUrl,
      reflection:
        typeof b?.reflection === 'string' ? b.reflection : DEFAULT_FAVORITE_BOOKS[i].reflection,
    }));
  } catch {
    return DEFAULT_FAVORITE_BOOKS;
  }
}

export const FavoriteBooksSection: React.FC = () => {
  const [books, setBooks] = useState<FavoriteBook[]>(loadBooks);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<FavoriteBook | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      // ignore storage quota errors
    }
  }, [books]);

  const startEdit = (book: FavoriteBook) => {
    setEditingId(book.id);
    setDraft({ ...book });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = () => {
    if (!draft) return;
    setBooks((prev) => prev.map((b) => (b.id === draft.id ? { ...draft } : b)));
    setEditingId(null);
    setDraft(null);
  };

  const resetBook = (id: number) => {
    const def = DEFAULT_FAVORITE_BOOKS[id - 1];
    if (!def) return;
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...def } : b)));
    if (editingId === id) cancelEdit();
  };

  return (
    <section
      aria-labelledby="favorite-books-heading"
      className="reveal-item mt-14 border-t border-[#111318]/10 pt-14"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-[#1e2f47] uppercase">
            Reading Shelf
          </p>
          <h2
            id="favorite-books-heading"
            className="mt-2 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#111318]"
          >
            My Three Favorite <span className="font-editorial font-normal">Books</span>
          </h2>
        </div>
        <p className="max-w-sm text-[13.5px] text-[#525866]">
          Three books that shape how I think about patience, risk, and personal responsibility.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {books.map((book) => {
          const isEditing = editingId === book.id && draft !== null;
          const isModified =
            JSON.stringify(book) !== JSON.stringify(DEFAULT_FAVORITE_BOOKS[book.id - 1]);

          return (
            <article
              key={book.id}
              className="editorial-card flex flex-col justify-between overflow-hidden rounded-[26px] p-6"
            >
              {isEditing ? (
                <div className="space-y-3.5">
                  <p className="font-mono text-[11px] font-medium text-[#1e2f47] uppercase">
                    Editing Book 0{book.id}
                  </p>
                  <div>
                    <label
                      htmlFor={`book-title-${book.id}`}
                      className="block text-[12px] font-medium text-[#111318]"
                    >
                      Title
                    </label>
                    <input
                      id={`book-title-${book.id}`}
                      type="text"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#111318]/15 bg-white px-3 py-2 text-[13.5px] text-[#111318] focus:border-[#1e2f47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`book-author-${book.id}`}
                      className="block text-[12px] font-medium text-[#111318]"
                    >
                      Author
                    </label>
                    <input
                      id={`book-author-${book.id}`}
                      type="text"
                      value={draft.author}
                      onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#111318]/15 bg-white px-3 py-2 text-[13.5px] text-[#111318] focus:border-[#1e2f47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`book-cover-${book.id}`}
                      className="block text-[12px] font-medium text-[#111318]"
                    >
                      Cover image URL (optional)
                    </label>
                    <input
                      id={`book-cover-${book.id}`}
                      type="url"
                      value={draft.coverUrl}
                      onChange={(e) => setDraft({ ...draft, coverUrl: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#111318]/15 bg-white px-3 py-2 text-[13px] text-[#111318] focus:border-[#1e2f47] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`book-reflection-${book.id}`}
                      className="block text-[12px] font-medium text-[#111318]"
                    >
                      Why it is meaningful to me
                    </label>
                    <textarea
                      id={`book-reflection-${book.id}`}
                      rows={4}
                      value={draft.reflection}
                      onChange={(e) => setDraft({ ...draft, reflection: e.target.value })}
                      className="mt-1 w-full resize-none rounded-xl border border-[#111318]/15 bg-white px-3 py-2 text-[13.5px] text-[#111318] focus:border-[#1e2f47] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#111318] px-4 py-1.5 text-[12.5px] font-medium text-[#f6f5f1] hover:bg-[#1e2f47]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="inline-flex min-h-[38px] items-center rounded-full border border-[#111318]/15 bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111318] hover:bg-[#efeee9]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#111318]/10 bg-[#efeee9]">
                      {book.coverUrl ? (
                        <img
                          src={book.coverUrl}
                          alt={`Official published book cover for ${book.title} by ${book.author}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain bg-[#f4f3ee] p-2"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center px-6 text-center text-[#525866]">
                          <BookOpen className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
                          <span className="mt-2 font-mono text-[11px] uppercase">
                            Selection 0{book.id}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] text-[#1e2f47] tabular-nums">
                        Book 0{book.id}
                      </p>
                      <h3 className="mt-1 text-[20px] leading-snug font-semibold tracking-[-0.015em] text-[#111318]">
                        {book.title}
                      </h3>
                      <p className="font-editorial mt-0.5 text-[18.5px] text-[#525866]">
                        {book.author}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#525866]">
                        {book.reflection}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#111318]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => startEdit(book)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#111318]/15 bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111318] transition-colors hover:border-[#1e2f47] hover:text-[#1e2f47]"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>
                    {isModified && (
                      <button
                        type="button"
                        onClick={() => resetBook(book.id)}
                        className="inline-flex min-h-[38px] items-center gap-1 px-2 text-[12px] text-[#525866] hover:text-[#7c2d36]"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        Reset
                      </button>
                    )}
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
