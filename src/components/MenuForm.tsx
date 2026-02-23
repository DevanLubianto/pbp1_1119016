import React from 'react';
import type{ Menu } from '../types/Menu';

interface Props {
  title: string;
  buttonLabel: string;
  formData: Menu;
  setFormData: (data: Menu) => void;
  onSubmit: () => void;
}

const MenuForm: React.FC<Props> = ({ title, buttonLabel, formData, setFormData, onSubmit }) => {
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: 'none',
    marginBottom: '10px',
    boxSizing: 'border-box'
  };

  return (
    <div style={{ textAlign: 'center', maxWidth: '600px', margin: 'auto' }}>
      <h2 style={{ color: 'white' }}>{title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <input style={inputStyle} placeholder="Nama Menu" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} />
        
        <select style={inputStyle} value={formData.size} onChange={e => setFormData({...formData, size: e.target.value as any})}>
          <option value="">-- Pilih Size --</option>
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>

        <input style={inputStyle} placeholder="Deskripsi" value={formData.deskripsi} onChange={e => setFormData({...formData, deskripsi: e.target.value})} />
        
        <select style={inputStyle} value={formData.label} onChange={e => setFormData({...formData, label: e.target.value as any})}>
          <option value="">-- Pilih Label --</option>
          <option value="vegan">Vegan</option>
          <option value="gluten_free">Gluten Free</option>
          <option value="halal">Halal</option>
          <option value="low_cal">Low Cal</option>
        </select>

        <input style={inputStyle} type="number" placeholder="Harga" value={formData.harga} onChange={e => setFormData({...formData, harga: Number(e.target.value)})} />
        
        <select style={inputStyle} value={formData.kategori} onChange={e => setFormData({...formData, kategori: e.target.value as any})}>
          <option value="makanan">Makanan</option>
          <option value="minuman">Minuman</option>
        </select>
      </div>
      <button 
        onClick={onSubmit}
        style={{ backgroundColor: '#FFC107', padding: '12px 60px', borderRadius: '25px', border: 'none', fontWeight: 'bold', marginTop: '20px', cursor: 'pointer' }}
      >
        {buttonLabel}
      </button>
    </div>
  );
};

export default MenuForm;