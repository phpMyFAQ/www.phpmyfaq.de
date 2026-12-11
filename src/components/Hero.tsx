import Link from 'next/link';
import { formatReleaseDate, isDevelopmentAhead, requireVersions } from '@/lib/data';
import { phpRequirementFor } from '@/data/security';
import { getCurrentSecurityNotice } from '@/lib/news';

// "4.1.9" -> "4.1": the eyebrow names the release line, the exact version
// goes in the release note below the buttons.
const releaseLine = (version: string) => version.split('.').slice(0, 2).join('.');

export default function Hero() {
  const versions = requireVersions();
  const showDevelopment = isDevelopmentAhead(versions.development, versions.stable);
  const php = phpRequirementFor(versions.stable);
  const notice = getCurrentSecurityNotice();

  return (
    <section className="promo">
      <div className="container promo-grid">
        <div>
          <p className="eyebrow">phpMyFAQ {releaseLine(versions.stable)}</p>
          <h1 className="title">
            The open source FAQ system you <span className="highlight">host yourself</span>
          </h1>

          {notice && (
            <p className="security-notice" role="note">
              <strong>Security notice</strong> ({formatReleaseDate(notice.date)}):{' '}
              <Link href={`/news/${notice.date.slice(0, 4)}/#${notice.date}`}>Read the details &rarr;</Link>
            </p>
          )}

          <p className="intro">
            A mobile-friendly, feature-rich, AI-ready open source FAQ web app for PHP {php}. Free since 2001.
          </p>

          <div className="btns">
            <Link href="/download" className="btn btn-light">
              Download phpMyFAQ
            </Link>
            <Link href="/demo" className="btn btn-outline-light">
              Live Demo
            </Link>
          </div>

          <p className="release-note">
            Latest release: <strong>{versions.stable}</strong> ({formatReleaseDate(versions.stable_released)})
            {showDevelopment && (
              <>
                {' '}
                &middot; <Link href="/download/#development">Try {versions.development}</Link>
              </>
            )}
          </p>
        </div>

        <figure className="promo-visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/screenshots/frontend-categories.webp"
            alt="phpMyFAQ public category overview"
            width={1800}
            height={1029}
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </div>
    </section>
  );
}