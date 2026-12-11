import Link from 'next/link';
import { marked } from 'marked';
import { getRecentNews } from '@/lib/news';
import { formatReleaseDate } from '@/lib/data';
import { newsHeadline } from '@/lib/newsHeadline';
import styles from './RecentNews.module.scss';
import blocks from './ContentBlocks.module.scss';

// Entries longer than this are cut after a few lines and get a "Read more"
// link, so one long release note cannot stretch the whole row.
const CLAMP_THRESHOLD = 320;

export default function RecentNews() {
  const newsItems = getRecentNews(3);

  return (
    <section id="news" className={styles.section}>
      <div className="container">
        <h2 className={blocks.heading}>Latest News</h2>
        <div className={styles.grid}>
          {newsItems.map((item) => {
            const clamped = item.content.length > CLAMP_THRESHOLD;
            const { title, body } = newsHeadline(item.content);
            const archiveUrl = `/news/${item.date.slice(0, 4)}/#${item.date}`;
            return (
              <article key={item.date} className={styles.card}>
                <time className={styles.date} dateTime={item.date}>
                  {formatReleaseDate(item.date)}
                </time>
                <h3 className={styles.title}>{title}</h3>
                {body && (
                  <div
                    className={`${styles.content} ${clamped ? styles.clamped : ''}`}
                    dangerouslySetInnerHTML={{ __html: marked.parse(body, { async: false }) }}
                  />
                )}
                {clamped && (
                  <Link href={archiveUrl} className={styles.more}>
                    Read more &rarr;
                  </Link>
                )}
              </article>
            );
          })}
        </div>
        <p className={styles.footer}>
          <Link href="/news/">View full news archive &rarr;</Link>
        </p>
      </div>
    </section>
  );
}