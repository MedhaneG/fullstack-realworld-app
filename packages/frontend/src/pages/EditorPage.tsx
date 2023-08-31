import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { articlesApi } from '../api/articles';

export function EditorPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [body, setBody] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tagList, setTagList] = useState<string[]>([]);
  const navigate = useNavigate();

  const addTag = () => { if (tagInput.trim() && !tagList.includes(tagInput.trim())) { setTagList([...tagList, tagInput.trim()]); setTagInput(''); } };
  const removeTag = (tag: string) => setTagList(tagList.filter(t => t !== tag));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { article } = await articlesApi.create({ title, description, body, tagList });
    navigate(`/article/${article.slug}`);
  };

  return (
    <div className="editor-page"><div className="container page"><div className="row"><div className="col-md-10 offset-md-1">
      <form onSubmit={handleSubmit}>
        <input placeholder="Article Title" value={title} onChange={e => setTitle(e.target.value)} className="form-control form-control-lg" />
        <input placeholder="What's this article about?" value={description} onChange={e => setDescription(e.target.value)} className="form-control" />
        <textarea placeholder="Write your article (in markdown)" value={body} onChange={e => setBody(e.target.value)} className="form-control" rows={8} />
        <div>
          <input placeholder="Enter tags" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())} className="form-control" />
          <div className="tag-list">{tagList.map(t => <span key={t} className="tag-pill tag-default" onClick={() => removeTag(t)}>&times; {t}</span>)}</div>
        </div>
        <button className="btn btn-lg btn-primary pull-xs-right">Publish Article</button>
      </form>
    </div></div></div></div>
  );
}
