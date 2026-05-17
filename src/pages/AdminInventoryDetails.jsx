import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryDetails from '../components/inventory/InventoryDetails';

export default function AdminInventoryDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await inventoryApi.getById(id);
                setItem(response.data);
            } catch (err) {
                setError('Не вдалося знайти позицію інвентарю.');
            } finally {
                setLoading(false);
            }
        };
        fetchItem();
    }, [id]);

    if (loading) return <div className="p-20 text-center text-gray-500">Завантаження деталей...</div>;
    if (error) return (
        <div className="p-20 text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button onClick={() => navigate('/admin')} className="text-blue-600 underline">Повернутися до списку</button>
        </div>
    );

    return (
        <div className="p-8 max-w-5xl mx-auto">
            <div className="mb-6">
                <Link to="/admin" className="text-gray-600 hover:text-black flex items-center gap-2">
                    ← Назад до списку
                </Link>
            </div>

            {item && <InventoryDetails item={item} />}

            <div className="mt-8 flex gap-4">
                <Link
                    to={`/admin/edit/${id}`}
                    className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                    Редагувати дані
                </Link>
            </div>
        </div>
    );
}