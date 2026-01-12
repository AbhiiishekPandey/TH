import { useEffect, useState, useCallback } from "react";
import { ClothStock } from "../types/cloth";

const API_URL = "/api/cloth-stock";

export const useClothStock = () => {
    const [data, setData] = useState<ClothStock[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getAuthHeader = (): Record<string, string> => {
        const token = localStorage.getItem('token');
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    };

    const fetchClothStock = useCallback(async () => {
        try {
            setLoading(true);
            const headers = getAuthHeader();
            const res = await fetch(API_URL, { headers });

            if (res.status === 401) {
                setError("Unauthorized. Please login again.");
                return;
            }

            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            const result = await res.json();
            if (Array.isArray(result)) {
                setData(result);
            } else {
                setData([]);
            }
            setError(null);
        } catch (err) {
            console.error("Failed to fetch cloth stock:", err);
            setError("Failed to load cloth stock");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchClothStock();
    }, [fetchClothStock]);

    const addCloth = async (clothData: Omit<ClothStock, 'id' | 'createdAt' | 'updatedAt'>) => {
        try {
            const headers = {
                ...getAuthHeader(),
                'Content-Type': 'application/json'
            };
            const res = await fetch(API_URL, {
                method: 'POST',
                headers,
                body: JSON.stringify(clothData)
            });
            if (!res.ok) throw new Error('Failed to add cloth');
            await fetchClothStock(); // Refresh
            return true;
        } catch (err) {
            console.error("Error adding cloth:", err);
            throw err;
        }
    };

    const updateCloth = async (id: string, clothData: Partial<ClothStock>) => {
        try {
            const headers = {
                ...getAuthHeader(),
                'Content-Type': 'application/json'
            };
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify(clothData)
            });
            if (!res.ok) throw new Error('Failed to update cloth');
            await fetchClothStock();
            return true;
        } catch (err) {
            console.error("Error updating cloth:", err);
            throw err;
        }
    };

    const deleteCloth = async (id: string) => {
        try {
            const headers = getAuthHeader();
            const res = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
                headers
            });
            if (!res.ok) throw new Error('Failed to delete cloth');
            await fetchClothStock();
            return true;
        } catch (err) {
            console.error("Error deleting cloth:", err);
            throw err;
        }
    };

    const adjustQuantity = async (id: string, amount: number) => {
        try {
            // Find current quantity locally to calculate new quantity
            // Note: In a real concurrent app, backend should handle increment
            const item = data.find(d => d.id === id);
            if (!item) throw new Error('Item not found');

            const newQuantity = Number(item.quantity) + amount;
            await updateCloth(id, { quantity: newQuantity });
            return true;
        } catch (err) {
            console.error("Error adjusting quantity:", err);
            throw err;
        }
    };

    return {
        data,
        loading,
        error,
        addCloth,
        updateCloth,
        deleteCloth,
        adjustQuantity,
        refresh: fetchClothStock
    };
};
