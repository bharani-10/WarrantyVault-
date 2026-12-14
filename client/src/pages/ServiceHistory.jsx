import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import ConfirmationModal from '../components/ConfirmationModal';

const blank = { productId: '', serviceDate: '', serviceCenter: '', serviceDescription: '', serviceCost: '' };

export default function ServiceHistory() {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => { api.get('/products').then(({ data }) => setProducts(data.products)); }, []);

  const loadServices = async (productId) => {
    if (!productId) return setServices([]);
    try { const { data } = await api.get(`/products/${productId}/services`); setServices(data.services); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to load service history'); }
  };

  const selectProduct = (event) => { setForm({ ...blank, productId: event.target.value }); setEditingId(null); loadServices(event.target.value); };
  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    if (!form.productId) return toast.error('Select a product');
    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, form);
        toast.success('Service record updated');
      } else {
        await api.post(`/products/${form.productId}/services`, form);
        toast.success('Service record added');
      }
      setForm({ ...blank, productId: form.productId }); setEditingId(null); loadServices(form.productId);
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to save service record'); }
  };

  const edit = (service) => { setEditingId(service._id); setForm({ productId: form.productId, serviceDate: service.serviceDate.slice(0, 10), serviceCenter: service.serviceCenter, serviceDescription: service.serviceDescription, serviceCost: service.serviceCost }); };
  const remove = async () => { try { await api.delete(`/services/${deleteId}`); toast.success('Service record deleted'); setDeleteId(null); loadServices(form.productId); } catch (error) { toast.error(error.response?.data?.message || 'Unable to delete record'); } };

  return (
    <>
      <PageHeader title="Service history" description="Record repairs and maintenance for your products." />
      <section className="two-column-layout">
        <form className="form-card compact-form" onSubmit={submit}><h2>{editingId ? 'Edit service record' : 'Add service record'}</h2><div className="form-grid single-column"><label>Product<select value={form.productId} onChange={selectProduct} required><option value="">Select a product</option>{products.map((product) => <option value={product._id} key={product._id}>{product.productName}</option>)}</select></label><label>Service date<input type="date" value={form.serviceDate} onChange={set('serviceDate')} required max={new Date().toISOString().slice(0, 10)} /></label><label>Service center<input value={form.serviceCenter} onChange={set('serviceCenter')} required placeholder="Service center name" /></label><label>Description<textarea value={form.serviceDescription} onChange={set('serviceDescription')} required rows="4" /></label><label>Service cost<input type="number" min="0" step="0.01" value={form.serviceCost} onChange={set('serviceCost')} required /></label></div><button className="btn primary">{editingId ? 'Save changes' : 'Add record'}</button></form>
        <article className="panel service-list"><h2>Records</h2>{services.length === 0 ? <p className="muted">Select a product to view records.</p> : services.map((service) => <div className="service-row" key={service._id}><div><strong>{service.serviceCenter}</strong><span>{new Date(service.serviceDate).toLocaleDateString()}</span><p>{service.serviceDescription}</p></div><div className="service-actions"><strong>${Number(service.serviceCost).toFixed(2)}</strong><button onClick={() => edit(service)}>Edit</button><button className="danger-text" onClick={() => setDeleteId(service._id)}>Delete</button></div></div>)}</article>
      </section>
      <ConfirmationModal open={Boolean(deleteId)} title="Delete service record?" text="This action cannot be undone." onCancel={() => setDeleteId(null)} onConfirm={remove} />
    </>
  );
}
