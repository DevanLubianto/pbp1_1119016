export interface Menu {
  id?: string;
  nama: string;
  deskripsi: string;
  harga: number;
  size: 'small' | 'medium' | 'large';
   label: 'vegan' | 'gluten_free' | 'halal' | 'low_cal';
  kategori: 'makanan' | 'minuman';
  created_at?: Date;
  updated_at?: Date;
}
