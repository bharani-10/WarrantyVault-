import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import PageHeader from '../components/PageHeader';

const blank = { productName: '', brand: '', category: 'Electronics', purchaseDate: '', warrantyDuration: 12, purchasePrice: '', serialNumber: '', description: '' };

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(blank);
  const [files, setFiles] = useState({ productImage: null, invoice: null });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/products/${id}`).then(({ data }) => {
      const product = data.product;
      setForm({ ...product, purchaseDate: product.purchaseDate?.slice(0, 10) });
    }).catch((error) => toast.error(error.response?.data?.message || 'Unable to load product'));
  }, [id, isEdit]);

  const submit = async (event) => {
    event.preventDefault();
    if (form.purchasePrice === '' || Number(form.purchasePrice) < 0) return toast.error('Purchase price cannot be negative');
    setSaving(true);
    try {
      const payload = new FormData();
      Object.entries({ ...form, purchasePrice: Number(form.purchasePrice), warrantyDuration: Number(form.warrantyDuration) }).forEach(([key, value]) => payload.append(key, value ?? ''));
      if (files.productImage) payload.append('productImage', files.productImage);
      if (files.invoice) payload.append('invoice', files.invoice);
      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      const { data } = isEdit ? await api.put(`/products/${id}`, payload, config) : await api.post('/products', payload, config);
      toast.success(isEdit ? 'Product updated' : 'Product added');
      navigate(`/products/${data.product._id}`);
    } catch (error) { toast.error(error.response?.data?.message || 'Unable to save product'); }
    finally { setSaving(false); }
  };

  const set = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  return (
    <>
      <PageHeader title={isEdit ? 'Edit product' : 'Add product'} description="Enter purchase and warranty information." />
      <form className="form-card" onSubmit={submit}>
        <div className="form-grid">
          <label>Product name<input value={form.productName} onChange={set('productName')} required placeholder="Samsung Galaxy S24" /></label>
          <label>Brand<input value={form.brand} onChange={set('brand')} required placeholder="Samsung" /></label>
          <label>Category<select value={form.category} onChange={set('category')}>{['Electronics','Home Appliances','Mobile Phones','Laptops','Furniture','Accessories','Other'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Purchase date<input type="date" value={form.purchaseDate} onChange={set('purchaseDate')} required max={new Date().toISOString().slice(0, 10)} /></label>
          <label>Warranty duration (months)<input type="number" min="1" value={form.warrantyDuration} onChange={set('warrantyDuration')} required /></label>
          <label>Purchase price<input type="number" min="0" step="0.01" value={form.purchasePrice} onChange={set('purchasePrice')} required /></label>
          <label>Serial number<input value={form.serialNumber || ''} onChange={set('serialNumber')} placeholder="Optional" /></label>
          <label>Product image<input type="file" accept=".jpg,.jpeg,.png" onChange={(event) => setFiles({ ...files, productImage: event.target.files[0] || null })} /></label>
          <label>Invoice document<input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(event) => setFiles({ ...files, invoice: event.target.files[0] || null })} /></label>
          <label className="full-field">Description<textarea value={form.description || ''} onChange={set('description')} rows="4" placeholder="Optional product notes" /></label>
        </div>
        <div className="form-actions"><button type="button" className="btn secondary" onClick={() => navigate(-1)}>Cancel</button><button className="btn primary" disabled={saving}>{saving ? 'Saving...' : isEdit ? 'Save changes' : 'Add product'}</button></div>
      </form>
    </>
  );
}
