import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFlourish, GeometricPattern } from './ui/Ornaments';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older / non-secure contexts.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function Share() {
  const { share, couple } = weddingConfig;
  const url = share.siteUrl || window.location.origin;
  const [copied, setCopied] = useState(false);
  const canNativeShare = typeof navigator !== 'undefined' && 'share' in navigator;

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${share.message}\n${url}`)}`;

  const onCopy = async () => {
    if (await copyText(url)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const onNativeShare = async () => {
    try {
      await navigator.share({
        title: `${couple.groom.firstName} & ${couple.bride.firstName} · Wedding Invitation`,
        text: share.message,
        url,
      });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <section id="share" className="relative overflow-hidden bg-ivory px-5 py-24 sm:py-32">
      <GeometricPattern color="#9C7A3C" opacity={0.07} size={90} />
      <div className="relative mx-auto max-w-md">
        <SectionHeading
          eyebrow="Share the Joy"
          title="Share the Invitation"
          subtitle="Share this invitation with beloved family, relatives and friends."
        />

        <Reveal className="flex flex-col gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full border-[#1F8F5A] bg-[#1F8F5A] py-3.5 text-white hover:bg-[#187548]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.5-.3z" />
            </svg>
            Share via WhatsApp
          </a>
          <div className={`grid gap-3 ${canNativeShare ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {canNativeShare && (
              <button
                type="button"
                onClick={onNativeShare}
                className="btn-outline border-emerald-800 bg-emerald-800 py-3.5 text-ivory hover:bg-emerald-900"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
                </svg>
                Share
              </button>
            )}
            <button
              type="button"
              onClick={onCopy}
              aria-live="polite"
              className="btn-outline border-gold py-3.5 text-gold-deep hover:bg-gold/10"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {copied ? (
                  <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <>
                    <rect x="9" y="9" width="12" height="12" rx="2" />
                    <path d="M5 15V5a2 2 0 012-2h10" />
                  </>
                )}
              </svg>
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex justify-center">
          <div className="card-luxe w-full max-w-[17rem] px-6 py-7 text-center">
            <CornerFlourish className="absolute left-2.5 top-2.5 h-6 w-6 text-gold/60" />
            <CornerFlourish className="absolute right-2.5 top-2.5 h-6 w-6 -scale-x-100 text-gold/60" />
            <div className="mx-auto w-fit rounded-xl bg-white p-3 shadow-inner ring-1 ring-gold/20">
              <QRCodeSVG value={url} size={176} fgColor="#0B2E26" bgColor="#FFFFFF" level="M" marginSize={0} />
            </div>
            <p className="mt-5 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-emerald-900">Invitation QR Code</p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/55">Scan with your phone camera to open the invitation.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
