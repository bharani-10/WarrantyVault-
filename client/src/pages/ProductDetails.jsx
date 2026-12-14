import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Edit3, Trash2, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import WarrantyStatusBadge from '../components/WarrantyStatusBadge';
import ConfirmationModal from '../components/ConfirmationModal';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [services, setServices] = useState([]);
  const [confirm, setConfirm] = useState(false);

  const load = () => api.get(`/products/${id}`).then(({ data }) => { setProduct(data.product); setServices(data.services); }).catch((error) => toast.error(error.response?.data?.message || 'Unable to load product'));
  useEffect(() => { load(); }, [id]);

  const remove = async () => {
    try { await api.delete(`/products/${id}`); toast.success('Product deleted'); navigate('/products'); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to delete product'); }
  };

  const upload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const form = new FormData(); form.append('invoice', file);
    try { await api.post(`/products/${id}/invoice`, form, { headers: { 'Content-Type': 'multipart/form-data' } }); toast.success('Invoice uploaded'); load(); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to upload invoice'); }
  };

  const downloadInvoice = async () => {
    try {
      const response = await api.get(`/products/${id}/invoice`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${product.productName}-invoice`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to download invoice'); }
  };

  if (!product) return <LoadingSpinner />;

  return (
    <>
      <PageHeader title={product.productName} description={`${product.brand} · ${product.category}`} action={<div className="header-actions"><Link className="btn secondary" to={`/products/${id}/edit`}><Edit3 size={16} />Edit</Link><button className="btn danger-outline" onClick={() => setConfirm(true)}><Trash2 size={16} />Delete</button></div>} />
      <section className="detail-grid">
        <article className="panel detail-panel"><h2>Purchase details</h2><dl><div><dt>Purchase date</dt><dd>{new Date(product.purchaseDate).toLocaleDateString()}</dd></div><div><dt>Purchase price</dt><dd>${Number(product.purchasePrice).toFixed(2)}</dd></div><div><dt>Warranty duration</dt><dd>{product.warrantyDuration} months</dd></div><div><dt>Warranty expiry</dt><dd>{new Date(product.warrantyExpiryDate).toLocaleDateString()}</dd></div><div><dt>Serial number</dt><dd>{product.serialNumber || 'Not provided'}</dd></div><div><dt>Status</dt><dd><WarrantyStatusBadge status={product.status} /></dd></div></dl>{product.description && <div className="description-block"><h3>Description</h3><p>{product.description}</p></div>}</article>
        <article className="panel"><h2>Documents</h2><label className="upload-box"><Upload size={20} /><strong>{product.invoicePath ? 'Replace invoice document' : 'Upload invoice document'}</strong><span>PDF, JPG, JPEG or PNG · 5 MB max</span><input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={upload} /></label>{product.invoicePath && <button className="download-link" onClick={downloadInvoice}>View or download invoice</button>}</article>
      </section>
      <article className="panel service-panel"><div className="panel-header"><h2>Service history</h2><Link className="btn secondary small" to="/services">Manage records</Link></div>{services.length === 0 ? <p className="muted">No service records for this product.</p> : <div className="table-card"><table><thead><tr><th>Date</th><th>Center</th><th>Description</th><th>Cost</th></tr></thead><tbody>{services.map((service) => <tr key={service._id}><td>{new Date(service.serviceDate).toLocaleDateString()}</td><td>{service.serviceCenter}</td><td>{service.serviceDescription}</td><td>${Number(service.serviceCost).toFixed(2)}</td></tr>)}</tbody></table></div>}</article>
      <ConfirmationModal open={confirm} title="Delete this product?" text="This removes the product, invoice metadata, and service records." onCancel={() => setConfirm(false)} onConfirm={remove} />
    </>
  );
}
