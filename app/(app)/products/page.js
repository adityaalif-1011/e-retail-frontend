'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, Barcode, Printer } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Table from '@/components/Table/Table';
import Button from '@/components/Button/Button';
import SearchBar from '@/components/SearchBar/SearchBar';
import Modal from '@/components/Modal/Modal';
import Input from '@/components/Input/Input';
import ConfirmDialog from '@/components/ConfirmDialog/ConfirmDialog';
import Badge from '@/components/Badge/Badge';
import { products as initialProducts, formatCurrency, categories } from '@/data';
import styles from './page.module.css';

const lowStock = (stock) => stock <= 20;

export default function ProductsPage() {
  const [data, setData] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ name: '', sku: '', barcode: '', price: '', stock: '', category: '' });

  const filtered = data.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', sku: '', barcode: '', price: '', stock: '', category: categories[0].name });
    setModalOpen(true);
  };

  const openEdit = (prod) => {
    setEditing(prod);
    setForm({
      name: prod.name, sku: prod.sku, barcode: prod.barcode,
      price: prod.price.toString(), stock: prod.stock.toString(), category: prod.category,
    });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    setData(data.filter((p) => p.id !== deleteId));
    setConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSave = () => {
    const payload = {
      ...form,
      price: parseInt(form.price),
      stock: parseInt(form.stock),
    };
    if (editing) {
      setData(data.map((p) => p.id === editing.id ? { ...p, ...payload } : p));
    } else {
      setData([...data, {
        id: Math.max(...data.map((p) => p.id)) + 1,
        ...payload,
        image: null,
        createdAt: new Date().toISOString().split('T')[0],
      }]);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'id', label: 'ID', width: '60px' },
    { key: 'name', label: 'Product Name' },
    { key: 'sku', label: 'SKU' },
    { key: 'barcode', label: 'Barcode' },
    { key: 'price', label: 'Price', render: (v) => formatCurrency(v) },
    {
      key: 'stock', label: 'Stock',
      render: (v) => (
        <span className={lowStock(v) ? styles.lowStock : styles.inStock}>
          {v}
        </span>
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'actions', label: 'Actions', width: '120px',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: 4 }}>
          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); openEdit(row); }}>
            <Pencil size={14} />
          </Button>
          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}>
            <Trash2 size={14} color="var(--danger)" />
          </Button>
          <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
            <Printer size={14} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle={`${data.length} products in inventory`}
        action={
          <Button icon={<Plus size={16} />} onClick={openAdd}>
            Add Product
          </Button>
        }
      />

      <Card>
        <div style={{ marginBottom: 16 }}>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by name or SKU..."
          />
        </div>
        <Table columns={columns} data={filtered} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add Product'}
      >
        <div className={styles.formGrid}>
          <Input label="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Product name" />
          <Input label="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="SKU" />
          <Input label="Barcode" value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} placeholder="Barcode" icon={<Barcode size={16} />} />
          <Input label="Price (IDR)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="0" />
          <Input label="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="0" />
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Category</label>
            <select
              className={styles.select}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
