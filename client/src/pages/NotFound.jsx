import { Link } from 'react-router-dom';
export default function NotFound() { return <main className="auth-page"><section className="auth-card"><h1>404</h1><p>The page you requested could not be found.</p><Link className="btn primary" to="/dashboard">Go to dashboard</Link></section></main>; }
