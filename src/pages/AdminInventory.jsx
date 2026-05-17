import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import ConfirmModal from '../components/inventory/ConfirmModal';

const AdminInventory = () => {
    const { items, loading, error, fetchInventory, deleteItem } = useInventory();
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {
        fetchInventory();
    }, [fetchInventory]);

    if (loading) return <div className="p-10 text-center text-xl">Завантаження...</div>;
    if (error) return <div className="p-10 text-red-500 text-center">{error}</div>;

    return (
        <div className="p-8">
            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Склад: Управління інвентарем</h1>
                <Link to="/admin/create" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                    + Додати нову позицію
                </Link>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="p-4 font-semibold text-gray-600">Прев’ю</th>
                            <th className="p-4 font-semibold text-gray-600">Назва</th>
                            <th className="p-4 font-semibold text-gray-600">Опис</th>
                            <th className="p-4 text-right font-semibold text-gray-600">Дії</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* перевіряємо чи items це масив перед ітерацією */}
                        {Array.isArray(items) && items.length > 0 ? (
                            items.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="p-4">
                                        <img
                                            src={item.photo_url || '/placeholder.png'}
                                            alt=""
                                            className="w-12 h-12 object-cover rounded border"
                                        />
                                    </td>
                                    <td className="p-4 font-medium text-gray-900">{item.inventory_name}</td>
                                    <td className="p-4 text-gray-600 truncate max-w-xs">{item.description}</td>
                                    <td className="p-4 text-right space-x-3">
                                        <Link to={`/admin/details/${item.id}`} className="text-blue-600 hover:underline">Деталі</Link>
                                        <Link to={`/admin/edit/${item.id}`} className="text-orange-600 hover:underline">Ред.</Link>
                                        <button
                                            onClick={() => setDeleteId(item.id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Видалити
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="p-10 text-center text-gray-400">
                                    Список порожній або дані не в форматі масиву.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {deleteId && (
                <ConfirmModal
                    onClose={() => setDeleteId(null)}
                    onConfirm={() => { deleteItem(deleteId); setDeleteId(null); }}
                />
            )}
        </div>
    );
};

export default AdminInventory;