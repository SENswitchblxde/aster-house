import type { Metadata } from 'next';
import Container from '@/components/Container';
import Reveal from '@/components/Reveal';
import PageHero from '@/components/PageHero';
import ShelfEntry from '@/components/ShelfEntry';
import CTASection from '@/components/CTASection';
import SectionHeading from '@/components/SectionHeading';
import { authorReviews, bookshelf, type ShelfBook } from '@/content/bookshelf';

export const metadata: Metadata = {
  title: 'Our Bookshelf: books we’ve helped make',
  description:
    'A growing collection of titles Aster House Books has had the pleasure of helping bring into the world.',
  alternates: { canonical: '/our-bookshelf' },
};

function Shelf({ books }: { books: ShelfBook[] }) {
  return (
    <div className="grid gap-x-20 gap-y-20 sm:gap-y-28 lg:grid-cols-2 xl:gap-x-28">
      {books.map((book, i) => {
        /* An odd book out takes the full row instead of leaving a gap. */
        const wide = i === books.length - 1 && i % 2 === 0;
        return (
          <Reveal key={book.slug} delay={(i % 2) * 90} className={wide ? 'lg:col-span-2' : ''}>
            <ShelfEntry book={book} wide={wide} />
          </Reveal>
        );
      })}
    </div>
  );
}

export default function OurBookshelfPage() {
  const ours = bookshelf.filter((b) => b.imprint);

  return (
    <>
      <PageHero
        eyebrow="Our Bookshelf"
        title="Books We’ve Helped Make"
        lede={
          <p>
            Not every book we work on carries the Aster House Books imprint. And we’re just as proud
            of those that don’t.
          </p>
        }
      >
        <div className="-mt-5 max-w-measure space-y-6 font-text text-body text-ink-soft">
          <p>
            We work with authors and publishers at different stages of the publishing journey, from
            shaping early manuscript drafts to refining the writing, designing pages and preparing
            books for print and digital publication.
          </p>
          <p>
            Here’s a growing collection of titles we’ve had the pleasure of helping bring into the
            world.
          </p>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <Shelf books={bookshelf.filter((b) => !b.imprint)} />
        </Container>
      </section>

      {ours.length > 0 && (
        <section className="border-t border-ink/12 py-20 sm:py-28">
          <Container>
            <SectionHeading
              title="Our Books"
              lede={<p>Published under the Aster House Books imprint.</p>}
              className="mb-14 sm:mb-20"
            />
            <Shelf books={ours} />
          </Container>
        </section>
      )}

      {authorReviews.length > 0 && (
        <section className="border-t border-ink/12 bg-paper-deep/60 py-20 sm:py-28">
          <Container>
            <h2 className="eyebrow text-burgundy">In their words</h2>
            <div className="mt-10 space-y-20">
              {authorReviews.map((r) => (
                <Reveal key={r.name}>
                  <figure className="grid gap-10 lg:grid-cols-[2fr_1fr] lg:gap-20">
                    <blockquote className="max-w-measure space-y-6 text-lede text-ink">
                      {r.paragraphs.map((t, i) => (
                        <p key={t}>
                          {i === 0 && '“'}
                          {t}
                          {i === r.paragraphs.length - 1 && '”'}
                        </p>
                      ))}
                    </blockquote>
                    <figcaption className="self-end border-t border-ink/20 pt-6">
                      <span className="block font-display text-[1.5rem] text-ink">{r.name}</span>
                      {r.book && (
                        <span className="mt-2 block font-text text-body text-ink-soft">
                          Author of <cite>{r.book}</cite>
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection
        eyebrow=""
        title="Working on a book of your own?"
        body="Whether you need an experienced editorial eye or a team to take your manuscript through production, we’d love to hear from you."
        cta={{ label: "Let's Talk About Your Book", href: '/start-your-book' }}
        bookSlug=""
      />
    </>
  );
}
