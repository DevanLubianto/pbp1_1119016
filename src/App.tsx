import React, { useState, useEffect } from 'react';
import type{ Menu } from './types/Menu.ts';
import { menuService } from './api/MenuService.ts';
import MenuForm from './components/MenuForm';

const App = () => {
  const [view, setView] = useState<'tambah' | 'list' | 'update'>('list');
  const [menus, setMenus] = useState<Menu[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Menu>({
    nama: '', deskripsi: '', harga: 0, size: 'small', label: 'halal', kategori: 'makanan'
  });

  useEffect(() => { 
    getData(); 
  }, []);

  const getData = async () => {
    const resp = await menuService.getAll();
    setMenus(resp);
  };

  const handleSimpan = async () => {
    await menuService.create(formData);
    clearState();
  };

  const handleEdit = async () => {
    if (selectedId) {
      await menuService.update(selectedId, formData);
      clearState();
    }
  };

  const handleHapus = async (id: string) => {
    if (confirm('Yakin ingin menghapus menu ini?')) {
      await menuService.delete(id);
      getData();
    }
  };

  const clearState = () => {
    setFormData({ nama: '', deskripsi: '', harga: 0, size: 'small', label: 'halal', kategori: 'makanan' });
    setView('list');
    getData();
  };

  return (
    <div style={{ backgroundColor: '#D00000', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '40px', padding: '20px', color: 'white', fontWeight: 'bold', borderBottom: '2px solid rgba(255,255,255,0.2)' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => setView('tambah')}>Tambah Menu</span>
        <span style={{ cursor: 'pointer' }} onClick={() => setView('list')}>List Menu</span>
      </nav>

      <div style={{ padding: '30px' }}>
        {view === 'tambah' && (
          <MenuForm title="Tambah Menu Baru" buttonLabel="SIMPAN MENU" formData={formData} setFormData={setFormData} onSubmit={handleSimpan} />
        )}

        {view === 'update' && (
          <MenuForm title="Update Menu" buttonLabel="UPDATE MENU" formData={formData} setFormData={setFormData} onSubmit={handleEdit} />
        )}

        {view === 'list' && (
          <div style={{ maxWidth: '900px', margin: 'auto' }}>
            <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '20px' }}>List Menu</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {menus.map((item) => (
                <div key={item.id} style={{ backgroundColor: 'white', borderRadius: '15px', padding: '15px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#f0f0f0', marginRight: '15px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#333' }}>{item.nama}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{item.deskripsi}</div>
                    <div style={{ fontSize: '10px', color: '#D00000', fontWeight: 'bold', marginTop: '4px' }}>
                      {item.size.toUpperCase()} | {item.label.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => { setSelectedId(item.id!); setFormData(item); setView('update'); }} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>✏️</button>
                    <button onClick={() => handleHapus(item.id!)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;