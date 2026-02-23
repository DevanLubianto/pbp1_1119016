import type { Menu } from '../types/Menu';

const BASE_URL = 'https://kuis1-pbp.hansyulian.space/api';

export const menuService = {
  getAll: async (): Promise<Menu[]> => {
    const res = await fetch(`${BASE_URL}/list-menu`);
    return res.json();
  },

  create: async (data: Menu) => {
    return fetch(`${BASE_URL}/create-menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: Menu) => {
    return fetch(`${BASE_URL}/update-menu/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string) => {
    return fetch(`${BASE_URL}/delete-menu/${id}`, { method: 'DELETE' });
  }
};