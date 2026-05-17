export default function ConfirmModal({ onClose, onConfirm }) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-lg font-bold mb-4">Видалити цю позицію?</h3>
                <div className="flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Скасувати</button>
                    <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded">Видалити</button>
                </div>
            </div>
        </div>
    );
}