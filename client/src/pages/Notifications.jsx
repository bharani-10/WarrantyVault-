import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import EmptyState from '../components/EmptyState';

export default function Notifications() {
  const { refreshUnread } = useOutletContext();
  const [notifications, setNotifications] = useState([]);
  const load = () => api.get('/notifications').then(({ data }) => setNotifications(data.notifications)).catch((error) => toast.error(error.response?.data?.message || 'Unable to load notifications'));
  useEffect(() => { load(); }, []);
  const markRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((current) => current.map((item) => item._id === id ? { ...item, isRead: true } : item));
      await refreshUnread();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to mark notification as read');
    }
  };
  const markAll = async () => {
    try {
      await api.patch('/notifications/read-all');
      setNotifications((current) => current.map((item) => ({ ...item, isRead: true })));
      await refreshUnread();
      toast.success('Notifications marked as read');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to mark notifications as read');
    }
  };

  return (
    <>
      <PageHeader title="Notifications" description="Warranty alerts for your products." action={<button className="btn secondary" onClick={markAll}>Mark all as read</button>} />
      {notifications.length === 0 ? <EmptyState title="No notifications" text="Warranty alerts will appear here." /> : <div className="notification-list">{notifications.map((notification) => <article className={`notification-row ${notification.isRead ? '' : 'unread'}`} key={notification._id}><div><strong>{notification.title}</strong><p>{notification.message}</p><span>{new Date(notification.createdAt).toLocaleString()}</span></div><div className="notification-actions">{notification.productId && <Link to={`/products/${notification.productId._id || notification.productId}`}>View product</Link>}{!notification.isRead && <button onClick={() => markRead(notification._id)}>Mark read</button>}</div></article>)}</div>}
    </>
  );
}
