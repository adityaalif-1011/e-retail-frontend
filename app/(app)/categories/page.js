'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import PageHeader from '@/components/PageHeader/PageHeader';
import Card from '@/components/Card/Card';
import Table from '@/components/Table/Table';
import Button from '@/components/Button/Button';
import SearchBar from '@/components/SearchBar/SearchBar';
import Modal from '@/components/Modal/Modal';
import Input from '@/components/Input/Input';
import ConfirmDialog from '@/components/ConfirmDialog/ConfirmDialog';
import Badge from '@/components/Badge/Badge';
import { categories as initialCategories, formatDate } from '@/data';

export default function CategoriesPage() {
  const [data, setData] = useState(initialCategories);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  const filtered = data.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', description: '' });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, description: cat.description });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    setData(data.filter((c) => c.id !== deleteId));
    setConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSave = () => {
    if (editing) {
      setData(data.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    } else {
      const newCat = {
        id: Math.max(...data.map((c) => c.id)) + 1,
        ...form,
        slug: form.name.toLowerCase().replace(/\s+/g, '-'),
        productCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setData([...data, newCat]);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'id', label: 'ID', width: '60px' },
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'slug', label: 'Slug' },
    {
      key: 'productCount', label: 'Products',
      render: (v) => <Badge variant="primary">{v} items</Badge>,
    },
    { key: 'createdAt', label: 'Created', render: (v) => formatDate(v) },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '4px' }}>
          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); openEdit(row); }}>
            <Pencil size={14} />
          </Button>
          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }}>
            <Trash2 size={14} color="var(--danger)" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Categories"
        subtitle={`${data.length} product categories`}
        action={
          <Button icon={<Plus size={16} />} onClick={openAdd}>
            Add Category
          </Button>
        }
      />

      <Card>
        <div style={{ marginBottom: 16 }}>
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search categories..."
          />
        </div>
        <Table columns={columns} data={filtered} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add Category'}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Input
            label="Category Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter category name"
          />
          <Input
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Enter description"
          />
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>{editing ? 'Update' : 'Create'}</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Category"
        description="Are you sure you want to delete this category? This action cannot be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
