import { weddingConfig, type Contact } from '../config/weddingConfig';
import { EightPointStar, GeometricPattern, Medallion, OrnamentDivider } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

function ContactCard({ c }: { c: Contact }) {
  const { groom, bride } = weddingConfig.couple;
  const wa = `https://wa.me/${c.phone}?text=${encodeURIComponent(
    `Assalamu Alaikum ${c.name}, I'm reaching out regarding ${groom.firstName} & ${bride.firstName}'s wedding.`,
  )}`;
  return (
    <div className="card-luxe flex flex-col gap-5 p-6 text-center">
      <div>
        <p className="text-[0.6rem] uppercase tracking-[0.25em] text-gold-dark">{c.relation}</p>
        <p className="mt-1 font-script text-5xl text-emerald-800">{c.name}</p>
        <p className="mt-2 text-sm tabular-nums text-ink/70">{c.displayPhone}</p>
      </div>
      <div className={`grid gap-2 ${c.instagram ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <a href={`tel:+${c.phone}`} className="btn-outline px-2 border-emerald-800/30 text-emerald-800 hover:bg-emerald-800 hover:text-ivory">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
          </svg>
          Call
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-outline px-2 border-[#1F8F5A] bg-[#1F8F5A] text-white hover:bg-[#187548]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z" />
          </svg>
          Chat
        </a>
        {c.instagram && (
          <a
            href={`https://instagram.com/${c.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram @${c.instagram}`}
            className="btn-outline px-2 border-transparent bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white hover:opacity-90"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            Insta
          </a>
        )}
      </div>
      {c.instagram && <p className="-mt-2 text-xs text-ink/50">@{c.instagram}</p>}
    </div>
  );
}

export function Footer() {
  const { contacts, closing, couple, meta } = weddingConfig;
  return (
    <>
      <section id="contact" className="relative overflow-hidden bg-sand px-5 py-24 sm:py-32">
        <GeometricPattern color="#9C7A3C" opacity={0.07} size={90} />
        <div className="relative mx-auto max-w-md">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Reach Out"
            subtitle="For directions or any assistance, feel free to call or message."
          />
          <div className="grid gap-4">
            {contacts.map((c, i) => (
              <Reveal key={c.phone} delay={i * 0.08}>
                <ContactCard c={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-emerald-950 px-5 pb-28 pt-24 text-center text-ivory">
        <GeometricPattern opacity={0.1} size={80} />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <Medallion className="h-full w-full animate-spin-slow text-gold/[0.07]" />
        </div>
        <Reveal className="relative mx-auto max-w-xl">
          <EightPointStar className="mx-auto h-9 w-9 text-gold" />
          <h2 className="mt-6 font-display text-3xl text-gold-light sm:text-4xl">{closing.heading}</h2>
          <p className="mt-5 font-display text-xl italic leading-relaxed text-ivory/80">{closing.message}</p>
          <OrnamentDivider className="mt-8 text-gold/70" />
          <p className="mt-8 font-script text-6xl text-gold-gradient animate-shimmer">
            {couple.groom.firstName} &amp; {couple.bride.firstName}
          </p>
          <p className="mt-3 text-[0.66rem] uppercase tracking-luxe text-ivory/60">{closing.signOff}</p>
          <p className="mt-6 inline-block rounded-full border border-gold/30 px-4 py-1.5 text-xs tracking-[0.2em] text-gold-light">
            {meta.hashtag}
          </p>
          <a href="#top" className="mx-auto mt-10 block w-fit text-[0.6rem] uppercase tracking-[0.3em] text-ivory/40 hover:text-gold-light">
            ↑ Back to top
          </a>
        </Reveal>
      </footer>
    </>
  );
}
