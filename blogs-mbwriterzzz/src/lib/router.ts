export type RouteMatch =
  | { name: 'home' }
  | { name: 'articles'; page: number }
  | { name: 'article'; slug: string }
  | { name: 'categories' }
  | { name: 'category'; slug: string; page: number }
  | { name: 'tags' }
  | { name: 'tag'; slug: string; page: number }
  | { name: 'search'; query: string }
  | { name: 'author' }
  | { name: 'not-found' };

export function parseRoute(pathname: string, search: string): RouteMatch {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);
  const pageParam = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);

  if (cleanPath === '/') return { name: 'home' };
  if (cleanPath === '/articles') return { name: 'articles', page: pageParam };
  if (cleanPath === '/categories') return { name: 'categories' };
  if (cleanPath === '/tags') return { name: 'tags' };
  if (cleanPath === '/author') return { name: 'author' };
  if (cleanPath === '/search') return { name: 'search', query: params.get('q') || '' };

  const articleMatch = cleanPath.match(/^\/article\/([^/]+)$/);
  if (articleMatch) {
    return { name: 'article', slug: decodeURIComponent(articleMatch[1]) };
  }

  const categoryMatch = cleanPath.match(/^\/category\/([^/]+)$/);
  if (categoryMatch) {
    return { name: 'category', slug: decodeURIComponent(categoryMatch[1]), page: pageParam };
  }

  const tagMatch = cleanPath.match(/^\/tag\/([^/]+)$/);
  if (tagMatch) {
    return { name: 'tag', slug: decodeURIComponent(tagMatch[1]), page: pageParam };
  }

  return { name: 'not-found' };
}

export function navigateTo(to: string) {
  if (window.location.pathname + window.location.search === to) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
