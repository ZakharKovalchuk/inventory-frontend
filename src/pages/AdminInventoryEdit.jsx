import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';

export default function AdminInventoryEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [issubmitting, setIsSubmitting] = useState(false);

    // 1. Завантажуємо поточні дані об'єкта для заповнення форми
    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await inventoryApi.getById(id);
                setItem(response.data);
            } catch (err) {
                setError('Не вдалося завантажити дані для редагування.');
            } finally {
                setLoading(false);
            }
        };
        fetchItem();
    }, [id]);

    // 2. Обробник збереження змін
    const handleUpdate = async (textData, photoFile) => {
        setIsSubmitting(true);
        try {
            // Крок А: Оновлюємо текстові дані (JSON)
            await inventoryApi.updateText(id, textData);

            // Крок Б: Якщо користувач обрав новий файл, оновлюємо фото (Multipart)
            if (photoFile) {
                await inventoryApi.updatePhoto(id, photoFile);
            }

            // Після успішного оновлення повертаємося до списку
            navigate('/admin');
        } catch (err) {
            alert('Сталася помилка при збереженні змін.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return <div className="p-20 text-center text-gray-500">Завантаження...</div>;
    if (error) return <div className="p-20 text-center text-red-500">{error}</div>;

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <div className="mb-6">
                <Link to="/admin" className="text-gray-600 hover:text-black">← Скасувати та повернутися</Link>
            </div>

            <h2 className="text-2xl font-bold mb-6 text-gray-800">Редагування позиції</h2>

            {item && (
                <InventoryForm
                    initialData={item}
                    onSubmit={handleUpdate}
                    isEdit={true}
                />
            )}

            {issubmitting && (
                <p className="mt-4 text-blue-600 font-medium animate-pulse text-center">
                    Зберігаємо зміни, зачекайте...
                </p>
            )}
        </div>
    );
}