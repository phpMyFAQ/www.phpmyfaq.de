import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import Sponsors, { activeSponsors } from './Sponsors';

describe('activeSponsors', () => {
  // Fixture instead of the real sponsor list, so renewing a deal does not break these tests.
  const expiring = { text: 'expiring', href: 'https://example.com/expiring', expires: '2026-12-11' };

  it('keeps entries whose expiry date is today or later', () => {
    expect(activeSponsors('2026-12-10', [expiring])).toEqual([expiring]);
    expect(activeSponsors('2026-12-11', [expiring])).toEqual([expiring]);
  });

  it('drops entries once their expiry date has passed', () => {
    expect(activeSponsors('2026-12-12', [expiring])).toEqual([]);
  });

  it('keeps entries without an expiry date', () => {
    const permanent = { text: 'permanent', href: 'https://example.com/permanent' };
    const expiring = { text: 'expiring', href: 'https://example.com/expiring', expires: '2026-01-01' };
    const active = activeSponsors('2099-01-01', [permanent, expiring]);
    expect(active).toEqual([permanent]);
  });
});

describe('Sponsors', () => {
  it('marks every paid link as sponsored and opens it safely', () => {
    const { container } = render(<Sponsors />);
    const links = Array.from(container.querySelectorAll('a'));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link.getAttribute('rel')).toBe('sponsored nofollow noopener');
      expect(link.getAttribute('target')).toBe('_blank');
    }
  });
});