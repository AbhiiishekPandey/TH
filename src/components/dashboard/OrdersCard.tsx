import React from 'react';
import { ShoppingCart, Calendar, Plus, Truck } from 'lucide-react';
import { Order } from '../../types';

interface OrdersCardProps {
  orders: Order[];
}

export const OrdersCard: React.FC<OrdersCardProps> = ({ orders }) => {
  return (
    <div className="card-compact hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-50 rounded flex items-center justify-center">
            <ShoppingCart className="w-3.5 h-3.5 text-indigo-600" />
          </div>
          <span className="font-semibold text-sm text-gray-900">Active Orders</span>
        </div>
        <button className="w-6 h-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded flex items-center justify-center transition-colors shadow-sm">
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] text-gray-400 border-b border-gray-100">
              <th className="font-medium py-1 pl-1">ID</th>
              <th className="font-medium py-1">Customer</th>
              <th className="font-medium py-1">Delivery</th>
              <th className="font-medium py-1 text-right pr-1">Status</th>
            </tr>
          </thead>
          <tbody className="text-xs">
            {orders.slice(0, 5).map((order) => (
              <tr key={order.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors group">
                <td className="py-2 pl-1 font-medium text-gray-900 w-[60px]">{order.orderNumber}</td>
                <td className="py-2 text-gray-600 max-w-[100px] truncate" title={order.customerName}>
                  {order.customerName}
                </td>
                <td className="py-2 text-gray-500 whitespace-nowrap">{order.deliveryDate}</td>
                <td className="py-2 text-right pr-1">
                  <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium capitalize border ${order.status === 'processing' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                      order.status === 'completed' ? 'bg-green-50 text-green-700 border-green-100' :
                        order.status === 'delivered' ? 'bg-gray-100 text-gray-600 border-gray-200' :
                          'bg-orange-50 text-orange-700 border-orange-100'
                    }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length > 5 && (
          <div className="text-center pt-2 border-t border-gray-50 mt-1">
            <button className="text-[10px] text-gray-500 hover:text-indigo-600 font-medium w-full">
              View All Orders (+{orders.length - 5})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
