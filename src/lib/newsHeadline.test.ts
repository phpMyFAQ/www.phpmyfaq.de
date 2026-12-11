import { describe, expect, it } from 'vitest';
import { newsHeadline } from './newsHeadline';

describe('newsHeadline', () => {
  it('heads a release announcement with its versions and keeps the body', () => {
    const content =
      'The phpMyFAQ Team is pleased to announce [phpMyFAQ 4.1.13](/download) and [phpMyFAQ 4.2.0-RC.3](/download).';
    expect(newsHeadline(content)).toEqual({ title: 'phpMyFAQ 4.1.13 and 4.2.0-RC.3', body: content });
  });

  it('handles a single release', () => {
    expect(newsHeadline('We announce [phpMyFAQ 4.0.13](/download).').title).toBe('phpMyFAQ 4.0.13');
  });

  it('uses the first sentence of other entries and drops it from the body', () => {
    const content =
      'New on this site: the [Theme Builder](/theme-builder/) for phpMyFAQ 4.1 and 4.2. Pick the\ncolors.';
    expect(newsHeadline(content)).toEqual({
      title: 'New on this site: the Theme Builder for phpMyFAQ 4.1 and 4.2',
      body: 'Pick the\ncolors.',
    });
  });

  it('keeps a one-sentence entry as the title only', () => {
    expect(newsHeadline('Short note.')).toEqual({ title: 'Short note', body: '' });
  });
});