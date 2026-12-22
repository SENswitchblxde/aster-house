/**
 * OUR BOOKSHELF — real, published books we have helped make.
 *
 * Separate from content/books.ts, which holds the in-house sample editions.
 *
 * To add a book:
 *   1. Put the front cover in /public/bookshelf (webp or jpg, about 1200px wide).
 *   2. Copy an entry below and fill it in. `width` and `height` are the pixel
 *      size of the cover file, so its own proportions are kept.
 *   3. Keep the description between 40 and 60 words.
 *
 * The page lays itself out for any number of books. A book with no cover or no
 * purchase link shows up in `npm run dev` only, never on the live site.
 *
 * Don't list the services we provided for a book here.
 */
export type ShelfBook = {
  slug: string;
  title: string;
  author: string;
  description: string;
  cover?: { src: string; width: number; height: number; alt: string };
  /** Purchase page. Opens in a new tab. */
  buyUrl?: string;
  /** Published under our own imprint: listed in the "Our Books" section. */
  imprint?: boolean;
};

const shelf: ShelfBook[] = [
  {
    slug: 'why-everything-feels-hard',
    imprint: true,
    buyUrl: 'https://www.amazon.in/dp/B0HX2ZDPQ6',
    title: 'Why Everything Feels Hard',
    author: 'K. Greene',
    description:
      'You answer the emails, attend the meetings, remember the birthdays. So why does starting anything feel impossible? Counsellor K. Greene traces how modern life wears down our capacity to choose, from endless stimulation to crowded loneliness, and offers small, honest experiments for getting a little of your say back.',
    cover: {
      src: '/bookshelf/why-everything-feels-hard.webp',
      width: 1200,
      height: 1920,
      alt: 'Cover of Why Everything Feels Hard by K. Greene: large black type on cream, with the word Hard in red.',
    },
  },
  {
    slug: 'la-admision',
    buyUrl: 'https://www.amazon.in/dp/B0HV4XGCNC',
    title: 'La Admisión',
    author: 'Reyansh Padmapati',
    description:
      'Spain, 1498. Father Lucas Hernandez arrives at a church on the coast to obtain a confession from José Cortés, who has been held there for two years and has no intention of giving one. As the days pass, the priest begins to question the authority he serves and the faith that brought him.',
    cover: {
      src: '/bookshelf/la-admision.webp',
      width: 1120,
      height: 1540,
      alt: 'Cover of La Admisión by Reyansh Padmapati: a deep maroon oval holding the title, framed by an ornate engraving of cherubs and foliage.',
    },
  },
  {
    slug: 'relative-truths',
    buyUrl: 'https://www.amazon.in/dp/B0HWPVNKVH',
    title: 'Relative Truths',
    author: 'EPK Sandeep',
    description:
      'Forty-one relatives share the family WhatsApp group, yet hardly anyone calls. With an overseas posting weeks away, the narrator goes home for Sankranti with three rules and a bet to win: one real conversation with every relative he has drifted from. A short, warm story about joint families, festivals and phones.',
    cover: {
      src: '/bookshelf/relative-truths.webp',
      width: 1200,
      height: 1920,
      alt: 'Cover of Relative Truths by EPK Sandeep: on a mustard background, a hand reaches for slippers under a woven cot.',
    },
  },
];

const isReady = (b: ShelfBook) => Boolean(b.cover && b.buyUrl);

export const bookshelf = shelf.filter(
  (b) => isReady(b) || process.env.NODE_ENV !== 'production',
);

/** Reviews from authors, in their own words. Only add text the author has written or approved. */
export type AuthorReview = {
  paragraphs: string[];
  name: string;
  /** Set for a published author; leave out when someone else wrote the review. */
  book?: string;
};

export const authorReviews: AuthorReview[] = [
  {
    name: 'EPK Sandeep',
    book: 'Relative Truths: A One-to-One Experiment in a Joint Family',
    paragraphs: [
      'As a debut author, I had many doubts about turning my manuscript into a publishable book. Working with Sheeba and Aster House was a wonderful experience.',
      'What I appreciated most was that Sheeba understood the central theme of my book and helped me improve the storytelling without compromising my original voice. Her constructive feedback, attention to detail, patience and professional guidance gave me greater confidence as an author.',
      'Her support continued even after publication, which I truly appreciate.',
      'I would happily recommend Aster House to aspiring authors looking for thoughtful and professional editorial guidance.',
    ],
  },
  {
    name: 'Family of the author, La Admisión',
    paragraphs: [
      'Sheeba was extremely helpful through the entire process: the editing, the print edition and every step of KDP. She is a very talented editor, and I can’t recommend her highly enough.',
    ],
  },
];
