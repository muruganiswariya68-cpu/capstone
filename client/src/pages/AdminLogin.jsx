import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { request } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const { admin, login } = useAuth();
  const navigate = useNavigate();

  if (admin) return <Navigate to="/admin" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email';
    if (!form.password) found.password = 'Password is required';
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      const data = await request('/auth/login', { method: 'POST', body: form });
      login(data);
      navigate('/admin');
    } catch (err) {
      setServerError(err.message);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2>Admin Login</h2>
        {serverError && <div className="alert">{serverError}</div>}
        {['email', 'password'].map((f) => (
          <div className="field" key={f}>
            <label htmlFor={f}>{f[0].toUpperCase() + f.slice(1)}</label>
            <input id={f} name={f} type={f} value={form[f]} onChange={handleChange} />
            {errors[f] && <small className="error">{errors[f]}</small>}
          </div>
        ))}
        <button className="btn">Login</button>
      </form>
    </div>
  );
}
