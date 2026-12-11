import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ClosingCta from './ClosingCta';

describe('ClosingCta', () => {
  it('links to the download and to professional support', () => {
    render(<ClosingCta />);
    expect(screen.getByRole('link', { name: 'Download phpMyFAQ' })).toHaveAttribute('href', '/download');
    expect(screen.getByRole('link', { name: 'Professional support' })).toHaveAttribute('href', '/support/cost');
  });
});