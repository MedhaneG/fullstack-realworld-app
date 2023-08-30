import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { articlesApi } from '../api/articles';
import { CommentSection } from '../components/CommentSection';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading } = useQuery({ queryKey: ['article', slug], queryFn: () => articlesApi.get(slug!) });

  if (isLoading) return <p>Loading...</p>;
  const article = data?.article;
  if (!article) return <p>Article not found</p>;

  return (
    <div className="article-page">
      <div className="banner"><div className="container"><h1>{article.title}</h1></div></div>
      <div className="container page">
        <div className="article-content"><p>{article.body}</p></div>
        <ul className="tag-list">{article.tagList.map((t: string) => <li key={t} className="tag-pill tag-default">{t}</li>)}</ul>
        <hr />
        <CommentSection slug={slug!} />
      </div>
    </div>
  );
}
