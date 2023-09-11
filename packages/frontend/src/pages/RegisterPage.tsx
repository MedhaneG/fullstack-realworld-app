import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuthStore } from '../stores/authStore';

export function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/users', { user: { username, email, password } });
      setUser(data.user);
      navigate('/');
    } catch (err: any) {
      setErrors(err.response?.data?.errors?.body || ['Registration failed']);
    }
  };

  return (
    <div className="auth-page">
      <div className="container page"><div className="row"><div className="col-md-6 offset-md-3">
        <h1 className="text-center">Sign Up</h1>
        {errors.map((e, i) => <p key={i} className="error-messages">{e}</p>)}
        <form onSubmit={handleSubmit}>
          <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} className="form-control form-control-lg" />
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="form-control form-control-lg" />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="form-control form-control-lg" />
          <button className="btn btn-lg btn-primary pull-xs-right">Sign Up</button>
        </form>
      </div></div></div>
    </div>
  );
}

