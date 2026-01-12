import React, { createContext, useContext, useEffect, useState } from 'react';

// Maps to the backend structure + frontend display needs
export interface ProcessingItemSize {
    size: string;
    quantity: number;
}

export interface ProcessingItem {
    id: string;
    queue_id?: string;
    serialNo?: string; // Derived or stored? We'll use ID or a counter
    orgOrDressName: string; // Mapped from 'design'
    design?: string;
    cloth_type?: string;
    color?: string;
    quantity: number;
    sizes: ProcessingItemSize[];
    dateGiven: string; // Mapped from created_at
    status: string;
}

interface ProcessingContextValue {
    items: ProcessingItem[];
    loading: boolean;
    error: string | null;
    refresh: () => Promise<void>;
}

const ProcessingContext = createContext<ProcessingContextValue | undefined>(undefined);

const API_URL = '/api/processing';

export const ProcessingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [items, setItems] = useState<ProcessingItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getAuthHeader = () => {
        const token = localStorage.getItem('token');
        return token ? { 'Authorization': `Bearer ${token}` } : {};
    };

    const fetchProcessing = async () => {
        try {
            setLoading(true);
            const headers = getAuthHeader();
            if (!headers.Authorization) {
                setItems([]);
                setLoading(false);
                return;
            }

            const res = await fetch(API_URL, { headers });

            if (res.status === 401) {
                setItems([]);
                return;
            }

            if (!res.ok) throw new Error('Failed to fetch processing items');

            const data = await res.json();

            // Map Backend -> Frontend
            const mappedItems: ProcessingItem[] = Array.isArray(data) ? data.map((d: any, idx: number) => ({
                id: d.id.toString(),
                queue_id: d.queue_id ? d.queue_id.toString() : undefined,
                serialNo: (idx + 1).toString(), // Simple serial for now
                orgOrDressName: d.design || 'Untitled',
                design: d.design,
                cloth_type: d.cloth_type,
                color: d.color,
                quantity: d.quantity,
                sizes: d.sizes || [],
                dateGiven: new Date(d.created_at).toISOString().split('T')[0], // YYYY-MM-DD
                status: d.status
            })) : [];

            setItems(mappedItems);
            setError(null);
        } catch (err) {
            console.error(err);
            setError('Failed to load processing items');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProcessing();
    }, []);

    return (
        <ProcessingContext.Provider value={{ items, loading, error, refresh: fetchProcessing }}>
            {children}
        </ProcessingContext.Provider>
    );
};

export const useProcessing = (): ProcessingContextValue => {
    const ctx = useContext(ProcessingContext);
    if (!ctx) throw new Error('useProcessing must be used within ProcessingProvider');
    return ctx;
};
