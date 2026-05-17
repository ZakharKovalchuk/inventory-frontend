import React, { useEffect } from 'react';

export const InventoryQuickView = ({ item, onClose }) => {
    // Закриття модалки по клавіші Escape
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!item) return null;

    // Посилання на новий роут бекенду
    const backendPhotoUrl = `http://localhost:5000/inventory/${item.id}/photo`;
    // Надійна fallback-заглушка з Unsplash, якщо на диску немає файлу
    const placeholder = 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=500';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Затемнене тло */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Контент модального вікна */}
            <div className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] min-h-[380px] md:h-[450px]">
                {/* Кнопка закриття (Хрестик) */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 shadow-md text-gray-500 hover:text-gray-800 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* ЛІВА ЧАСТИНА: Зображення інвентарю */}
                <div className="w-full md:w-1/2 bg-gray-200 relative min-h-[250px] md:h-full flex items-center justify-center overflow-hidden">
                    <img
                        src={backendPhotoUrl}
                        alt={item.inventory_name}
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={(e) => {
                            console.log(`[Фронтенд] Зображення #${item.id} не завантажилось, підставляю заглушку.`);
                            e.target.onerror = null;
                            e.target.src = placeholder;
                        }}
                    />
                </div>

                {/* ПРАВА ЧАСТИНА: Опис та метадані */}
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto bg-white">
                    <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Деталі інвентарю</span>
                        <h2 className="text-2xl font-bold text-gray-900 mt-2">{item.inventory_name}</h2>
                        <div className="h-px bg-gray-100 my-4" />
                        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
                            {item.description || 'Для цього предмета немає опису.'}
                        </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-gray-100 text-xs text-gray-400 font-mono">
                        ID ОБ'ЄКТА: #{item.id}
                    </div>
                </div>
            </div>
        </div>
    );
};