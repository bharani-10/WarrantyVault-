import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import WarrantyStatusBadge from '../components/WarrantyStatusBadge';
import EmptyState from '../components/EmptyState';

export default function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('-purchaseDate');

  const load = async () => {
    try {
      const { data } = await api.get('/products', { params: { search, category, status, sort } });
      setProducts(data.products);
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to load products'); }
  };

  useEffect(() => { load(); }, [category, status, sort]);

  return (
    <>
      <PageHeader title="Products" description="Manage purchases and warranty records." action={<button className="btn primary" onClick={() => navigate('/products/add')}><Plus size={17} />Add product</button>} />
      <section className="filter-bar">
        <form className="search-box" onSubmit={(e) => { e.preventDefault(); load(); }}><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or brand" /><button type="submit">Search</button></form>
        <select value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All categories</option>{['Electronics','Home Appliances','Mobile Phones','Laptops','Furniture','Accessories','Other'].map((item) => <option key={item}>{item}</option>)}</select>
        <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option>Active</option><option>Expiring Soon</option><option>Expired</option></select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="-purchaseDate">Newest purchase</option><option value="purchaseDate">Oldest purchase</option><option value="warrantyExpiryDate">Expiry ascending</option><option value="-warrantyExpiryDate">Expiry descending</option></select>
      </section>
      {products.length === 0 ? <EmptyState title="No products found" text="Adjust your filters or add a new product." /> : (
        <div className="table-card"><table><thead><tr><th>Product</th><th>Category</th><th>Purchase date</th><th>Warranty expiry</th><th>Status</th><th /></tr></thead><tbody>{products.map((product) => <tr key={product._id}><td><Link className="table-product" to={`/products/${product._id}`}><strong>{product.productName}</strong><span>{product.brand}</span></Link></td><td>{product.category}</td><td>{new Date(product.purchaseDate).toLocaleDateString()}</td><td>{new Date(product.warrantyExpiryDate).toLocaleDateString()}</td><td><WarrantyStatusBadge status={product.status} /></td><td><Link className="row-link" to={`/products/${product._id}`}>View</Link></td></tr>)}</tbody></table></div>
      )}
    </>
  );
}
