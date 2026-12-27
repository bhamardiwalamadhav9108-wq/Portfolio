import React from 'react';
import type { ArticleIndexItem } from '../types/blog';
import { partitionByImage, useFailedImages } from '../lib/imageSorting';
import { ArticleCard } from './ArticleCard';

interface ArticleCollectionProps {
  articles: ArticleIndexItem[];
  alreadySorted?: boolean;
}

/**
 * Renders articles grouped stably:
 * 1) Type A — articles with valid usable images (editorial image card grid)
 * 2) Type B — articles without images or whose image failed (compact text-only card grid)
 */
export const ArticleCollection: React.FC<ArticleCollectionProps> = ({
  articles,
  alreadySorted = false,
}) => {
  const { failedSrcs } = useFailedImages();
  const { withImages, withoutImages } = partitionByImage(
    articles,
    (a) => a.featuredImage?.src,
    failedSrcs
  );

  // Preserve input order inside each group regardless of alreadySorted
  void alreadySorted;

  if (articles.length === 0) return null;

  return (
    <div className="space-y-8">
      {withImages.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {withImages.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {withoutImages.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {withoutImages.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};
