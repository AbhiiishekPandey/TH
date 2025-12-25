import React, { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { ClothStock, ClothType } from '../../types/cloth';

interface ClothFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: any) => Promise<boolean>;
    initialData?: ClothStock | null;
    mode: 'add' | 'edit';
}

const CLOTH_TYPES: ClothType[] = ['Shirt', 'Pant', 'Blazer', 'Other'];

export const ClothFormModal: React.FC<ClothFormModalProps> = ({ isOpen, onClose, onSubmit, initialData, mode }) => {
    const [formData, setFormData] = useState({
        color: '',
        design: '',
        quality: '',
        clothType: 'Shirt' as ClothType,
        quantity: 0
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData && mode === 'edit') {
            setFormData({
                color: initialData.color,
                design: initialData.design,
                quality: initialData.quality,
                clothType: initialData.clothType,
                quantity: initialData.quantity
            });
        } else {
            setFormData({
                color: '',
                design: '',
                quality: '',
                clothType: 'Shirt',
                quantity: 0
            });
        }
    }, [initialData, mode, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            setError('Failed to save details. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-xl animate-fade-in">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">
                        {mode === 'add' ? 'Add New Stock' : 'Edit Cloth Details'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                            value={formData.color}
                            onChange={e => setFormData({ ...formData, color: e.target.value })}
                            placeholder="e.g., Navy Blue"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Design</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                            value={formData.design}
                            onChange={e => setFormData({ ...formData, design: e.target.value })}
                            placeholder="e.g., Checkered"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Quality</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                value={formData.quality}
                                onChange={e => setFormData({ ...formData, quality: e.target.value })}
                                placeholder="e.g., Cotton"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select
                                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all appearance-none bg-white"
                                value={formData.clothType}
                                onChange={e => setFormData({ ...formData, clothType: e.target.value as ClothType })}
                            >
                                {CLOTH_TYPES.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {mode === 'add' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Initial Quantity</label>
                            <input
                                type="number"
                                min="0"
                                required
                                className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                value={formData.quantity}
                                onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                            />
                        </div>
                    )}

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-4 py-2 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            {mode === 'add' ? 'Create Stock' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
