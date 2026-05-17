export default function InventoryDetails({ item }) {
    return (
        <div className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2">
                <img
                    src={item.photo_url || '/placeholder.png'}
                    alt={item.inventory_name}
                    className="w-full h-full object-cover min-h-[300px]"
                />
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{item.inventory_name}</h2>
                <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Опис</h4>
                    <p className="text-gray-700 leading-relaxed">
                        {item.description || 'Опис відсутній для цієї позиції.'}
                    </p>
                </div>
                <div className="text-sm text-gray-400">
                    ID об'єкта: {item.id}
                </div>
            </div>
        </div>
    );
}