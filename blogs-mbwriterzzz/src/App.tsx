import { useEffect, useState } from 'react';
import { parseRoute } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticlePage } from './pages/ArticlePage';
import { TaxonomyPage } from './pages/TaxonomyPage';
import { AuthorPage } from './pages/AuthorPage';
import { AppLink } from './components/Link';

export function App() {
  const [locationKey, setLocationKey] = useState(
    () => window.location.pathname + window.location.search
  );

  useEffect(() => {
    const onPop = () => setLocationKey(window.location.pathname + window.location.search);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const route = parseRoute(window.location.pathname, window.location.search);

  let content;
  switch (route.name) {
    case 'home':
      content = <HomePage />;
      break;
    case 'articles':
      content = <ArticlesPage mode={{ kind: 'all', page: route.page }} />;
      break;
    case 'article':
      content = <ArticlePage slug={route.slug} />;
      break;
    case 'categories':
      content = <TaxonomyPage kind="categories" />;
      break;
    case 'category':
      content = <ArticlesPage mode={{ kind: 'category', slug: route.slug, page: route.page }} />;
      break;
    case 'tags':
      content = <TaxonomyPage kind="tags" />;
      break;
    case 'tag':
      content = <ArticlesPage mode={{ kind: 'tag', slug: route.slug, page: route.page }} />;
      break;
    case 'search':
      content = <ArticlesPage mode={{ kind: 'search', query: route.query }} />;
      break;
    case 'author':
      content = <AuthorPage />;
      break;
    default:
      content = (
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="font-serif text-4xl font-bold text-ink">Page not found</h1>
          <p className="text-sm text-ink-secondary">
            The route <code className="font-mono text-accent">{locationKey}</code> does not exist.
          </p>
          <AppLink
            to="/"
            className="inline-flex items-center min-h-[42px] px-5 rounded-md bg-accent-strong hover:bg-accent-strong-hover text-on-accent text-xs font-semibold transition-colors"
          >
            Return Home
          </AppLink>
        </div>
      );
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header currentPath={window.location.pathname} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {content}
      </main>
      <Footer />
    </div>
  );
}

export default App;
