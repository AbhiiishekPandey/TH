import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, ArrowLeft, Play, Trash2 } from 'lucide-react';
import { useCuttingQueue } from '../context/CuttingQueueContext';

export const CuttingQueuePage: React.FC = () => {
  const navigate = useNavigate();
  const { items, removeItem, moveToProcess, loading, error } = useCuttingQueue();

  if (loading) return <div className="p-6 text-center text-gray-500">Loading queue...</div>;
  if (error) return <div className="p-6 text-center text-danger-600">{error}</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Cutting • Queue</h2>
        </div>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Cutting Queue</h3>
          <button onClick={() => navigate('/cutting/queue/add')} className="w-8 h-8 rounded-lg bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center" aria-label="Add to Queue">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-gray-50 rounded-lg divide-y divide-gray-200">
          {items.length === 0 ? (
            <div className="p-4 text-center text-gray-500 text-sm">No cutting queue items</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.sizes.map((s) => `${s.size}:${s.quantity}`).join('  ')}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => { moveToProcess(item.id); navigate(`/cutting/process/${item.id}`); }} className="btn-secondary px-3 py-1 flex items-center gap-1 text-xs">
                    <Play className="w-3 h-3" />
                    Move to Process
                  </button>
                  <button onClick={() => removeItem(item.id)} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Remove">
                    <Trash2 className="w-4 h-4 text-danger-600" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CuttingQueuePage;


