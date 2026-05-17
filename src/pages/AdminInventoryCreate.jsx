import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import InventoryForm from '../components/inventory/InventoryForm';
import { inventoryApi } from '../services/inventoryApi';

export default function AdminInventoryCreate() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCreate = async (formData, file) => {
        console.log("Кнопка натиснута! Дані форми:", formData);
        console.log("Файл для завантаження:", file);

        setLoading(true);
        setError(null);

        try {
            // 1. Створюємо FormData для відправки файлу та тексту разом
            const data = new FormData();
            data.append('inventory_name', formData.inventory_name);
            data.append('description', formData.description || '');

            if (file) {
                data.append('photo', file);
            } else {
                console.warn("Попередження: Фото не обрано.");
            }

            // 2. Викликаємо API
            console.log("Відправка запиту до API...");
            const response = await inventoryApi.create(data);

            console.log("Успіх! Відповідь сервера:", response.data);

            // 3. Повертаємося до списку
            navigate('/admin');
        } catch (err) {
            console.error("Помилка при створенні:", err);

            // Виводимо детальну помилку, якщо вона є в response
            const serverMessage = err.response?.data?.message || err.message;
            setError(`Не вдалося зберегти: ${serverMessage}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <div className="mb-6">
                <Link to="/admin" className="text-gray-600 hover:text-black">← Скасувати</Link>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-gray-800">Додати новий інвентар</h2>

            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg border border-red-200">
                    {error}
                </div>
            )}

            <InventoryForm onSubmit={handleCreate} />

            {loading && (
                <p className="mt-4 text-center text-blue-600 animate-pulse font-medium">
                    Відправка даних на сервер...
                </p>
            )}
        </div>
    );
}