import React, { useState } from 'react';
import { Factory, AlertTriangle, Truck, ChevronDown, Eye } from 'lucide-react';
import { FabricationJob } from '../../types';
import { useNavigate } from 'react-router-dom';

interface FabricationCardProps {
  jobs: FabricationJob[];
}

export const FabricationCard: React.FC<FabricationCardProps> = ({ jobs }) => {
  const navigate = useNavigate();
  const [selectedFabricator, setSelectedFabricator] = useState<string>('All');
  const fabricators = ['All', ...Array.from(new Set(jobs.map(job => job.fabricator)))];

  const filteredJobs = selectedFabricator === 'All'
    ? jobs
    : jobs.filter(job => job.fabricator === selectedFabricator);

  return (
    <div className="card-compact hover:shadow-md transition-shadow h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-50 rounded flex items-center justify-center">
            <Factory className="w-3.5 h-3.5 text-purple-600" />
          </div>
          <span className="font-semibold text-sm text-gray-900">Fabrication</span>
        </div>
        <div className="relative">
          <select
            value={selectedFabricator}
            onChange={(e) => setSelectedFabricator(e.target.value)}
            className="appearance-none bg-gray-50 border border-gray-200 text-xs rounded pl-2 pr-6 py-1 focus:outline-none focus:ring-1 focus:ring-purple-500 text-gray-600 font-medium"
          >
            {fabricators.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
          <ChevronDown className="w-3 h-3 text-gray-400 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="space-y-2 flex-grow overflow-y-auto max-h-[200px] no-scrollbar pr-1">
        {filteredJobs.slice(0, 3).map((job) => (
          <div key={job.id} className="bg-gray-50 rounded p-2 border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-xs text-gray-800">{job.fabricator}</span>
              <span className="text-[10px] text-gray-400">{job.givenDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-600 truncate max-w-[120px]">{job.product}</span>
              <button onClick={() => navigate('/fabrication')} className="text-purple-600 hover:text-purple-700">
                <Eye className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
        {filteredJobs.length > 3 && (
          <div className="text-center pt-1">
            <button onClick={() => navigate('/fabrication')} className="text-[10px] text-gray-500 hover:text-purple-600 font-medium">
              + {filteredJobs.length - 3} more
            </button>
          </div>
        )}
      </div>
      <div className="mt-auto pt-2 flex gap-2">
        <button className="flex-1 py-1 text-[10px] font-medium bg-red-50 text-red-600 rounded border border-red-100 hover:bg-red-100 flex items-center justify-center gap-1">
          <AlertTriangle className="w-3 h-3" /> Issue
        </button>
        <button className="flex-1 py-1 text-[10px] font-medium bg-green-50 text-green-600 rounded border border-green-100 hover:bg-green-100 flex items-center justify-center gap-1">
          <Truck className="w-3 h-3" /> Delivery
        </button>
      </div>
    </div>
  );
};
