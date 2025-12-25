import React from 'react';
import { Scissors, Eye, Clock } from 'lucide-react';
import { CuttingJob } from '../../types';
import { useCuttingQueue } from '../../context/CuttingQueueContext';
// import { CuttingQueueDialog } from './CuttingDialogs';
import { useNavigate } from 'react-router-dom';

interface CuttingCardProps {
  job: CuttingJob;
}

export const CuttingCard: React.FC<CuttingCardProps> = ({ job }) => {
  const navigate = useNavigate();
  // const [showQueue, setShowQueue] = useState(false);
  const { currentProcess } = useCuttingQueue();
  const active = currentProcess ?? { id: job.id, title: job.product, sizes: job.sizes.map(s => ({ size: s.size, quantity: s.quantity })) } as any;
  const totalQuantity = active.sizes.reduce((sum: number, size: any) => sum + size.quantity, 0);

  return (
    <div className="card-compact hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-50 rounded flex items-center justify-center">
            <Scissors className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <span className="font-semibold text-sm text-gray-900">Cutting</span>
        </div>
        <span className="text-xs font-medium bg-gray-100 px-2 py-0.5 rounded text-gray-600">
          Qty: {totalQuantity}
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs font-medium text-gray-900 truncate" title={currentProcess ? currentProcess.title : job.product}>
            {currentProcess ? currentProcess.title : job.product}
          </p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {active.sizes.map((size: any) => (
              <div key={size.size} className="flex flex-col items-center bg-gray-50 rounded px-1.5 py-0.5 min-w-[28px]">
                <span className="text-[10px] text-gray-400 leading-none">{size.size}</span>
                <span className="text-xs font-bold text-gray-700 leading-tight">{size.quantity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-1 pt-1 border-t border-gray-100">
          <button
            onClick={() => navigate(`/cutting/process/${job.id}`)}
            className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Process
          </button>
          <button
            onClick={() => navigate('/cutting/queue')}
            className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-700 bg-gray-50 rounded hover:bg-gray-100 border border-gray-200 transition-colors"
          >
            <Clock className="w-3.5 h-3.5" />
            Queue
          </button>
        </div>
      </div>
    </div>
  );
};
