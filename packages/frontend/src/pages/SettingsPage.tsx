import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { api } from '../api/client';

export function SettingsPage() {
  const { user, setUser, logout } = useAuthStore();
  const [image, setImage] = useState(user?.image || '');
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const updates: any = { image, username, bio, email };
    if (password) updates.password = password;
    const { data } = await api.put('/user', { user: updates });
    setUser(data.user);
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="settings-page"><div className="container page"><div className="row"><div className="col-md-6 offset-md-3">
      <h1 className="text-center">Settings</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="URL of profile picture" value={image} onChange={e => setImage(e.target.value)} className="form-control" />
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="form-control form-control-lg" />
        <textarea placeholder="Short bio" value={bio} onChange={e => setBio(e.target.value)} className="form-control form-control-lg" rows={8} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="form-control form-control-lg" />
        <input type="password" placeholder="New Password" value={password} onChange={e => setPassword(e.target.value)} className="form-control form-control-lg" />
        <button className="btn btn-lg btn-primary pull-xs-right">Update Settings</button>
      </form>
      <hr /><button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
    </div></div></div></div>
  );
}
