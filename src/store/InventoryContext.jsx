import { createContext, useContext, useState, useCallback } from 'react';
import { inventoryApi } from '../services/inventoryApi';

const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchInventory = useCallback(async () => {
        setLoading(true);
        try {
            const response = await inventoryApi.getAll();

            const data = Array.isArray(response.data) ? response.data : (response.data?.inventory || []);

            setItems(data);
            setError(null);
        } catch (err) {
            console.error("API Error:", err);
            setError('Не вдалося завантажити дані. Перевір консоль (F12).');
        } finally {
            setLoading(false);
        }
    }, []);

    const deleteItem = async (id) => {
        try {
            await inventoryApi.delete(id);
            setItems(prev => prev.filter(item => item.id !== id));
        } catch (err) {
            alert('Помилка при видаленні');
        }
    };

    return (
        <InventoryContext.Provider value={{ items, loading, error, fetchInventory, deleteItem }}>
            {children}
        </InventoryContext.Provider>
    );
};

export const useInventory = () => useContext(InventoryContext);