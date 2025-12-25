import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCutStock } from '../context/CutStockContext';

export const CutStockPage: React.FC = () => {
  const navigate = useNavigate();
  const { records } = useCutStock();
  const totalAll = useMemo(
    () => records.reduce((sum, r) => sum + Object.values(r.quantities).reduce((s, v) => s + v, 0), 0),
    [records]
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Stock • Cut Stock</h2>
        </div>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
      </div>

      {records.length === 0 ? (
        <div className="card">
          <div className="text-sm text-gray-600">No cut stock yet. Complete a cutting process to add here.</div>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((r) => (
            <div key={r.id} className="card">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-900 font-medium truncate">{r.title}</p>
                <span className="text-xs text-gray-500">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex flex-wrap gap-2">
                  {Object.entries(r.quantities).map(([size, qty]) => (
                    <div key={size} className="text-center w-16">
                      <div className="text-xs text-gray-500 mb-1">{size}</div>
                      <div className="font-semibold text-gray-900 border border-gray-200 rounded-lg py-1 bg-white">{qty}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className="card">
            <div className="text-sm text-gray-700">Total Cut Stock Quantity: <span className="font-semibold text-gray-900">{totalAll}</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CutStockPage;


