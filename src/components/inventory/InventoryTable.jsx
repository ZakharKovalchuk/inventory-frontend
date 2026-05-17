import { Link } from 'react-router-dom';

export default function InventoryTable({ items, onDelete }) {
    return (
        <div className="bg-white shadow rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 border-b">
                    <tr>
                        <th className="p-4 font-semibold text-gray-700">Прев’ю</th>
                        <th className="p-4 font-semibold text-gray-700">Назва</th>
                        <th className="p-4 font-semibold text-gray-700">Опис</th>
                        <th className="p-4 font-semibold text-gray-700 text-right">Дії</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                            <td className="p-4">
                                <img
                                    src={item.photo_url || '/placeholder.png'}
                                    alt={item.inventory_name}
                                    className="w-12 h-12 object-cover rounded shadow-sm"
                                />
                            </td>
                            <td className="p-4 font-medium text-gray-900">{item.inventory_name}</td>
                            <td className="p-4 text-gray-600 max-w-xs truncate">{item.description}</td>
                            <td className="p-4 text-right space-x-3">
                                <Link
                                    to={`/admin/details/${item.id}`}
                                    className="text-blue-600 hover:text-blue-800 font-medium"
                                >
                                    Переглянути
                                </Link>
                                <Link
                                    to={`/admin/edit/${item.id}`}
                                    className="text-orange-600 hover:text-orange-800 font-medium"
                                >
                                    Редагувати
                                </Link>
                                <button
                                    onClick={() => onDelete(item.id)}
                                    className="text-red-600 hover:text-red-800 font-medium"
                                >
                                    Видалити
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}