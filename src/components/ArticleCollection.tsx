import React from 'react';
import type { ArticleIndexItem } from '../types/blog';
import { partitionByImage, useFailedImages } from '../lib/imageSorting';
import { ArticleCard } from './ArticleCard';

interface ArticleCollectionProps {
  articles: ArticleIndexItem[];
  alreadySorted?: boolean;
  columnsClass?: string;
}

/**
 * Renders articles grouped stably:
 * 1) Type A — articles with valid usable images (cinematic image card grid)
 * 2) Type B — articles without images or whose image failed (compact text-only card grid)
 */
export const ArticleCollection: React.FC<ArticleCollectionProps> = ({
  articles,
  alreadySorted = false,
  columnsClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
}) => {
  const { failedSrcs } = useFailedImages();
  const { withImages, withoutImages } = partitionByImage(
    articles,
    (a) => a.featuredImage?.src,
    failedSrcs
  );

  void alreadySorted;

  if (articles.length === 0) return null;

  return (
    <div className="space-y-5">
      {withImages.length > 0 && (
        <div className={`grid ${columnsClass} gap-4 sm:gap-5`}>
          {withImages.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {withoutImages.length > 0 && (
        <div className={`grid ${columnsClass} gap-3.5`}>
          {withoutImages.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
};
