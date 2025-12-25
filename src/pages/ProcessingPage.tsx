import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { processingJobs } from '../data/mockData';

type ProcessingRow = {
  id: string;
  serialNo: string;
  orgOrDressName: string;
  sizes: { size: string; quantity: number }[];
  dateGiven: string; // ISO for easy sorting
};

type DeliveredRow = ProcessingRow & {
  dateReceived: string; // ISO
};

export const ProcessingPage: React.FC = () => {
  // id is not required for the list view, but kept for URL compatibility
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const initialProcessing: ProcessingRow[] = useMemo(
    () =>
      processingJobs
        .map((j, idx) => ({
          id: j.id,
          serialNo: j.orderNumber || String(idx + 1),
          orgOrDressName: `${j.product}${j.customer ? ` - ${j.customer}` : ''}`,
          sizes: j.sizes,
          // Use a stable ISO string so we can sort earliest first
          dateGiven: '2024-07-21',
        }))
        // Earliest first
        .sort((a, b) => a.dateGiven.localeCompare(b.dateGiven)),
    []
  );

  const [processing, setProcessing] = useState<ProcessingRow[]>(initialProcessing);
  const [delivered, setDelivered] = useState<DeliveredRow[]>([]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const selectedIds = useMemo(() => Object.keys(selected).filter((id) => selected[id]), [selected]);

  const handleToggle = (rowId: string) => {
    setSelected((prev) => ({ ...prev, [rowId]: !prev[rowId] }));
  };

  const handleDeliverSelected = () => {
    if (selectedIds.length === 0) return;
    const nowIso = new Date().toISOString().slice(0, 10);

    const toDeliver = processing.filter((p) => selectedIds.includes(p.id));
    const remaining = processing.filter((p) => !selectedIds.includes(p.id));

    setProcessing(remaining);
    setDelivered((prev) =>
      [...prev, ...toDeliver.map((p) => ({ ...p, dateReceived: nowIso }))]
        // Sort by earliest received
        .sort((a, b) => (a.dateReceived || '').localeCompare(b.dateReceived || ''))
    );
    setSelected({});
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900">Processing • View</h2>
        </div>
        <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
      </div>

      <div className="card">
        {/* Processing list */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Processing (only stage)</h3>
            <span className="text-xs text-gray-500">Sorted by date given (earliest)</span>
          </div>

          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-9">
              <div className="grid grid-cols-12 text-xs font-medium text-gray-500 mb-2">
                <div className="col-span-2">S. no</div>
                <div className="col-span-4">Org / Dress name</div>
                <div className="col-span-3">Size & quantity</div>
                <div className="col-span-3">Date given</div>
              </div>

              <div className="divide-y divide-gray-200 rounded-lg bg-gray-50">
                {processing.map((row) => (
                  <div key={row.id} className="grid grid-cols-12 items-center p-2">
                    <div className="col-span-2 text-sm text-gray-900">{row.serialNo}</div>
                    <div className="col-span-4 text-sm text-gray-900 truncate">{row.orgOrDressName}</div>
                    <div className="col-span-3 text-xs text-gray-700">
                      <div className="flex flex-wrap gap-2">
                        {row.sizes.map((s) => (
                          <span key={s.size} className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded px-2 py-0.5">
                            <span className="text-gray-500">{s.size}</span>
                            <span className="font-semibold text-gray-900">{s.quantity}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="col-span-3 text-sm text-gray-900">{row.dateGiven}</div>
                    <div className="col-span-12 mt-2">
                      <label className="inline-flex items-center gap-2 text-xs text-gray-700">
                        <input type="checkbox" className="rounded" checked={!!selected[row.id]} onChange={() => handleToggle(row.id)} />
                        Select
                      </label>
                    </div>
                  </div>
                ))}
                {processing.length === 0 && (
                  <div className="p-4 text-sm text-gray-500">No items in processing.</div>
                )}
              </div>
            </div>

            {/* Selection panel */}
            <div className="col-span-3">
              <div className="bg-gray-50 rounded-lg p-3 h-full flex flex-col">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Selection</h4>
                <div className="flex-1 space-y-2 overflow-auto">
                  {selectedIds.map((sid, idx) => (
                    <div key={sid} className="text-sm text-gray-900">{idx + 1}. {processing.find((p) => p.id === sid)?.serialNo}</div>
                  ))}
                  {selectedIds.length === 0 && (
                    <div className="text-sm text-gray-500">Nothing selected</div>
                  )}
                </div>
                <button onClick={handleDeliverSelected} className="btn-success mt-3">Delivered</button>
              </div>
            </div>
          </div>
        </div>

        {/* Delivered list */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Delivered (only stage)</h3>
            <span className="text-xs text-gray-500">Sorted by date delivered (earliest)</span>
          </div>

          <div className="grid grid-cols-12 text-xs font-medium text-gray-500 mb-2">
            <div className="col-span-2">S. no</div>
            <div className="col-span-3">Org / Dress name</div>
            <div className="col-span-3">Size & quantity</div>
            <div className="col-span-2">Date given</div>
            <div className="col-span-2">Date received</div>
          </div>

          <div className="divide-y divide-gray-200 rounded-lg bg-gray-50">
            {delivered.map((row) => (
              <div key={row.id} className="grid grid-cols-12 items-center p-2">
                <div className="col-span-2 text-sm text-gray-900">{row.serialNo}</div>
                <div className="col-span-3 text-sm text-gray-900 truncate">{row.orgOrDressName}</div>
                <div className="col-span-3 text-xs text-gray-700">
                  <div className="flex flex-wrap gap-2">
                    {row.sizes.map((s) => (
                      <span key={s.size} className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded px-2 py-0.5">
                        <span className="text-gray-500">{s.size}</span>
                        <span className="font-semibold text-gray-900">{s.quantity}</span>
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-span-2 text-sm text-gray-900">{row.dateGiven}</div>
                <div className="col-span-2 text-sm text-gray-900">{row.dateReceived}</div>
              </div>
            ))}
            {delivered.length === 0 && (
              <div className="p-4 text-sm text-gray-500">No delivered items yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingPage;


