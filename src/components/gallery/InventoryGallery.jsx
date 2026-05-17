import React, { useState } from 'react';
import { InventoryCard } from './InventoryCard';
import { InventoryQuickView } from './InventoryQuickView';
import { useFavorites } from '../../hooks/useFavorites';

export const InventoryGallery = ({ items, loading, error }) => {
    const [selectedItem, setSelectedItem] = useState(null);
    const { isFavorite, toggleFavorite } = useFavorites();

    // Стані завантаження (Skeleton Loading)
    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm animate-pulse">
                        <div className="bg-gray-200 aspect-square rounded-xl w-full" />
                        <div className="h-5 bg-gray-200 rounded-md mt-4 w-2/3" />
                        <div className="h-4 bg-gray-200 rounded-md mt-2 w-full" />
                        <div className="h-10 bg-gray-200 rounded-xl mt-4 w-full" />
                    </div>
                ))}
            </div>
        );
    }

    // Стан помилки
    if (error) {
        return (
            <div className="text-center py-16 bg-red-50 rounded-2xl p-6 max-w-md mx-auto border border-red-100">
                <div className="text-red-500 font-semibold text-lg">Помилка з'єднання</div>
                <p className="text-red-600 text-sm mt-1">{error}</p>
            </div>
        );
    }

    // Стан порожнього списку (Empty State)
    if (!items || items.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 max-w-xl mx-auto p-8">
                <div className="text-3xl">📦</div>
                <h3 className="text-lg font-semibold text-gray-700 mt-4">Нічого не знайдено</h3>
                <p className="text-gray-500 text-sm mt-1">Список порожній або елементи не відповідають критеріям пошуку.</p>
            </div>
        );
    }

    return (
        <>
            {/* Адаптивна Grid-сітка (mobile: 1, tablet: 2, desktop: 3 або 4) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map(item => (
                    <InventoryCard
                        key={item.id}
                        item={item}
                        isFav={isFavorite(item.id)}
                        onToggleFav={toggleFavorite}
                        onCardClick={(item) => setSelectedItem(item)}
                    />
                ))}
            </div>

            {/* Модалка швидкого перегляду */}
            {selectedItem && (
                <InventoryQuickView
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </>
    );
};