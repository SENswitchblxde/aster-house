import type { ShelfBook } from '@/content/bookshelf';

/**
 * One published book on Our Bookshelf. The cover keeps its own proportions:
 * it is fitted inside a fixed-height bay and stands on the bay's floor, so
 * titles line up across a row even when trim sizes differ.
 *
 * `wide` is for a book alone on the last row: cover left, text right.
 */
export default function ShelfEntry({ book, wide = false }: { book: ShelfBook; wide?: boolean }) {
  const { cover } = book;

  return (
    <article
      className={
        wide
          ? 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-x-20 xl:gap-x-28'
          : 'flex h-full flex-col'
      }
    >
      <div className="flex h-[25rem] items-end justify-center border-b border-ink/20 bg-paper-deep/60 px-8 pt-12 sm:h-[34rem] sm:pt-16">
        {cover ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={cover.src}
            width={cover.width}
            height={cover.height}
            alt={cover.alt}
            className="h-auto max-h-full w-auto max-w-full shadow-[0_1px_1px_rgba(37,35,33,0.10),0_10px_26px_-12px_rgba(37,35,33,0.42),0_30px_60px_-30px_rgba(37,35,33,0.30)]"
          />
        ) : (
          /* Development only: live books always have a cover. */
          <div className="flex aspect-[5/8] h-full items-center justify-center border border-dashed border-ink/30 px-6 text-center font-text text-sm text-ink-soft">
            Cover to come
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col items-start pt-9 ${wide ? 'lg:pt-0' : ''}`}>
        <h2 className="font-display text-display-sm text-ink">{book.title}</h2>
        <p className="mt-2 font-display text-[1.25rem] italic text-ink-soft">{book.author}</p>
        <p className="mb-8 mt-5 max-w-measure font-text text-body text-ink-soft">
          {book.description}
        </p>
        <a
          href={book.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Buy the Book: ${book.title} (opens in a new tab)`}
          className="mt-auto inline-flex items-center border border-ink/25 px-7 py-4 font-text text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 ease-editorial hover:border-burgundy hover:bg-burgundy hover:text-paper-light"
        >
          Buy the Book
        </a>
      </div>
    </article>
  );
}
