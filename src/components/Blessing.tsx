import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, EightPointStar, GeometricPattern, OrnamentDivider } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';

function PersonCard({
  role,
  name,
  parents,
  grandparents,
}: {
  role: string;
  name: string;
  parents: string;
  grandparents: string;
}) {
  return (
    <div className="card-luxe px-6 py-9 text-center">
      <CornerFlourish className="absolute left-3 top-3 h-8 w-8 text-gold/60" />
      <CornerFlourish className="absolute right-3 top-3 h-8 w-8 -scale-x-100 text-gold/60" />
      <p className="text-[0.62rem] uppercase tracking-luxe text-gold-dark">{role}</p>
      <h3 className="mt-3 font-script text-5xl text-emerald-800">{name}</h3>
      <p className="mt-4 font-display text-lg italic leading-snug text-ink/80">{parents}</p>
      <p className="mt-2 text-xs tracking-wide text-ink/55">{grandparents}</p>
    </div>
  );
}

export function Blessing() {
  const { invitation, couple } = weddingConfig;
  return (
    <section id="blessing" className="relative overflow-hidden bg-ivory px-5 py-24 sm:py-32">
      <GeometricPattern color="#9C7A3C" opacity={0.08} size={90} />

      {/* Invitation copy */}
      <Reveal className="relative mx-auto max-w-xl text-center">
        <EightPointStar className="mx-auto h-10 w-10 text-gold" />
        <p className="mt-6 text-[0.66rem] uppercase tracking-luxe text-gold-dark">{invitation.hosts}</p>
        <OrnamentDivider className="mt-4 text-gold-dark" />
        <p className="mt-5 font-display text-2xl leading-relaxed text-emerald-900 sm:text-[1.7rem]">
          {invitation.lead} {invitation.body}
        </p>
      </Reveal>

      <div className="relative mx-auto mt-14 grid max-w-4xl items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <Reveal>
          <PersonCard
            role="The Groom"
            name={couple.groom.fullName}
            parents={couple.groom.parentsLine}
            grandparents={couple.groom.grandparentsLine}
          />
        </Reveal>
        <Reveal delay={0.15} className="flex justify-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-emerald-900 font-script text-3xl text-gold-light shadow-lg">
            &amp;
          </span>
        </Reveal>
        <Reveal delay={0.3}>
          <PersonCard
            role="The Bride"
            name={couple.bride.fullName}
            parents={couple.bride.parentsLine}
            grandparents={couple.bride.grandparentsLine}
          />
        </Reveal>
      </div>
    </section>
  );
}
