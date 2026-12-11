import styles from './support.module.scss';
import PageLayout, { generatePageMetadata } from '@/components/PageLayout';
import Link from 'next/link';
import { Metadata } from 'next';
import Icon from '@/components/Icon';
import blocks from '@/components/ContentBlocks.module.scss';

export const metadata: Metadata = generatePageMetadata(
  'Support',
  'Get support for phpMyFAQ through our community, documentation, and professional services',
);

export default function SupportPage() {
  return (
    <PageLayout title="Support">
      <p className={blocks.lead}>
        Whether you need help getting started or require professional assistance, we&apos;re here to support you every
        step of the way.
      </p>

      <div className={blocks.grid3}>
        <article className={blocks.card}>
          <div className={blocks.icon}>
            <Icon name="comments" />
          </div>
          <h3>Community Support</h3>
          <p>Join our vibrant community and get help from fellow phpMyFAQ users and developers.</p>
          <ul className={blocks.list}>
            <li>
              <a href="https://forum.phpmyfaq.de" target="_blank" rel="noopener noreferrer">
                Support Forum
              </a>
              <span className={blocks.meta}>Community Q&amp;A</span>
            </li>
            <li>
              <a href="https://discord.gg/wszhTceuNM" target="_blank" rel="noopener noreferrer">
                Discord Community
              </a>
              <span className={blocks.meta}>Real-time chat</span>
            </li>
            <li>
              <a href="https://github.com/thorsten/phpMyFAQ/discussions" target="_blank" rel="noopener noreferrer">
                GitHub Discussions
              </a>
              <span className={blocks.meta}>Ask questions &amp; share</span>
            </li>
            <li>
              <a href="https://github.com/thorsten/phpMyFAQ/issues" target="_blank" rel="noopener noreferrer">
                Bug Reports
              </a>
              <span className={blocks.meta}>Report issues &amp; features</span>
            </li>
          </ul>
        </article>

        <article className={blocks.card}>
          <div className={blocks.icon}>
            <Icon name="rocket" />
          </div>
          <h3>Professional Support</h3>
          <p>Need expert help? Our professional services ensure your phpMyFAQ runs perfectly.</p>
          <ul className={blocks.list}>
            <li>Custom development &amp; consulting</li>
            <li>Installation &amp; configuration</li>
            <li>Performance optimization</li>
            <li>Training &amp; workshops</li>
            <li>Priority bug fixes</li>
          </ul>
          <p className={styles.cardNote}>
            Commercial support includes a defined support period. Our vulnerability handling, support periods, and SBOM
            provision under the EU Cyber Resilience Act are documented in the{' '}
            <Link href="/security">Security Policy</Link>.
          </p>
          <p className={styles.cardNote}>
            <Link href="/support/cost/">See plans and prices</Link>
          </p>
          <a href="mailto:thorsten@phpmyfaq.de" className={blocks.cta}>
            Contact Us
          </a>
        </article>

        <article className={blocks.card}>
          <div className={blocks.icon}>
            <Icon name="book" />
          </div>
          <h3>Documentation</h3>
          <p>Comprehensive guides and resources to help you master phpMyFAQ.</p>
          <ul className={blocks.list}>
            <li>
              <Link href="/documentation">User Documentation</Link>
              <span className={blocks.meta}>Complete guides</span>
            </li>
            <li>
              <Link href="/docs/standards">Developer Docs</Link>
              <span className={blocks.meta}>Coding standards</span>
            </li>
            <li>
              <a href="https://api-docs.phpmyfaq.de/" target="_blank" rel="noopener noreferrer">
                API Reference
              </a>
              <span className={blocks.meta}>OpenAPI specs</span>
            </li>
          </ul>
        </article>
      </div>

      <h2 className={blocks.heading}>Additional Resources</h2>
      <div className={styles.resourceGrid}>
        <Link href="/changelog" className={styles.resourceItem}>
          <Icon name="clipboard-list" className={styles.resourceIcon} />
          <span>Changelog</span>
        </Link>
        <Link href="/advisories" className={styles.resourceItem}>
          <Icon name="shield-alt" className={styles.resourceIcon} />
          <span>Security Advisories</span>
        </Link>
        <Link href="/security" className={styles.resourceItem}>
          <Icon name="user-shield" className={styles.resourceIcon} />
          <span>Security Policy</span>
        </Link>
        <Link href="/translations" className={styles.resourceItem}>
          <Icon name="globe" className={styles.resourceIcon} />
          <span>Translations</span>
        </Link>
        <Link href="/requirements" className={styles.resourceItem}>
          <Icon name="cog" className={styles.resourceIcon} />
          <span>Requirements</span>
        </Link>
      </div>
    </PageLayout>
  );
}