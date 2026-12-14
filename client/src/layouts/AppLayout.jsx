import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, Boxes, LayoutDashboard, LogOut, Menu, Plus, Settings, ShieldCheck, Wrench, X } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  const refreshUnread = async () => {
    try {
      const { data } = await api.get('/notifications');
      setUnread(data.notifications.filter((item) => !item.isRead).length);
    } catch {
      setUnread(0);
    }
  };

  useEffect(() => { refreshUnread(); }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const navItems = [
    ['/dashboard', LayoutDashboard, 'Dashboard'], ['/products', Boxes, 'Products'], ['/warranties', ShieldCheck, 'Warranties'], ['/services', Wrench, 'Service History'], ['/notifications', Bell, 'Notifications'], ['/profile', Settings, 'Profile'],
  ];

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand"><span className="brand-mark"><ShieldCheck size={22} /></span><span>WarrantyVault</span><button className="icon-button sidebar-close" onClick={() => setOpen(false)}><X size={18} /></button></div>
        <nav className="side-nav">
          {navItems.map(([to, Icon, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              <Icon size={18} /><span>{label}</span>{to === '/notifications' && unread > 0 && <b className="nav-count">{unread}</b>}
            </NavLink>
          ))}
        </nav>
        <button className="logout-button" onClick={handleLogout}><LogOut size={18} />Logout</button>
      </aside>
      {open && <button className="sidebar-overlay" aria-label="Close navigation" onClick={() => setOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setOpen(true)}><Menu size={20} /></button>
          <div className="topbar-actions">
            <button className="icon-button notification-button" onClick={() => navigate('/notifications')}><Bell size={19} />{unread > 0 && <span>{unread}</span>}</button>
            <button className="avatar-button" onClick={() => navigate('/profile')}>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</button>
          </div>
        </header>
        <div className="page-content"><Outlet context={{ refreshUnread }} /></div>
      </main>
    </div>
  );
}
