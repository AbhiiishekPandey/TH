import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CutStockRecord {
  id: string;
  title: string;
  quantities: Record<string, number>;
  createdAt: string;
}

interface CutStockContextValue {
  records: CutStockRecord[];
  addRecord: (rec: Omit<CutStockRecord, 'id' | 'createdAt'>) => string;
}

const CutStockContext = createContext<CutStockContextValue | undefined>(undefined);
const STORAGE_KEY = 'cutStockRecords';

export const CutStockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [records, setRecords] = useState<CutStockRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CutStockRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {}
  }, [records]);

  const addRecord: CutStockContextValue['addRecord'] = (rec) => {
    const id = String(Date.now());
    const createdAt = new Date().toISOString();
    const full: CutStockRecord = { id, createdAt, ...rec };
    setRecords((prev) => [full, ...prev]);
    return id;
  };

  return (
    <CutStockContext.Provider value={{ records, addRecord }}>
      {children}
    </CutStockContext.Provider>
  );
};

export const useCutStock = (): CutStockContextValue => {
  const ctx = useContext(CutStockContext);
  if (!ctx) throw new Error('useCutStock must be used within CutStockProvider');
  return ctx;
};


