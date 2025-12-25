import { useState, useEffect } from 'react';
import {
    collection,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    query,
    orderBy,
    increment
} from 'firebase/firestore';
import { db } from '../firebase';
import { ClothStock } from '../types/cloth';

export function useClothStock() {
    const [clothStock, setClothStock] = useState<ClothStock[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const q = query(collection(db, 'clothStock'), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const stockData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as ClothStock[];

            setClothStock(stockData);
            setLoading(false);
        }, (err) => {
            console.error("Error fetching cloth stock:", err);
            setError("Failed to fetch stock data");
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const addCloth = async (data: Omit<ClothStock, 'id' | 'createdAt' | 'updatedAt'>) => {
        try {
            await addDoc(collection(db, 'clothStock'), {
                ...data,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });
            return true;
        } catch (err) {
            console.error("Error adding cloth:", err);
            throw err;
        }
    };

    const updateCloth = async (id: string, data: Partial<ClothStock>) => {
        try {
            const clothRef = doc(db, 'clothStock', id);
            await updateDoc(clothRef, {
                ...data,
                updatedAt: serverTimestamp()
            });
            return true;
        } catch (err) {
            console.error("Error updating cloth:", err);
            throw err;
        }
    };

    const adjustQuantity = async (id: string, amount: number) => {
        try {
            const clothRef = doc(db, 'clothStock', id);
            await updateDoc(clothRef, {
                quantity: increment(amount),
                updatedAt: serverTimestamp()
            });
            return true;
        } catch (err) {
            console.error("Error adjusting quantity:", err);
            throw err;
        }
    };

    const deleteCloth = async (id: string) => {
        try {
            await deleteDoc(doc(db, 'clothStock', id));
            return true;
        } catch (err) {
            console.error("Error deleting cloth:", err);
            throw err;
        }
    };

    return {
        clothStock,
        loading,
        error,
        addCloth,
        updateCloth,
        adjustQuantity,
        deleteCloth
    };
}
