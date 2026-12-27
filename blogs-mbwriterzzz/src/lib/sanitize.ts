const SAFE_TAGS = new Set([
  'P', 'BR', 'HR', 'H2', 'H3', 'H4', 'H5', 'H6',
  'STRONG', 'B', 'EM', 'I', 'U', 'S', 'DEL', 'MARK', 'SMALL', 'SUB', 'SUP',
  'BLOCKQUOTE', 'Q', 'CITE', 'UL', 'OL', 'LI', 'DL', 'DT', 'DD',
  'A', 'IMG', 'FIGURE', 'FIGCAPTION', 'PICTURE', 'SOURCE',
  'PRE', 'CODE', 'KBD', 'SAMP',
  'TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TH', 'TD', 'CAPTION',
  'DIV', 'SPAN', 'SECTION', 'DETAILS', 'SUMMARY',
]);

const SAFE_ATTRS = new Set([
  'href', 'src', 'alt', 'title', 'id', 'class', 'loading', 'decoding',
  'width', 'height', 'colspan', 'rowspan', 'scope', 'target', 'rel', 'start',
]);

function isSafeHrefOrSrc(val: string): boolean {
  const v = val.trim();
  if (!v) return false;
  if (v.startsWith('/') || v.startsWith('#') || v.startsWith('./')) return true;
  try {
    const parsed = new URL(v);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

/**
 * Defense-in-depth client-side DOMParser allowlist sanitizer.
 * Complements build/import-time sanitization in scripts/import-wordpress.mjs.
 */
export function sanitizeArticleHtml(dirtyHtml: string): string {
  if (typeof window === 'undefined' || !dirtyHtml) return '';
  const parser = new DOMParser();
  const doc = parser.parseFromString(dirtyHtml, 'text/html');

  const walk = (node: Node) => {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === Node.COMMENT_NODE) {
        child.remove();
        continue;
      }
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as Element;
        if (!SAFE_TAGS.has(el.tagName)) {
          if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'FORM'].includes(el.tagName)) {
            el.remove();
          } else {
            // Unwrap unsafe layout wrappers while keeping text/children
            while (el.firstChild) el.parentNode?.insertBefore(el.firstChild, el);
            el.remove();
          }
          continue;
        }
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (name.startsWith('on') || name === 'style' || !SAFE_ATTRS.has(name)) {
            el.removeAttribute(attr.name);
            continue;
          }
          if ((name === 'href' || name === 'src') && !isSafeHrefOrSrc(attr.value)) {
            el.removeAttribute(attr.name);
          }
        }
        if (el.tagName === 'IMG') {
          el.setAttribute('loading', 'lazy');
          el.setAttribute('decoding', 'async');
        }
        if (el.tagName === 'A' && el.getAttribute('target') === '_blank') {
          el.setAttribute('rel', 'noopener noreferrer');
        }
        walk(el);
      }
    }
  };

  walk(doc.body);
  return doc.body.innerHTML;
}
