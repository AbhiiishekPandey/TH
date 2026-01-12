import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CuttingQueueItemSize {
	size: string;
	quantity: number;
}

export interface CuttingQueueItem {
	id: string; // Keep as string for frontend compatibility, though DB is INT
	organization?: string;
	dressName?: string;
	title: string; // Mapped to 'design' in DB
	color?: string;
	cloth_type?: string;
	sizes: CuttingQueueItemSize[];
	status?: string;
}

interface CuttingQueueContextValue {
	items: CuttingQueueItem[];
	currentProcess?: CuttingQueueItem | null;
	addItem: (item: CuttingQueueItem) => void;
	removeItem: (id: string) => void;
	moveToProcess: (id: string) => void;
	loading: boolean;
	error: string | null;
}

const CuttingQueueContext = createContext<CuttingQueueContextValue | undefined>(undefined);

const API_URL = '/api/cutting-queue';

export const CuttingQueueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [items, setItems] = useState<CuttingQueueItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [currentProcess, setCurrentProcess] = useState<CuttingQueueItem | null>(null);

	const getAuthHeader = (): Record<string, string> => {
		const token = localStorage.getItem('token');
		return token ? { 'Authorization': `Bearer ${token}` } : {};
	};

	const fetchQueue = async () => {
		try {
			setLoading(true);
			const headers = getAuthHeader();
			// If no token (logged out), just return empty or handle gracefully
			if (!headers.Authorization) {
				setItems([]);
				setLoading(false);
				return;
			}

			const res = await fetch(API_URL, { headers });

			if (res.status === 401) {
				// Unauthorized
				setItems([]);
				return;
			}

			if (!res.ok) throw new Error('Failed to fetch queue');

			const data = await res.json();
			// Map DB fields to Frontend Interface if necessary
			// DB: id (int), design (varchar), sizes (json)
			// FE: id (string), title (string), sizes (array)
			const mappedItems = Array.isArray(data) ? data.map((d: any) => ({
				id: d.id.toString(),
				title: d.design || d.title || 'Untitled',
				dressName: d.design,
				sizes: d.sizes || [],
				color: d.color,
				cloth_type: d.cloth_type,
				status: d.status
			})) : [];

			setItems(mappedItems);
			setError(null);
		} catch (err) {
			console.error(err);
			setError('Failed to load cutting queue');
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchQueue();
	}, []);

	const addItem = async (item: CuttingQueueItem) => {
		try {
			const headers = {
				...getAuthHeader(),
				'Content-Type': 'application/json'
			};

			const payload = {
				title: item.title,
				dressName: item.dressName,
				sizes: item.sizes,
				color: item.color,
				cloth_type: item.cloth_type
			};

			const res = await fetch(API_URL, {
				method: 'POST',
				headers,
				body: JSON.stringify(payload)
			});

			if (!res.ok) {
				const errData = await res.json();
				throw new Error(errData.error || 'Failed to add item');
			}

			await fetchQueue();
		} catch (err) {
			console.error('Error adding item:', err);
		}
	};

	const removeItem = async (id: string) => {
		if (!window.confirm('Are you sure you want to delete this item?')) return;

		try {
			const headers = getAuthHeader();
			const res = await fetch(`${API_URL}/${id}`, {
				method: 'DELETE',
				headers
			});

			if (!res.ok) {
				const errData = await res.json();
				throw new Error(errData.error || 'Failed to delete item');
			}

			await fetchQueue();
		} catch (err) {
			console.error('Error removing item:', err);
		}
	};

	const moveToProcess = async (id: string) => {
		try {
			const headers = getAuthHeader();
			const res = await fetch(`${API_URL}/${id}/move-to-processing`, {
				method: 'PATCH',
				headers
			});

			if (!res.ok) {
				const errData = await res.json();
				throw new Error(errData.error || 'Failed to move to process');
			}

			// Optionally set currentProcess here if needed, or rely on fetching the process list
			// For now, just refresh the queue to remove it from the list
			await fetchQueue();
		} catch (err) {
			console.error('Error moving to process:', err);
		}
	};

	return (
		<CuttingQueueContext.Provider value={{ items, currentProcess, addItem, removeItem, moveToProcess, loading, error }}>
			{children}
		</CuttingQueueContext.Provider>
	);
};

export const useCuttingQueue = (): CuttingQueueContextValue => {
	const ctx = useContext(CuttingQueueContext);
	if (!ctx) throw new Error('useCuttingQueue must be used within CuttingQueueProvider');
	return ctx;
};
