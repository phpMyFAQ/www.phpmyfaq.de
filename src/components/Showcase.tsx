import Link from 'next/link';
import ScreenshotGallery, { Screenshot } from './ScreenshotGallery';
import styles from './Showcase.module.scss';
import blocks from './ContentBlocks.module.scss';

// The hero already shows the public category overview, so the admin leads
// here. The full set lives on the features page.
const screenshots: Screenshot[] = [
  {
    src: '/images/screenshots/admin-dashboard.webp',
    width: 1800,
    height: 1029,
    alt: 'phpMyFAQ admin dashboard',
    caption: 'The admin dashboard with visits, popular FAQs and content health.',
  },
  {
    src: '/images/screenshots/admin-editor.webp',
    width: 1800,
    height: 1029,
    alt: 'phpMyFAQ FAQ editor with WYSIWYG editing',
    caption: 'The FAQ editor with WYSIWYG editing, SEO and permission tabs.',
  },
  {
    src: '/images/screenshots/frontend-glossary.webp',
    width: 1800,
    height: 1029,
    alt: 'phpMyFAQ public glossary',
    caption: 'A built-in glossary explains recurring terms right where readers need them.',
  },
];

export default function Showcase() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={blocks.heading}>Screenshots</h2>
        <ScreenshotGallery screenshots={screenshots} layout="featured" />
        <p className={styles.footer}>
          <Link href="/features">More screenshots</Link>
          <Link href="/demo">Try the live demo</Link>
        </p>
      </div>
    </section>
  );
}