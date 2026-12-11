/* eslint-disable @next/next/no-img-element */
import { CONTACT, NAV, SOCIAL, wa } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="ftr">
        <a href="#top" className="ftr-brand" aria-label="Back to top">
          <img src="/img/logo-light.webp" alt="Inner Peace Indonesia" width={320} height={250} loading="lazy" />
        </a>
        <div className="ftr-cols">
          <nav className="ftr-nav" aria-label="Footer">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="ftr-meta">
            <a href={wa()} target="_blank" rel="noopener">WhatsApp</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            {SOCIAL.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener">
                {s.label}
              </a>
            ))}
          </div>
          <p className="ftr-copy">© 2026 <span translate="no">Inner Peace Indonesia</span>. Recognizing your heart essence.</p>
        </div>
      </div>
    </footer>
  );
}
