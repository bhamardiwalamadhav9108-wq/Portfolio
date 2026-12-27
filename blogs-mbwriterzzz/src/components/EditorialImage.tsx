/**
 * Removes missing or failed inline <img> elements inside recovered WordPress
 * article HTML cleanly without rendering broken-image icons or placeholder boxes.
 * Preserves any genuine <figcaption> text when present and prevents retry loops.
 */
export function attachInlineImageFallbacks(container: HTMLElement | null): () => void {
  if (!container) return () => {};

  const removeBrokenImg = (img: HTMLImageElement) => {
    if (img.dataset.mbFallbackHandled === '1') return;
    img.dataset.mbFallbackHandled = '1';

    const parentFigure = img.closest('figure');
    img.remove();

    // Remove empty <figure> wrapper if it contains no other media or caption text
    if (
      parentFigure &&
      !parentFigure.querySelector('img, picture, video, svg') &&
      !(parentFigure.textContent || '').trim()
    ) {
      parentFigure.remove();
    }
  };

  const imgs = Array.from(container.querySelectorAll('img'));
  const cleanups: Array<() => void> = [];

  for (const img of imgs) {
    if (img.dataset.mbFallbackHandled === '1') continue;

    const rawSrc = (img.getAttribute('src') || '').trim();
    if (!rawSrc) {
      removeBrokenImg(img);
      continue;
    }

    if (img.complete && img.naturalWidth === 0) {
      removeBrokenImg(img);
      continue;
    }

    const onError = () => removeBrokenImg(img);
    img.addEventListener('error', onError, { once: true });
    cleanups.push(() => img.removeEventListener('error', onError));
  }

  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}
