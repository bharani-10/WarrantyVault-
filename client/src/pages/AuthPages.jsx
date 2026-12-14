import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [submitting, setSubmitting] = useState(false);
  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventEvent?.();
    event.preventDefault();
    if (isRegister && form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    setSubmitting(true);
    try {
      if (isRegister) await register(form); else await login(form);
      toast.success(isRegister ? 'Account created' : 'Welcome back');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to continue');
    } finally { setSubmitting(false); }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand"><span className="brand-mark"><ShieldCheck size={24} /></span><strong>WarrantyVault</strong><p>Keep every purchase, warranty, invoice, and service record in one place.</p></section>
      <section className="auth-card">
        <h1>{isRegister ? 'Create your account' : 'Welcome back'}</h1>
        <p>{isRegister ? 'Start organizing your warranties.' : 'Sign in to your WarrantyVault.'}</p>
        <form onSubmit={submit}>
          {isRegister && <label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Alex Morgan" /></label>}
          <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required placeholder="alex@example.com" /></label>
          <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} placeholder="At least 8 characters" /></label>
          {isRegister && <label>Confirm password<input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required minLength={8} placeholder="Repeat your password" /></label>}
          <button className="btn primary auth-submit" disabled={submitting}>{submitting ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'}</button>
        </form>
        <div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to WarrantyVault?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create account'}</Link></div>
      </section>
    </main>
  );
}

export function Login() { return <AuthPage mode="login" />; }
export function Register() { return <AuthPage mode="register" />; }
