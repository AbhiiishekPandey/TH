import React from 'react';
import { CuttingCard } from './dashboard/CuttingCard';
import { ProcessingCard } from './dashboard/ProcessingCard';
import { FabricationCard } from './dashboard/FabricationCard';
import { FinishedGoodsCard } from './dashboard/FinishedGoodsCard';
import { OrdersCard } from './dashboard/OrdersCard';
/*
import {
  cuttingJobs,
  processingJobs,
  fabricationJobs,
  finishedGoods,
  orders
} from '../data/mockData';
*/

// Placeholder for API data
const cuttingJobs: any[] = [];
const processingJobs: any[] = [];
const fabricationJobs: any[] = [];
const finishedGoods: any[] = [];
const orders: any[] = [];

export const Dashboard: React.FC = () => {
  const [staffCount, setStaffCount] = React.useState<number>(0);

  React.useEffect(() => {
    fetch('/api/users/count')
      .then(res => res.json())
      .then(data => setStaffCount(data.count))
      .catch(err => console.error('Error fetching staff count:', err));
  }, []);

  return (
    <div className="p-4 space-y-4 max-w-[1600px] mx-auto">

      {/* Quick Stats Row - Super Compact */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Orders', value: orders.length, color: 'bg-blue-50 text-blue-600' },
          { label: 'Production', value: processingJobs.length, color: 'bg-orange-50 text-orange-600' },
          { label: 'Stock', value: finishedGoods.reduce((sum, g) => sum + g.totalQuantity, 0), color: 'bg-green-50 text-green-600' },
          { label: 'Staff', value: staffCount, color: 'bg-purple-50 text-purple-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 px-3 py-2 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[10px] text-gray-500 uppercase tracking-wide font-semibold">{stat.label}</p>
              <p className="text-lg font-bold text-gray-900 leading-none mt-0.5">{stat.value}</p>
            </div>
            <div className={`w-8 h-8 rounded flex items-center justify-center font-bold ${stat.color}`}>
              {stat.label[0]}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">


        {/* Production Column */}
        <div className="space-y-4 xl:col-span-1">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Production Line</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          {cuttingJobs.length > 0 ? (
            <CuttingCard job={cuttingJobs[0]} />
          ) : (
            <div className="p-4 text-xs text-center text-gray-500 bg-gray-50 rounded border border-gray-100 border-dashed">
              No active cutting jobs
            </div>
          )}
          {processingJobs.length > 0 ? (
            <ProcessingCard job={processingJobs[0]} />
          ) : (
            <div className="p-4 text-xs text-center text-gray-500 bg-gray-50 rounded border border-gray-100 border-dashed">
              No processing jobs
            </div>
          )}
        </div>

        {/* Vendors Column */}
        <div className="space-y-4 xl:col-span-1">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">External</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <FabricationCard jobs={fabricationJobs} />
        </div>

        {/* Inventory Column */}
        <div className="space-y-4 xl:col-span-1">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Warehouse</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <FinishedGoodsCard goods={finishedGoods} />
        </div>

        {/* Orders Column - Takes remaining space on large screens or full width */}
        <div className="space-y-4 xl:col-span-1">
          <div className="flex items-center gap-2 mb-1 px-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sales</span>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          <OrdersCard orders={orders} />
        </div>
      </div>
    </div>
  );
};
