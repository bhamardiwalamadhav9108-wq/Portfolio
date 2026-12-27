import { useEffect, useState } from 'react';

const failedImagesStore = new Set<string>();
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const fn of listeners) fn();
}

export function markImageFailed(src: string | null | undefined) {
  const key = typeof src === 'string' ? src.trim() : '';
  if (!key || failedImagesStore.has(key)) return;
  failedImagesStore.add(key);
  notifyListeners();
}

export function hasUsableImage(
  src: string | null | undefined,
  failedSrcs: ReadonlySet<string>
): boolean {
  const key = typeof src === 'string' ? src.trim() : '';
  return key.length > 0 && !failedSrcs.has(key);
}

/**
 * Stable partition preserving original relative ordering within each group:
 * items with valid usable images first, items without images afterwards.
 */
export function partitionByImage<T>(
  items: readonly T[],
  getSrc: (item: T) => string | null | undefined,
  failedSrcs: ReadonlySet<string>
): { withImages: T[]; withoutImages: T[]; combined: T[] } {
  const withImages: T[] = [];
  const withoutImages: T[] = [];
  for (const item of items) {
    if (hasUsableImage(getSrc(item), failedSrcs)) {
      withImages.push(item);
    } else {
      withoutImages.push(item);
    }
  }
  return { withImages, withoutImages, combined: [...withImages, ...withoutImages] };
}

export function useFailedImages() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onChange = () => setTick((t) => t + 1);
    listeners.add(onChange);
    return () => {
      listeners.delete(onChange);
    };
  }, []);

  return {
    failedSrcs: failedImagesStore as ReadonlySet<string>,
    markFailed: markImageFailed,
  };
}
