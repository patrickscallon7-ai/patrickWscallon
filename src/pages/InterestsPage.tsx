import React from 'react';
import { BookOpen, Compass, Music, Trophy } from 'lucide-react';
import { FavoriteBooksSection } from '../components/FavoriteBooksSection';
import {
  CLASSICAL_REPERTOIRE,
  INTEREST_MEDIA,
  JAPAN_TRIP_PHOTOS,
  NEWPORT_TRIP_PHOTOS,
} from '../data/portfolioData';

const MARQUEE_PHRASES = [
  'Chess · Arena Candidate Master (ACM)',
  'Reading · Finance, Psychology & Leadership',
  'Traveling · Newport & Japan (2026)',
  'Mozart · Requiem in D minor, K. 626',
  'Holst · Brook Green Suite, H. 190',
  'Bach · Cello Suite No. 1, BWV 1007',
];

export const InterestsPage: React.FC = () => {
  const featuredPiece = CLASSICAL_REPERTOIRE.find((p) => p.featured) ?? CLASSICAL_REPERTOIRE[0];
  const companionPieces = CLASSICAL_REPERTOIRE.filter((p) => p.id !== featuredPiece.id);

  return (
    <div className="pt-28 pb-24 lg:pt-36">
      <div className="mx-auto max-w-[1120px] px-6 lg:px-8">
        <header data-scroll-speed="-0.025" className="reveal-item max-w-3xl">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#1e2f47] uppercase">
            Personal Interests
          </p>
          <h1 className="mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] font-semibold tracking-[-0.038em] text-[#111318]">
            Beyond the <span className="font-editorial font-normal">professional.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#525866]">
            The strategy, reading, travel, and music outside formal business and coursework that
            shape my curiosity, patience, and perspective.
          </p>
        </header>
      </div>

      {/* Subtle off-white scrolling editorial marquee ribbon */}
      <div
        className="marquee-shell mt-12 overflow-hidden border-y border-[#111318]/10 bg-[#efeee9]/80 py-4"
        aria-hidden="true"
      >
        <div className="marquee-track flex items-center gap-10 whitespace-nowrap font-editorial text-[22px] text-[#111318]/75">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-10">
              <span>{phrase}</span>
              <span className="font-mono text-[12px] text-[#1e2f47]">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-[1120px] px-6 lg:px-8">
        {/* Chess & Reading — Editorial Photo Cards */}
        <section className="grid gap-6 md:grid-cols-2">
          <article
            data-scroll-speed="0.015"
            className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[28px] p-5 sm:p-6"
          >
            <div>
              <figure>
                <div className="aspect-[16/10] overflow-hidden rounded-[20px] border border-[#111318]/10 bg-[#2b1a1c]">
                  <img
                    src={INTEREST_MEDIA.chess.src}
                    alt={INTEREST_MEDIA.chess.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[10.5px] text-[#525866]">
                  {INTEREST_MEDIA.chess.caption}
                </figcaption>
              </figure>

              <div className="mt-5 flex items-center gap-2 font-mono text-[11.5px] text-[#1e2f47]">
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>Arena Candidate Master (ACM)</span>
              </div>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
                Chess
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#525866]">
                I first picked up chess by watching others play, paying attention to how each move
                opened or closed possibilities across the board. I played actively throughout my
                freshman year, stepped away for a stretch, and have recently returned to the game
                with a deeper appreciation for patience, calculation, and disciplined thinking.
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#525866]">
                Earning the <strong className="text-[#111318]">Arena Candidate Master (ACM)</strong>{' '}
                title remains a meaningful milestone—reflecting hours of pattern recognition and
                staying composed under time pressure.
              </p>
            </div>
            <p className="mt-6 border-t border-[#111318]/8 pt-4 text-[12.5px] leading-relaxed text-[#525866]">
              Footnote: Also created <strong>Free Chess Lessons</strong>, an educational study
              resource featuring 5,000+ lessons covering openings, strategy, and puzzles.
            </p>
          </article>

          <article
            data-scroll-speed="-0.015"
            className="reveal-item editorial-card flex flex-col justify-between overflow-hidden rounded-[28px] p-5 sm:p-6"
          >
            <div>
              <figure>
                <div className="aspect-[16/10] overflow-hidden rounded-[20px] border border-[#111318]/10 bg-[#2a2118]">
                  <img
                    src={INTEREST_MEDIA.reading.src}
                    alt={INTEREST_MEDIA.reading.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[10.5px] text-[#525866]">
                  {INTEREST_MEDIA.reading.caption}
                </figcaption>
              </figure>

              <div className="mt-5 flex items-center gap-2 font-mono text-[11.5px] text-[#1e2f47]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Finance · Psychology · Leadership</span>
              </div>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[#111318]">
                Reading
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#525866]">
                Reading is where curiosity turns into lasting perspective. I gravitate toward books
                on finance, psychology, leadership, and human behavior—subjects that explain why
                people make the decisions they do and offer practical lessons I can carry throughout
                life.
              </p>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#525866]">
                Whether exploring risk and uncertainty or learning how patience shapes long-term
                outcomes, I read to challenge my assumptions and build habits that compound well
                beyond the classroom.
              </p>
            </div>
            <p className="mt-6 border-t border-[#111318]/8 pt-4 font-mono text-[11.5px] text-[#525866]">
              Explore my three favorite books directly below.
            </p>
          </article>
        </section>

        {/* Traveling — Full-width editorial feature with Newport & personal Japan trip photography */}
        <section
          data-scroll-scale="true"
          className="reveal-item editorial-card mt-8 overflow-hidden rounded-[30px] p-6 sm:p-9"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-[11.5px] text-[#1e2f47]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Traveling · Perspective &amp; Culture</span>
              </div>
              <h2 className="mt-2 text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[#111318]">
                Seeing the world{' '}
                <span className="font-editorial whitespace-nowrap font-normal">with open eyes.</span>
              </h2>
            </div>
            <div className="space-y-3 text-[15px] leading-[1.7] text-[#525866] lg:col-span-6">
              <p>
                Traveling pushes me beyond familiar routines and sharpens how I observe places and
                people. In <strong className="text-[#111318]">2026</strong>, I traveled to both{' '}
                <strong className="text-[#111318]">Newport, Rhode Island</strong> and{' '}
                <strong className="text-[#111318]">Japan</strong>—two very different settings that
                left a lasting impression.
              </p>
              <p>
                I have a deep appreciation for Asian cultures, history, and traditions, and I value
                learning from different ways of life—how communities preserve heritage while moving
                thoughtfully into the future.
              </p>
            </div>
          </div>

          {/* Sub-gallery 01: Newport, Rhode Island — 2026 */}
          <div className="mt-9">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111318]/10 pb-2.5">
              <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#111318]">
                Newport, Rhode Island — 2026
              </h3>
              <span className="font-mono text-[10.5px] tracking-[0.06em] text-[#525866] uppercase">
                01 · 3 Personal Photographs
              </span>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {NEWPORT_TRIP_PHOTOS.map((photo) => (
                <figure key={photo.src} className="flex flex-col">
                  <div className="aspect-[3/4] overflow-hidden rounded-[22px] border border-[#111318]/10 bg-[#1a1c20]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${photo.objectPosition}`}
                    />
                  </div>
                  <figcaption className="mt-2.5 flex flex-col gap-0.5 text-[12.5px]">
                    <span className="font-semibold text-[#111318]">{photo.caption}</span>
                    <span className="font-mono text-[10.5px] text-[#525866]">{photo.credit}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* Sub-gallery 02: Japan — 2026 */}
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111318]/10 pb-2.5">
              <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#111318]">
                Japan — 2026
              </h3>
              <span className="font-mono text-[10.5px] tracking-[0.06em] text-[#525866] uppercase">
                02 · 4 Personal Photographs
              </span>
            </div>
            <figure className="mt-5">
              <div className="aspect-[16/10] overflow-hidden rounded-[22px] border border-[#111318]/10 bg-[#1f2933]">
                <img
                  src={INTEREST_MEDIA.japan.src}
                  alt={INTEREST_MEDIA.japan.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="font-semibold text-[#111318]">
                  {INTEREST_MEDIA.japan.caption}
                </span>
                <span className="font-mono text-[10.5px] text-[#525866]">
                  {INTEREST_MEDIA.japan.credit}
                </span>
              </figcaption>
            </figure>

            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {JAPAN_TRIP_PHOTOS.map((photo) => (
                <figure key={photo.src} className="flex flex-col">
                  <div className="aspect-[3/4] overflow-hidden rounded-[22px] border border-[#111318]/10 bg-[#1f2933]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={`h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03] ${photo.objectPosition}`}
                    />
                  </div>
                  <figcaption className="mt-2.5 flex flex-col gap-0.5 text-[12.5px]">
                    <span className="font-semibold text-[#111318]">{photo.caption}</span>
                    <span className="font-mono text-[10.5px] text-[#525866]">{photo.credit}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Authentic Historical Classical Music Showcase */}
        <section className="mt-16" aria-labelledby="classical-music-heading">
          <div className="reveal-item max-w-3xl" data-scroll-speed="-0.02">
            <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.05em] text-[#1e2f47] uppercase">
              <Music className="h-4 w-4" aria-hidden="true" />
              <span>Classical Music Repertoire</span>
            </div>
            <h2
              id="classical-music-heading"
              className="mt-2 text-[clamp(2rem,3.8vw,3rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[#111318]"
            >
              Three works in <span className="font-editorial font-normal">regular rotation.</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525866]">
              Classical music remains a constant source of focus and reflection—featured alongside
              authentic historical portraits of the composers behind each score.
            </p>
          </div>

          {/* Larger Featured Editorial Card — Mozart Requiem */}
          <article
            data-scroll-scale="true"
            className="reveal-item editorial-card mt-8 overflow-hidden rounded-[32px] p-6 sm:p-9 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <figure className="lg:col-span-5">
                <div className="aspect-[4/5] overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#1c1a18] shadow-sm">
                  <img
                    src={featuredPiece.portraitSrc}
                    alt={featuredPiece.portraitAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2.5 font-mono text-[10.5px] text-[#525866]">
                  {featuredPiece.portraitCredit}
                </figcaption>
              </figure>

              <div className="lg:col-span-7">
                <p className="font-mono text-[11.5px] tracking-[0.08em] text-[#7c2d36] uppercase">
                  Featured Work · {featuredPiece.era}
                </p>
                <h3 className="mt-2.5 text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.028em] text-[#111318]">
                  {featuredPiece.work}
                </h3>
                <p className="font-editorial mt-1.5 text-[26px] text-[#525866]">
                  {featuredPiece.composer}
                </p>

                <p className="mt-5 text-[15.5px] leading-[1.72] text-[#111318]/90">
                  {featuredPiece.reflection}
                </p>

                {featuredPiece.history && (
                  <div className="mt-5 rounded-2xl border border-[#111318]/10 bg-[#f6f5f1] p-5 sm:p-6">
                    <p className="font-mono text-[10.5px] tracking-[0.08em] text-[#1e2f47] uppercase">
                      Commission &amp; Unfinished History
                    </p>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-[#262b35]">
                      {featuredPiece.history}
                    </p>
                  </div>
                )}

                <p className="mt-5 font-mono text-[11.5px] text-[#525866]">
                  {featuredPiece.details}
                </p>
              </div>
            </div>
          </article>

          {/* Companion Works — Holst & Bach */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {companionPieces.map((piece, idx) => (
              <article
                key={piece.id}
                data-scroll-speed={idx === 0 ? '0.015' : '-0.015'}
                className="reveal-item editorial-card flex flex-col justify-between rounded-[28px] p-6 sm:p-7"
              >
                <div className="grid gap-5 sm:grid-cols-[140px_1fr] sm:items-start">
                  <figure>
                    <div className="aspect-[3/4] overflow-hidden rounded-[16px] border border-[#111318]/12 bg-[#1c1a18]">
                      <img
                        src={piece.portraitSrc}
                        alt={piece.portraitAlt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-2 font-mono text-[9.5px] leading-snug text-[#525866]">
                      {piece.portraitCredit}
                    </figcaption>
                  </figure>

                  <div>
                    <p className="font-mono text-[11px] text-[#1e2f47]">{piece.era}</p>
                    <h3 className="mt-1.5 text-[21px] leading-snug font-semibold tracking-[-0.02em] text-[#111318]">
                      {piece.work}
                    </h3>
                    <p className="font-editorial mt-1 text-[20px] text-[#525866]">
                      {piece.composer}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.68] text-[#525866]">
                      {piece.reflection}
                    </p>

                    {piece.movements && piece.movements.length > 0 && (
                      <div className="mt-4 border-t border-[#111318]/10 pt-3">
                        <p className="font-mono text-[10px] tracking-[0.08em] text-[#1e2f47] uppercase">
                          Complete Movements
                        </p>
                        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-medium text-[#111318]">
                          {piece.movements.map((mv) => (
                            <li key={mv}>{mv}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <p className="mt-5 border-t border-[#111318]/8 pt-3 font-mono text-[11px] text-[#525866]">
                  {piece.details}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* My Favorite Books section (3 authentic published covers) */}
        <FavoriteBooksSection />
      </div>
    </div>
  );
};
