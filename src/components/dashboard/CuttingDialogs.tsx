import React, { useMemo, useState } from 'react';
import { X, Plus, Play, Trash2 } from 'lucide-react';
import { CuttingJob } from '../../types';

interface BaseDialogProps {
  open: boolean;
  onClose: () => void;
}

interface CuttingProcessDialogProps extends BaseDialogProps {
  job: CuttingJob;
}

interface CuttingQueueDialogProps extends BaseDialogProps {
  job: CuttingJob;
}

const Overlay: React.FC<{ children: React.ReactNode }>
  = ({ children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div className="absolute inset-0 bg-black/50" />
    <div className="relative z-10 w-full max-w-2xl mx-4">
      {children}
    </div>
  </div>
);

export const CuttingProcessDialog: React.FC<CuttingProcessDialogProps> = ({ open, onClose, job }) => {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    () => job.sizes.reduce((acc, s) => ({ ...acc, [s.size]: s.quantity }), {} as Record<string, number>)
  );

  const totalQuantity = useMemo(
    () => Object.values(quantities).reduce((sum, v) => sum + (Number.isFinite(v) ? v : 0), 0),
    [quantities]
  );

  if (!open) return null;

  return (
    <Overlay>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">View Process</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600">{job.product}</p>
            <p className="text-xs text-gray-500">Fabric: {job.fabric}</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {Object.entries(quantities).map(([size, qty]) => (
                <div key={size} className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Size {size}</div>
                  <input
                    type="number"
                    value={qty}
                    min={0}
                    onChange={(e) => setQuantities((prev) => ({ ...prev, [size]: Number(e.target.value) }))}
                    className="w-full border border-gray-200 rounded-lg px-2 py-1 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary-200"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  const next = String(
                    Math.max(0, ...Object.keys(quantities).map((s) => parseInt(s, 10)).filter((n) => !Number.isNaN(n))) + 2
                  );
                  setQuantities((prev) => ({ ...prev, [next]: 0 }));
                }}
                className="border-2 border-dashed border-gray-300 rounded-lg h-[58px] flex items-center justify-center hover:bg-gray-100"
                aria-label="Add size"
              >
                <Plus className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Total Quantity: <span className="font-semibold text-gray-900">{totalQuantity}</span></span>
            <div className="flex gap-2">
              <button className="btn-success">Complete Process</button>
              <button className="btn-secondary">Move to Queue</button>
            </div>
          </div>
        </div>
      </div>
    </Overlay>
  );
};

export const CuttingQueueDialog: React.FC<CuttingQueueDialogProps> = ({ open, onClose, job }) => {
  if (!open) return null;

  const items = [
    { id: '1', title: job.product, sizes: job.sizes.map((s) => `${s.size}:${s.quantity}`).join('  ') },
    { id: '2', title: 'White Cotton', sizes: '24 26 28 30' },
  ];

  return (
    <Overlay>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Cutting Queue</h3>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg divide-y divide-gray-200">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.title}</p>
                <p className="text-xs text-gray-500">{item.sizes}</p>
              </div>
              <div className="flex items-center gap-1">
                <button className="btn-secondary px-3 py-1 flex items-center gap-1 text-xs">
                  <Play className="w-3 h-3" />
                  Move to Process
                </button>
                <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Remove">
                  <Trash2 className="w-4 h-4 text-danger-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Overlay>
  );
};

export default CuttingProcessDialog;


