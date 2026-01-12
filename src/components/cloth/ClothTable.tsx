import React, { useState } from 'react';
import { Edit2, Trash2, Plus, Minus, Search, Filter } from 'lucide-react';
import { ClothStock } from '../../types/cloth';

interface ClothTableProps {
    data: ClothStock[];
    onEdit: (item: ClothStock) => void;
    onDelete: (item: ClothStock) => void;
    onAddQuantity: (item: ClothStock) => void;
    onReduceQuantity: (item: ClothStock) => void;
}

export const ClothTable: React.FC<ClothTableProps> = ({
    data,
    onEdit,
    onDelete,
    onAddQuantity,
    onReduceQuantity
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredData = data.filter(item => {
        const matchesSearch =
            item.color.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.design.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterType === 'All' || item.clothType === filterType;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Table Header Controls */}
            <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 items-center justify-between">
                <div className="relative flex-1 min-w-[200px] max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by color or design..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary-100 outline-none text-sm transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500" />
                    <select
                        className="bg-gray-50 border-none rounded-lg text-sm font-medium text-gray-700 py-2 pl-3 pr-8 focus:ring-2 focus:ring-primary-100 cursor-pointer outline-none"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Shirt">Shirt</option>
                        <option value="Pant">Pant</option>
                        <option value="Blazer">Blazer</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">S. No</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Color</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Design</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Quality</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Quantity</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredData.length > 0 ? (
                            filteredData.map((item, index) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                                    <td className="px-6 py-4 text-sm text-gray-500">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <span className="font-semibold text-gray-900">{item.color}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700">{item.design}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-medium">{item.quality}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{item.clothType}</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-bold ${item.quantity > 10 ? 'bg-green-100 text-green-800' :
                                            item.quantity > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {item.quantity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => onAddQuantity(item)}
                                                className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                                title="Add Quantity"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onReduceQuantity(item)}
                                                className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                title="Reduce Quantity"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <div className="w-px h-4 bg-gray-200 mx-1"></div>
                                            <button
                                                onClick={() => onEdit(item)}
                                                className="p-1.5 text-gray-400 hover:text-primary-600 transition-colors"
                                                title="Edit Details"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onDelete(item)}
                                                className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                                                title="Delete Item"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                                    No stock items found. Try adjusting your search or add new stock.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden flex-1 overflow-auto p-4 space-y-4 bg-gray-50">
                {filteredData.length > 0 ? (
                    filteredData.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-4">
                            {/* Header */}
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{item.color}</h3>
                                    <p className="text-gray-500 text-sm">{item.design}</p>
                                </div>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-bold ${item.quantity > 10 ? 'bg-green-100 text-green-800' :
                                        item.quantity > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                    {item.quantity} units
                                </span>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-2 text-sm">
                                <div className="bg-gray-50 p-2 rounded-lg">
                                    <span className="text-gray-400 text-xs block uppercase">Quality</span>
                                    <span className="font-medium text-gray-700">{item.quality}</span>
                                </div>
                                <div className="bg-gray-50 p-2 rounded-lg">
                                    <span className="text-gray-400 text-xs block uppercase">Type</span>
                                    <span className="font-medium text-gray-700">{item.clothType}</span>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-gray-100">
                                <button
                                    onClick={() => onAddQuantity(item)}
                                    className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 active:bg-green-200 transition-colors"
                                >
                                    <Plus className="w-5 h-5" />
                                    <span className="text-[10px] font-medium">Add</span>
                                </button>
                                <button
                                    onClick={() => onReduceQuantity(item)}
                                    className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 active:bg-red-200 transition-colors"
                                >
                                    <Minus className="w-5 h-5" />
                                    <span className="text-[10px] font-medium">Reduce</span>
                                </button>
                                <button
                                    onClick={() => onEdit(item)}
                                    className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors"
                                >
                                    <Edit2 className="w-5 h-5" />
                                    <span className="text-[10px] font-medium">Edit</span>
                                </button>
                                <button
                                    onClick={() => onDelete(item)}
                                    className="flex flex-col items-center justify-center gap-1 p-2 rounded-lg bg-gray-50 text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors"
                                >
                                    <Trash2 className="w-5 h-5" />
                                    <span className="text-[10px] font-medium">Delete</span>
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-gray-400">
                        No stock items found.
                    </div>
                )}
            </div>
        </div>
    );
};
