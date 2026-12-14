import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({ name: '', email: '' });
  const [password, setPassword] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => { if (user) setProfile({ name: user.name, email: user.email }); }, [user]);

  const saveProfile = async (event) => {
    event.preventDefault();
    try { const { data } = await api.put('/users/profile', profile); localStorage.setItem('warrantyvault_token', data.token); localStorage.setItem('warrantyvault_user', JSON.stringify(data.user)); setUser(data.user); toast.success('Profile updated'); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to update profile'); }
  };

  const changePassword = async (event) => {
    event.preventDefault();
    try { await api.put('/users/change-password', password); setPassword({ currentPassword: '', newPassword: '' }); toast.success('Password changed'); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to change password'); }
  };

  return (
    <>
      <PageHeader title="Profile" description="Manage account details and security." />
      <section className="profile-grid"><form className="form-card" onSubmit={saveProfile}><h2>Personal information</h2><div className="form-grid single-column"><label>Full name<input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required /></label><label>Email address<input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} required /></label></div><button className="btn primary">Save profile</button></form><form className="form-card" onSubmit={changePassword}><h2>Change password</h2><div className="form-grid single-column"><label>Current password<input type="password" value={password.currentPassword} onChange={(e) => setPassword({ ...password, currentPassword: e.target.value })} required /></label><label>New password<input type="password" minLength="8" value={password.newPassword} onChange={(e) => setPassword({ ...password, newPassword: e.target.value })} required /></label></div><button className="btn primary">Update password</button></form></section>
      <article className="panel account-panel"><h2>Account information</h2><dl><div><dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Available after account sync'}</dd></div><div><dt>Account email</dt><dd>{user?.email}</dd></div></dl></article>
    </>
  );
}
