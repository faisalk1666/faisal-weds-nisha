import { OrnamentDivider } from './Ornaments';
import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  arabic,
  subtitle,
  tone = 'light',
}: {
  eyebrow: string;
  title: string;
  arabic?: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <Reveal className="mx-auto mb-12 max-w-xl text-center sm:mb-16">
      {arabic && (
        <p lang="ar" dir="rtl" className={`font-arabic text-2xl ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>
          {arabic}
        </p>
      )}
      <p className={`mt-2 text-[0.68rem] font-medium uppercase tracking-luxe ${dark ? 'text-gold-light/80' : 'text-gold-dark'}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl ${dark ? 'text-ivory' : 'text-emerald-900'}`}>
        {title}
      </h2>
      <OrnamentDivider className={`mt-5 ${dark ? 'text-gold' : 'text-gold-dark'}`} />
      {subtitle && (
        <p className={`mx-auto mt-5 max-w-md text-[0.95rem] leading-relaxed ${dark ? 'text-ivory/70' : 'text-ink/70'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
