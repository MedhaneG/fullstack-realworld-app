import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { ArticlePreview } from '../components/ArticlePreview';

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { data: profile } = useQuery({ queryKey: ['profile', username], queryFn: () => api.get(`/profiles/${username}`).then(r => r.data.profile) });
  const { data: articles } = useQuery({ queryKey: ['articles', { author: username }], queryFn: () => api.get('/articles', { params: { author: username } }).then(r => r.data) });

  return (
    <div className="profile-page">
      <div className="user-info"><div className="container">
        <img src={profile?.image || ''} className="user-img" alt="" />
        <h4>{profile?.username}</h4>
        <p>{profile?.bio}</p>
      </div></div>
      <div className="container">
        <div className="articles-toggle"><ul className="nav"><li className="nav-item"><a className="nav-link active">My Articles</a></li></ul></div>
        {articles?.articles.map((a: any) => <ArticlePreview key={a.slug} article={a} />)}
      </div>
    </div>
  );
}

