import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import WarrantyStatusBadge from '../components/WarrantyStatusBadge';
import EmptyState from '../components/EmptyState';

export default function WarrantyTracker() {
  const location = useLocation();
  const [warranties, setWarranties] = useState([]);
  const endpoint = location.pathname.includes('expired') ? '/warranties/expired' : location.pathname.includes('expiring') ? '/warranties/expiring' : location.pathname.includes('active') ? '/warranties/active' : '/warranties';

  useEffect(() => { api.get(endpoint).then(({ data }) => setWarranties(data.warranties)); }, [endpoint]);
  const title = endpoint.includes('expired') ? 'Expired warranties' : endpoint.includes('expiring') ? 'Expiring soon' : endpoint.includes('active') ? 'Active warranties' : 'Warranty tracker';

  return (
    <>
      <PageHeader title={title} description="Track expiry dates and remaining coverage." />
      <div className="tab-row"><Link className={!endpoint.includes('/') || endpoint === '/warranties' ? 'active' : ''} to="/warranties">All</Link><Link className={endpoint.includes('active') ? 'active' : ''} to="/warranties/active">Active</Link><Link className={endpoint.includes('expiring') ? 'active' : ''} to="/warranties/expiring">Expiring soon</Link><Link className={endpoint.includes('expired') ? 'active' : ''} to="/warranties/expired">Expired</Link></div>
      {warranties.length === 0 ? <EmptyState title="No warranties found" text="Products matching this status will appear here." /> : <div className="table-card"><table><thead><tr><th>Product</th><th>Purchase date</th><th>Expiry date</th><th>Remaining</th><th>Status</th></tr></thead><tbody>{warranties.map((product) => <tr key={product._id}><td><Link className="table-product" to={`/products/${product._id}`}><strong>{product.productName}</strong><span>{product.brand}</span></Link></td><td>{new Date(product.purchaseDate).toLocaleDateString()}</td><td>{new Date(product.warrantyExpiryDate).toLocaleDateString()}</td><td>{product.remainingDays >= 0 ? `${product.remainingDays} days` : 'Expired'}</td><td><WarrantyStatusBadge status={product.status} /></td></tr>)}</tbody></table></div>}
    </>
  );
}
