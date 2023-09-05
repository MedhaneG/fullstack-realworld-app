import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { articlesApi } from '../api/articles';
import { ArticlePreview } from '../components/ArticlePreview';
import { TagList } from '../components/TagList';

export function HomePage() {
  const [tag, setTag] = useState<string | undefined>();
  const { data, isLoading } = useQuery({
    queryKey: ['articles', { tag }],
    queryFn: () => articlesApi.list({ tag, limit: 10 }),
  });

  return (
    <div className="home-page">
      <div className="banner"><h1>conduit</h1><p>A place to share your knowledge.</p></div>
      <div className="container page">
        <div className="row">
          <div className="col-md-9">
            {isLoading ? <p>Loading...</p> : data?.articles.map((a: any) => <ArticlePreview key={a.slug} article={a} />)}
          </div>
          <div className="col-md-3">
            <TagList onSelect={setTag} selectedTag={tag} />
          </div>
        </div>
      </div>
    </div>
  );
}


// Pagination
