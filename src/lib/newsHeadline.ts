// News entries have no title of their own. A release announcement is headed by
// the versions it links ("phpMyFAQ 4.1.13 and 4.2.0-RC.3"); any other entry
// by its first sentence, which is then left out of the body.
const RELEASE_LINK = /\[phpMyFAQ (\d[^\]]*)\]\([^)]*\)/g;
const MARKDOWN_LINK = /\[([^\]]+)\]\([^)]*\)/g;

export interface NewsHeadline {
  title: string;
  body: string;
}

export function newsHeadline(content: string): NewsHeadline {
  const versions = [...content.matchAll(RELEASE_LINK)].map((match) => match[1]);
  if (versions.length > 0) {
    const unique = [...new Set(versions)];
    const list = unique.length > 1 ? `${unique.slice(0, -1).join(', ')} and ${unique.at(-1)}` : unique[0];
    return { title: `phpMyFAQ ${list}`, body: content };
  }

  // First sentence: up to the first full stop followed by whitespace, so the
  // dot inside a version number such as "4.2" does not end it.
  const text = content.trim();
  const end = text.search(/[.!?](\s|$)/);
  if (end === -1) return { title: text.replace(MARKDOWN_LINK, '$1'), body: '' };
  return {
    title: text.slice(0, end).replace(MARKDOWN_LINK, '$1').replace(/\s+/g, ' '),
    body: text.slice(end + 1).trim(),
  };
}