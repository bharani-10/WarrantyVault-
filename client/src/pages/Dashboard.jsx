import { useEffect, useState } from 'react';
import { Plus, Package, ShieldCheck, Clock3, TriangleAlert } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';
import PageHeader from '../components/PageHeader';
import WarrantyStatusBadge from '../components/WarrantyStatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';

const COLORS = ['#2563eb', '#14b8a6', '#f59e0b', '#ef4444', '#64748b', '#8b5cf6', '#22c55e'];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recent, setRecent] = useState([]);
  const [expiring, setExpiring] = useState([]);

  useEffect(() => {
    Promise.all([api.get('/dashboard/stats'), api.get('/dashboard/recent-products'), api.get('/dashboard/expiring-products')])
      .then(([statsRes, recentRes, expiringRes]) => {
        setStats(statsRes.data.stats);
        setCategories(Object.entries(statsRes.data.categoryDistribution || {}).map(([name, value]) => ({ name, value })));
        setRecent(recentRes.data.products);
        setExpiring(expiringRes.data.products);
      });
  }, []);

  if (!stats) return <LoadingSpinner />;

  const statusData = [
    { name: 'Active', value: stats.activeWarranties },
    { name: 'Expiring Soon', value: stats.expiringSoon },
    { name: 'Expired', value: stats.expiredWarranties },
  ];

  return (
    <>
      <PageHeader title={`Welcome, ${user?.name || 'there'}`} description="Here is an overview of your purchase and warranty activity." action={<button className="btn primary" onClick={() => navigate('/products/add')}><Plus size={17} />Quick add product</button>} />
      <section className="stats-grid">
        <DashboardCard title="Total Products" value={stats.totalProducts} icon={Package} tone="blue" />
        <DashboardCard title="Active Warranties" value={stats.activeWarranties} icon={ShieldCheck} tone="green" />
        <DashboardCard title="Expiring Soon" value={stats.expiringSoon} icon={Clock3} tone="orange" />
        <DashboardCard title="Expired Warranties" value={stats.expiredWarranties} icon={TriangleAlert} tone="red" />
      </section>
      <section className="dashboard-grid">
        <article className="panel"><div className="panel-header"><h2>Recent products</h2><Link to="/products">View all</Link></div>
          <div className="compact-list">{recent.map((product) => <Link className="compact-row" to={`/products/${product._id}`} key={product._id}><div><strong>{product.productName}</strong><span>{product.brand}</span></div><WarrantyStatusBadge status={product.status} /></Link>)}</div>
        </article>
        <article className="panel"><div className="panel-header"><h2>Warranty status</h2></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3}>{statusData.map((item, index) => <Cell key={item.name} fill={['#16a34a', '#f59e0b', '#dc2626'][index]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
        </article>
      </section>
      <section className="dashboard-grid">
        <article className="panel"><div className="panel-header"><h2>Upcoming expirations</h2><Link to="/warranties/expiring">View all</Link></div>
          <div className="compact-list">{expiring.slice(0, 5).map((product) => <Link className="compact-row" to={`/products/${product._id}`} key={product._id}><div><strong>{product.productName}</strong><span>{new Date(product.warrantyExpiryDate).toLocaleDateString()}</span></div><span className="remaining-days">{product.remainingDays} days</span></Link>)}</div>
        </article>
        <article className="panel"><div className="panel-header"><h2>Category distribution</h2></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height={220}><BarChart data={categories}><XAxis dataKey="name" hide /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" radius={[4, 4, 0, 0]}>{categories.map((item, index) => <Cell key={item.name} fill={COLORS[index % COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer></div>
        </article>
      </section>
    </>
  );
}
