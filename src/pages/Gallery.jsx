import React, { useState, useEffect } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { InventoryGallery } from '../components/gallery/InventoryGallery';

export const Gallery = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        inventoryApi.getAll()
            .then(res => {
                // ЗАХИСТ: перевіряємо, де саме лежить масив у відповіді сервера
                let dataArray = [];
                if (Array.isArray(res)) {
                    dataArray = res;
                } else if (res && Array.isArray(res.data)) {
                    dataArray = res.data; // якщо це Axios response
                } else if (res && Array.isArray(res.items)) {
                    dataArray = res.items; // якщо бекенд повертає { items: [...] }
                }

                setItems(dataArray);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message || 'Не вдалося завантажити інвентар');
                setLoading(false);
            });
    }, []);

    // ЗАХИСТ: фільтруємо тільки якщо items це масив, щоб уникнути білого екрана
    const filteredItems = Array.isArray(items)
        ? items.filter(item => item.inventory_name?.toLowerCase().includes(searchQuery.toLowerCase()))
        : [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Галерея інвентарю</h1>
                    <p className="text-gray-500 mt-1">Перегляд усіх доступних речей у системі</p>
                </div>

                <div className="relative w-full md:w-80">
                    <input
                        type="text"
                        placeholder="Пошук за назвою..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
                    />
                </div>
            </div>

            <InventoryGallery items={filteredItems} loading={loading} error={error} />
        </div>
    );
};