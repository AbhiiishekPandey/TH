import React, { useMemo, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { cuttingJobs } from '../data/mockData';
import { useCuttingQueue } from '../context/CuttingQueueContext';
import { useCutStock } from '../context/CutStockContext';
import { BulkInventoryInput } from '../components/common/BulkInventoryInput';

export const CuttingProcessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items, currentProcess } = useCuttingQueue();
  const { addRecord } = useCutStock();
  const queueItem = items.find((i) => i.id === id);
  const job = cuttingJobs.find((j) => j.id === id);

  const initialSizes = (queueItem?.sizes ?? currentProcess?.sizes ?? job?.sizes ?? cuttingJobs[0].sizes);
  const title = (queueItem?.title ?? currentProcess?.title ?? job?.product ?? cuttingJobs[0].product);

  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => initialSizes.reduce((acc, s) => ({ ...acc, [s.size]: s.quantity }), {} as Record<string, number>)
  );

  const totalQuantity = useMemo(
    () => Object.values(quantities).reduce((sum, v) => sum + (Number.isFinite(v) ? v : 0), 0),
    [quantities]
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Cutting • View Process</h2>
        </div>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
      </div>

      <div className="card">
        <div className="mb-4">
          <p className="text-sm text-gray-600">{title}</p>
          {job?.fabric && (
            <p className="text-xs text-gray-500">Fabric: {job.fabric}</p>
          )}
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <BulkInventoryInput
            quantities={quantities}
            onChange={setQuantities}
            onAddSize={(size) => {
              if (!quantities[size]) {
                setQuantities(prev => ({ ...prev, [size]: 0 }));
              }
            }}
          />
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-600">Total Quantity: <span className="font-semibold text-gray-900">{totalQuantity}</span></span>
          <div className="flex gap-2">
            <button
              className="btn-success"
              onClick={() => {
                addRecord({ title, quantities });
                navigate('/stock/cut');
              }}
            >
              Complete Process
            </button>
            <Link to="/cutting/queue" className="btn-secondary">Move to Queue</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CuttingProcessPage;


