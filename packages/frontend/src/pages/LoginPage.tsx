import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuthStore } from '../stores/authStore';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/users/login', { user: { email, password } });
      setUser(data.user);
      navigate('/');
    } catch (err: any) {
      setErrors(err.response?.data?.errors?.body || ['Login failed']);
    }
  };

  return (
    <div className="auth-page">
      <div className="container page"><div className="row">
        <div className="col-md-6 offset-md-3">
          <h1 className="text-center">Sign In</h1>
          {errors.map((e, i) => <p key={i} className="error-messages">{e}</p>)}
          <form onSubmit={handleSubmit}>
            <fieldset>
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="form-control form-control-lg" />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="form-control form-control-lg" />
              <button className="btn btn-lg btn-primary pull-xs-right">Sign In</button>
            </fieldset>
          </form>
        </div>
      </div></div>
    </div>
  );
}
