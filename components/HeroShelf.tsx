import type { Book } from '@/content/books';
import type { ShelfBook } from '@/content/bookshelf';
import BookCover from './BookCover';

/**
 * The homepage hero: three published books from Our Bookshelf with one sample
 * edition in front. Staggered so every title stays readable.
 */
const places = [
  { left: '5%', top: '0%', width: '39%', transform: 'rotate(-2.5deg)' },
  { left: '51%', top: '4%', width: '43%', transform: 'rotate(2deg)' },
  { left: '56%', top: '51%', width: '36%', transform: 'rotate(-1.5deg)' },
];

export default function HeroShelf({ published, sample }: { published: ShelfBook[]; sample: Book }) {
  return (
    <div className="relative mx-auto aspect-[10/11] w-full max-w-[34rem]">
      {published.slice(0, places.length).map((b, i) =>
        b.cover ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={b.slug}
            src={b.cover.src}
            width={b.cover.width}
            height={b.cover.height}
            alt={b.cover.alt}
            className="absolute h-auto shadow-[0_1px_1px_rgba(37,35,33,0.10),0_10px_26px_-12px_rgba(37,35,33,0.42),0_30px_60px_-30px_rgba(37,35,33,0.30)]"
            style={places[i]}
          />
        ) : null,
      )}
      {/* The clip trims the white edge of the 3D render; the shadow sits outside it. */}
      <div className="absolute left-0 top-[47%] w-[50%] [filter:drop-shadow(0_12px_18px_rgba(37,35,33,0.35))]">
        <div style={{ clipPath: 'polygon(0.9% 1.2%, 9% 0.7%, 99.2% 1.6%, 99.2% 97.3%, 12% 99.6%, 0.9% 99.2%)' }}>
          <BookCover book={sample} />
        </div>
      </div>
    </div>
  );
}
