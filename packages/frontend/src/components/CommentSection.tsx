import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { useAuthStore } from '../stores/authStore';

export function CommentSection({ slug }: { slug: string }) {
  const [body, setBody] = useState('');
  const { isLoggedIn } = useAuthStore();
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ['comments', slug], queryFn: () => api.get(`/articles/${slug}/comments`).then(r => r.data) });
  const addComment = useMutation({
    mutationFn: () => api.post(`/articles/${slug}/comments`, { comment: { body } }),
    onSuccess: () => { setBody(''); qc.invalidateQueries({ queryKey: ['comments', slug] }); },
  });

  return (
    <div>
      {isLoggedIn && (
        <form onSubmit={(e) => { e.preventDefault(); addComment.mutate(); }}>
          <textarea placeholder="Write a comment..." value={body} onChange={e => setBody(e.target.value)} className="form-control" rows={3} />
          <button className="btn btn-sm btn-primary">Post Comment</button>
        </form>
      )}
      {data?.comments.map((c: any) => (
        <div key={c.id} className="card">
          <div className="card-block"><p>{c.body}</p></div>
          <div className="card-footer"><span>{c.author.username} - {new Date(c.createdAt).toLocaleDateString()}</span></div>
        </div>
      ))}
    </div>
  );
}
