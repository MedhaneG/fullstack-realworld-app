import { Link } from 'react-router-dom';

interface Props { article: any; }

export function ArticlePreview({ article }: Props) {
  return (
    <div className="article-preview">
      <div className="article-meta">
        <Link to={`/profile/${article.author.username}`}>
          <img src={article.author.image || 'https://api.realworld.io/images/smiley-cyrus.jpeg'} alt="" />
        </Link>
        <div className="info">
          <Link to={`/profile/${article.author.username}`} className="author">{article.author.username}</Link>
          <span className="date">{new Date(article.createdAt).toLocaleDateString()}</span>
        </div>
        <button className="btn btn-outline-primary btn-sm pull-xs-right">
          &hearts; {article.favoritesCount}
        </button>
      </div>
      <Link to={`/article/${article.slug}`} className="preview-link">
        <h1>{article.title}</h1>
        <p>{article.description}</p>
        <span>Read more...</span>
        <ul className="tag-list">
          {article.tagList.map((t: string) => <li key={t} className="tag-pill tag-default">{t}</li>)}
        </ul>
      </Link>
    </div>
  );
}
