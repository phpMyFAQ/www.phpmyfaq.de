import { Metadata } from 'next';
import Link from 'next/link';
import PageLayout, { generatePageMetadata } from '@/components/PageLayout';
import Breadcrumb from '@/components/Breadcrumb';
import Icon from '@/components/Icon';
import blocks from '@/components/ContentBlocks.module.scss';
import styles from './cost.module.scss';

export const metadata: Metadata = generatePageMetadata(
  'Cost of Professional Support',
  'phpMyFAQ is free and open source. See what professional support from the maintainers costs: annual support plans, fixed-price services and how to request a quote.',
);

const contactEmail = 'thorsten@phpmyfaq.de';

// Commercial terms that are not derived from anything else in the repository.
// Every value here is a commitment to customers; change them only on purpose.
const terms = {
  professionalResponse: '2 business days',
  enterpriseResponse: '8 business hours',
  installationPrice: '€299',
  upgradePrice: '€199',
  hourlyRate: '€99',
  noticePeriod: '4 weeks',
  quoteTurnaround: '7 business days',
};

const trustSignals = [
  'Support from the maintainers',
  'Invoice with VAT ID, payable by bank transfer',
  'Contract in German or English',
];

const services = [
  {
    title: 'Installation and configuration',
    body: 'Setup on your infrastructure, including search backend, LDAP or SSO.',
    price: `from ${terms.installationPrice} fixed`,
  },
  {
    title: 'Upgrade and migration',
    body: 'Move from an end-of-life version to the current release, data included.',
    price: `from ${terms.upgradePrice} fixed`,
  },
  {
    title: 'Custom development',
    body: 'Features, integrations, plugins and themes built for you.',
    price: `${terms.hourlyRate} per hour`,
  },
];

const questions = [
  {
    question: 'Do I have to pay to use phpMyFAQ?',
    answer: 'No. phpMyFAQ is free under MPL 2.0; you only pay for professional support or services.',
  },
  {
    question: 'Which versions are covered?',
    answer:
      'All release branches inside their support period. For end-of-life versions we offer an upgrade at a fixed price.',
  },
  {
    question: 'How are plans billed and cancelled?',
    answer: `Annually in advance, by invoice. The notice period is ${terms.noticePeriod} before renewal.`,
  },
  {
    question: 'Is there free support by phone or email?',
    answer: 'No. Free help is available in the forum, on Discord and in GitHub Discussions.',
  },
];

export default function SupportCostPage() {
  return (
    <PageLayout>
      <Breadcrumb parent={{ href: '/support/', label: 'Support' }} current="Cost of professional support" />

      <header className={styles.hero}>
        <h1>phpMyFAQ is free. Expert help has a clear price.</h1>
        <p className={styles.heroText}>
          The software stays open source under MPL 2.0, with no licence fees. If you need guaranteed answers, a defined
          support period and someone who is accountable, this page shows what that costs.
        </p>
        <div className={blocks.actions}>
          <a href="#plans" className={blocks.cta}>
            Compare plans
          </a>
          <a href="#contact" className={blocks.ctaSecondary}>
            Request a quote
          </a>
        </div>
        <ul className={styles.signals}>
          {trustSignals.map((signal) => (
            <li key={signal}>
              <Icon name="check" />
              <span>{signal}</span>
            </li>
          ))}
        </ul>
      </header>

      <section id="plans" className={styles.section} aria-labelledby="plans-heading">
        <h2 id="plans-heading" className={blocks.heading}>
          Support plans
        </h2>
        <div className={styles.plans}>
          <article className={`${blocks.card} ${styles.plan}`}>
            <h3>Community</h3>
            <p className={styles.price}>
              <strong>€0</strong>
            </p>
            <ul className={blocks.list}>
              <li>Support forum</li>
              <li>Discord community</li>
              <li>GitHub Discussions and issues</li>
              <li>Full documentation</li>
            </ul>
            <p className={styles.planNote}>No guaranteed response or resolution.</p>
            <a
              href="https://forum.phpmyfaq.de"
              target="_blank"
              rel="noopener noreferrer"
              className={`${blocks.ctaSecondary} ${styles.planAction}`}
            >
              Go to the forum
            </a>
          </article>

          <article className={`${blocks.card} ${styles.plan} ${styles.featured}`}>
            <p className={styles.badge}>Most teams</p>
            <h3>Professional</h3>
            <p className={styles.price}>
              <strong>€499</strong> / year
            </p>
            <ul className={blocks.list}>
              <li>Email support from the maintainers</li>
              <li>First response within {terms.professionalResponse}</li>
              <li>Help with installation and updates</li>
              <li>Priority handling of your bug reports</li>
              <li>Covers all supported release branches</li>
            </ul>
            <a href="#contact" className={`${blocks.cta} ${styles.planAction}`}>
              Get Professional
            </a>
          </article>

          <article className={`${blocks.card} ${styles.plan}`}>
            <h3>Enterprise</h3>
            <p className={styles.price}>
              <strong>€3,999</strong> / year
            </p>
            <ul className={blocks.list}>
              <li>Everything in Professional</li>
              <li>Written SLA, response within {terms.enterpriseResponse}</li>
              <li>Early notice of security advisories</li>
              <li>SBOM and defined support period per release</li>
              <li>Assisted major-version upgrades</li>
            </ul>
            <a href="#contact" className={`${blocks.ctaSecondary} ${styles.planAction}`}>
              Talk to us
            </a>
          </article>
        </div>
        <p className={styles.footnote}>Annual plans per installation. Prices are net, excluding VAT.</p>
      </section>

      <section className={styles.section} aria-labelledby="services-heading">
        <h2 id="services-heading" className={blocks.heading}>
          One-off services
        </h2>
        <p className={styles.prose}>
          No plan needed. Fixed prices where the scope is clear, an hourly rate where it is not.
        </p>
        <div className={styles.plans}>
          {services.map((service) => (
            <article key={service.title} className={blocks.card}>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
              <p className={styles.servicePrice}>{service.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="funding-heading">
        <h2 id="funding-heading" className={blocks.heading}>
          Where the money goes
        </h2>
        <p className={styles.prose}>
          Every support contract funds the maintenance of the open source project: security fixes, releases and
          documentation for all users.
        </p>
        <ul className={styles.checkList}>
          <li>
            <Icon name="check" />
            <span>Developed in the open since 2001</span>
          </li>
          <li>
            <Icon name="check" />
            <span>Self-hosted on your own infrastructure, no vendor cloud</span>
          </li>
          <li>
            <Icon name="check" />
            <span>
              Published <Link href="/security/">security policy</Link> and <Link href="/advisories/">advisories</Link>
            </span>
          </li>
          <li>
            <Icon name="check" />
            <span>Update check is opt-in and off by default</span>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="questions-heading">
        <h2 id="questions-heading" className={blocks.heading}>
          Questions about cost
        </h2>
        <div className={styles.questions}>
          {questions.map((item) => (
            <details key={item.question} className={styles.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className={`${styles.section} ${styles.contact}`} aria-labelledby="contact-heading">
        <h2 id="contact-heading">Tell us about your installation</h2>
        <p>
          Send us your version, the number of FAQs and what you need. You get a written quote within{' '}
          {terms.quoteTurnaround}.
        </p>
        <a href={`mailto:${contactEmail}`} className={blocks.cta}>
          <Icon name="envelope" />
          {contactEmail}
        </a>
      </section>
    </PageLayout>
  );
}