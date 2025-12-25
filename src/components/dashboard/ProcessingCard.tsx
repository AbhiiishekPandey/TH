import React from 'react';
import { Settings, AlertTriangle, User, Eye } from 'lucide-react';
import { ProcessingJob } from '../../types';
import { useNavigate } from 'react-router-dom';

interface ProcessingCardProps {
  job: ProcessingJob;
}

export const ProcessingCard: React.FC<ProcessingCardProps> = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div className="card-compact hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-50 rounded flex items-center justify-center">
            <Settings className="w-3.5 h-3.5 text-orange-600" />
          </div>
          <span className="font-semibold text-sm text-gray-900">Processing</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
            <User className="w-3 h-3" />
            {job.assignedTo}
          </span>
          <button className="bg-red-50 text-red-600 hover:bg-red-100 p-1 rounded transition-colors" title="Report Issue">
            <AlertTriangle className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-xs font-bold text-gray-900 truncate">{job.product}</p>
          <p className="text-[10px] text-gray-500 truncate">{job.customer}</p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {job.sizes.map((size) => (
            <div key={size.size} className="flex flex-col items-center bg-gray-50 rounded px-1.5 py-0.5 min-w-[24px] border border-gray-100">
              <span className="text-[9px] text-gray-400 leading-none">{size.size}</span>
              <span className="text-xs font-bold text-gray-700 leading-tight">{size.quantity}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate(`/processing/${job.id}`)}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors mt-1"
        >
          <Eye className="w-3 h-3" />
          View Details
        </button>
      </div>
    </div>
  );
};
