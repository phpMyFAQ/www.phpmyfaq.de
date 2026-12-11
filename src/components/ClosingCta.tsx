import Link from 'next/link';
import styles from './ClosingCta.module.scss';
import blocks from './ContentBlocks.module.scss';

// The last block of the homepage: the two ways to start, free and paid.
export default function ClosingCta() {
  return (
    <section className={styles.section} aria-labelledby="closing-cta-heading">
      <div className="container">
        <h2 id="closing-cta-heading">Start with phpMyFAQ</h2>
        <p>Download the current release for free, or get support from the maintainers for your own installation.</p>
        <div className={styles.actions}>
          <Link href="/download" className={blocks.cta}>
            Download phpMyFAQ
          </Link>
          <Link href="/support/cost" className={blocks.ctaSecondary}>
            Professional support
          </Link>
        </div>
      </div>
    </section>
  );
}