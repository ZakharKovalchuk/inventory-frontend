import axios from 'axios';

const API_URL = 'http://localhost:5000'; // Заміни на свій реальний URL

const api = axios.create({ baseURL: API_URL });

export const inventoryApi = {
    getAll: () => api.get('/inventory'),
    getById: (id) => api.get(`/inventory/${id}`),
    create: (formData) => api.post('/register', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    // Оновлення тексту (JSON)
    updateText: (id, data) => api.put(`/inventory/${id}`, data),
    // Оновлення фото (multipart)
    updatePhoto: (id, file) => {
        const formData = new FormData();
        formData.append('photo', file);
        return api.put(`/inventory/${id}/photo`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    delete: (id) => api.delete(`/inventory/${id}`),
};