import React from 'react';
import { Package, CheckCircle } from 'lucide-react';
import { FinishedGood } from '../../types';

interface FinishedGoodsCardProps {
  goods: FinishedGood[];
}

export const FinishedGoodsCard: React.FC<FinishedGoodsCardProps> = ({ goods }) => {
  const total = goods.reduce((sum, good) => sum + good.totalQuantity, 0);

  return (
    <div className="card-compact hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-50 rounded flex items-center justify-center">
            <Package className="w-3.5 h-3.5 text-green-600" />
          </div>
          <span className="font-semibold text-sm text-gray-900">Finished Goods</span>
        </div>
        <div className="flex items-center gap-1 bg-green-50 px-2 py-0.5 rounded border border-green-100">
          <CheckCircle className="w-3 h-3 text-green-600" />
          <span className="text-xs font-bold text-green-700">{total}</span>
        </div>
      </div>

      <div className="space-y-2">
        {goods.slice(0, 3).map((good) => (
          <div key={good.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0 layer-hover">
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-800">{good.product}</span>
              <span className="text-[10px] text-gray-500">{good.customer}</span>
            </div>
            <div className="flex gap-1">
              {good.sizes.slice(0, 3).map(s => (
                <span key={s.size} className="text-[10px] bg-gray-50 text-gray-600 px-1.5 rounded">{s.size}:{s.quantity}</span>
              ))}
              {good.sizes.length > 3 && <span className="text-[10px] text-gray-400">...</span>}
            </div>
          </div>
        ))}
        {goods.length > 3 && (
          <div className="text-center pt-1">
            <span className="text-[10px] text-gray-400 italic">
              + {goods.length - 3} more items
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
