import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

interface Props { onSelect: (tag?: string) => void; selectedTag?: string; }

export function TagList({ onSelect, selectedTag }: Props) {
  const { data } = useQuery({ queryKey: ['tags'], queryFn: () => api.get('/tags').then(r => r.data) });
  return (
    <div className="sidebar">
      <p>Popular Tags</p>
      <div className="tag-list">
        {data?.tags.map((tag: string) => (
          <a key={tag} onClick={() => onSelect(tag)} className={`tag-pill tag-default ${selectedTag === tag ? 'active' : ''}`}>
            {tag}
          </a>
        ))}
      </div>
    </div>
  );
}
