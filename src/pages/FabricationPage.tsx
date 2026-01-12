import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
// import { fabricationJobs } from '../data/mockData';
const fabricationJobs: any[] = [];

export const FabricationPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Fabrication • View</h2>
        </div>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
      </div>

      <div className="card">
        <div className="space-y-3">
          {fabricationJobs.map((job) => (
            <div key={job.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900 text-sm">{job.fabricator}</h4>
                <span className="text-xs text-gray-500">Given on - {job.givenDate}</span>
              </div>
              <p className="text-sm text-gray-600">{job.product}</p>
              {job.customer && <p className="text-xs text-gray-500 mt-1">({job.customer})</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FabricationPage;


