import React from 'react';

export const InventoryCard = ({ item, onCardClick, isFav, onToggleFav }) => {
    // Тимчасова картинка-заглушка, якщо на бекенді немає фото
    const placeholder = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500';

    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
            {/* Кнопка Улюблене (Сердечко) */}
            <button
                onClick={(e) => {
                    e.stopPropagation(); // Щоб не відкривалася модалка при кліку на серце
                    onToggleFav(item.id);
                }}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm hover:bg-white transition-all duration-200 active:scale-95 group/btn"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={isFav ? "#ef4444" : "none"}
                    stroke={isFav ? "#ef4444" : "#6b7280"}
                    strokeWidth="2"
                    className="w-5 h-5 transition-transform duration-200 group-hover/btn:scale-110"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
            </button>

            {/* Зображення з ефектом Zoom */}
            <div
                onClick={() => onCardClick(item)}
                className="relative pt-[100%] overflow-hidden bg-gray-50 cursor-pointer"
            >
                <img
                    src={item.photo_url || placeholder}
                    alt={item.inventory_name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
            </div>

            {/* Контент картки */}
            <div className="p-5 flex flex-col flex-grow">
                <h3
                    onClick={() => onCardClick(item)}
                    className="font-semibold text-gray-800 text-lg line-clamp-1 hover:text-blue-600 transition-colors cursor-pointer"
                >
                    {item.inventory_name}
                </h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2 flex-grow">
                    {item.description || 'Опис відсутній'}
                </p>

                <button
                    onClick={() => onCardClick(item)}
                    className="mt-4 w-full py-2.5 px-4 bg-gray-50 border border-gray-200 hover:bg-blue-600 hover:border-blue-600 hover:text-white rounded-xl text-sm font-medium text-gray-700 transition-all duration-200 flex items-center justify-center gap-2"
                >
                    Швидкий перегляд
                </button>
            </div>
        </div>
    );
};