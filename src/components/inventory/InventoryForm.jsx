import { useState, useEffect } from 'react';

export default function InventoryForm({ initialData, onSubmit, isEdit = false }) {
    const [formData, setFormData] = useState({ inventory_name: '', description: '' });
    const [file, setFile] = useState(null);

    useEffect(() => {
        if (initialData) setFormData({
            inventory_name: initialData.inventory_name || '',
            description: initialData.description || ''
        });
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        isEdit ? onSubmit(formData, file) : onSubmit(formData, file);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow-md">
            <input
                required
                className="w-full border p-2 rounded"
                placeholder="Назва інвентарю"
                value={formData.inventory_name}
                onChange={e => setFormData({ ...formData, inventory_name: e.target.value })}
            />
            <textarea
                className="w-full border p-2 rounded"
                placeholder="Опис"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
            <input
                type="file"
                onChange={e => setFile(e.target.files[0])}
                className="block w-full text-sm"
            />
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Зберегти</button>
        </form>
    );
}