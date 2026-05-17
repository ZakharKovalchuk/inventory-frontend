import React, { useState, useEffect } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { InventoryGallery } from '../components/gallery/InventoryGallery';
import { useFavorites } from '../hooks/useFavorites';

export const Favorites = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { favorites } = useFavorites();

    useEffect(() => {
        inventoryApi.getAll()
            .then(res => {
                // ЗАХИСТ: та сама перевірка структури даних
                let dataArray = [];
                if (Array.isArray(res)) {
                    dataArray = res;
                } else if (res && Array.isArray(res.data)) {
                    dataArray = res.data;
                } else if (res && Array.isArray(res.items)) {
                    dataArray = res.items;
                }

                setItems(dataArray);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message || 'Не вдалося завантажити дані');
                setLoading(false);
            });
    }, [favorites]);

    // ЗАХИСТ: перевірка на масив перед фільтрацією
    const favoriteItems = Array.isArray(items)
        ? items.filter(item => favorites.includes(item.id))
        : [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                    Улюблені речі <span className="text-red-500">❤️</span>
                </h1>
                <p className="text-gray-500 mt-1">Список елементів, які ви додали до закладок</p>
            </div>

            <InventoryGallery items={favoriteItems} loading={loading} error={error} />
        </div>
    );
};