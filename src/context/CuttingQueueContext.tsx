import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { cuttingJobs } from '../data/mockData';

export interface CuttingQueueItemSize {
	size: string;
	quantity: number;
}

export interface CuttingQueueItem {
	id: string;
	organization?: string;
	dressName?: string;
	title: string;
	sizes: CuttingQueueItemSize[];
}

interface CuttingQueueContextValue {
	items: CuttingQueueItem[];
	currentProcess?: CuttingQueueItem | null;
	addItem: (item: CuttingQueueItem) => void;
	removeItem: (id: string) => void;
	moveToProcess: (id: string) => void;
}

const CuttingQueueContext = createContext<CuttingQueueContextValue | undefined>(undefined);

const STORAGE_KEY = 'cuttingQueueItems';
const PROCESS_KEY = 'cuttingCurrentProcess';

export const CuttingQueueProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const initialFromMock = useMemo<CuttingQueueItem[]>(
		() =>
			cuttingJobs.map((job) => ({
				id: job.id,
				title: job.product,
				sizes: job.sizes.map((s) => ({ size: s.size, quantity: s.quantity })),
			})),
		[]
	);

	const [items, setItems] = useState<CuttingQueueItem[]>(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) return JSON.parse(raw) as CuttingQueueItem[];
			return initialFromMock;
		} catch {
			return initialFromMock;
		}
	});

	const [currentProcess, setCurrentProcess] = useState<CuttingQueueItem | null>(() => {
		try {
			const raw = localStorage.getItem(PROCESS_KEY);
			return raw ? (JSON.parse(raw) as CuttingQueueItem) : null;
		} catch {
			return null;
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch {}
	}, [items]);

	useEffect(() => {
		try {
			if (currentProcess) {
				localStorage.setItem(PROCESS_KEY, JSON.stringify(currentProcess));
			} else {
				localStorage.removeItem(PROCESS_KEY);
			}
		} catch {}
	}, [currentProcess]);

	const addItem = (item: CuttingQueueItem) => {
		setItems((prev) => [item, ...prev]);
	};

	const removeItem = (id: string) => {
		setItems((prev) => prev.filter((i) => i.id !== id));
	};

	const moveToProcess = (id: string) => {
		setItems((prev) => {
			const found = prev.find((i) => i.id === id) || null;
			if (found) setCurrentProcess(found);
			return prev.filter((i) => i.id !== id);
		});
	};

	return (
		<CuttingQueueContext.Provider value={{ items, currentProcess, addItem, removeItem, moveToProcess }}>
			{children}
		</CuttingQueueContext.Provider>
	);
};

export const useCuttingQueue = (): CuttingQueueContextValue => {
	const ctx = useContext(CuttingQueueContext);
	if (!ctx) throw new Error('useCuttingQueue must be used within CuttingQueueProvider');
	return ctx;
};


