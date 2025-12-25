import React, { useState } from 'react';
import { X, Plus, Minus, Loader2 } from 'lucide-react';
import { ClothStock } from '../../types/cloth';

interface QuantityModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (amount: number) => Promise<boolean>;
    item: ClothStock | null;
    mode: 'add' | 'reduce';
}

export const QuantityModal: React.FC<QuantityModalProps> = ({ isOpen, onClose, onConfirm, item, mode }) => {
    const [amount, setAmount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen || !item) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (amount <= 0) {
            setError('Amount must be greater than 0');
            return;
        }

        if (mode === 'reduce' && item.quantity - amount < 0) {
            setError(`Cannot reduce more than available quantity (${item.quantity})`);
            return;
        }

        setLoading(true);
        try {
            const adjustment = mode === 'add' ? amount : -amount;
            await onConfirm(adjustment);
            setAmount(0);
            onClose();
        } catch (err) {
            setError('Failed to update quantity');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl animate-fade-in">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <span className={`p-2 rounded-lg ${mode === 'add' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {mode === 'add' ? <Plus className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
                        </span>
                        {mode === 'add' ? 'Add Stock' : 'Reduce Stock'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                        <p className="text-sm text-gray-500 mb-4">
                            Updating stock for <span className="font-bold text-gray-900">{item.color} - {item.design}</span>
                        </p>
                        <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center mb-4">
                            <span className="text-sm font-medium text-gray-600">Current Quantity:</span>
                            <span className="text-xl font-bold text-primary-600">{item.quantity}</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {mode === 'add' ? 'Quantity to Add' : 'Quantity to Remove'}
                        </label>
                        <input
                            type="number"
                            min="1"
                            required
                            autoFocus
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-lg font-medium"
                            value={amount || ''}
                            onChange={e => setAmount(parseInt(e.target.value) || 0)}
                            placeholder="0"
                        />
                        {error && <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>}
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`flex-1 px-4 py-3 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2
                ${mode === 'add' ? 'bg-success hover:bg-green-600' : 'bg-danger hover:bg-red-600'}`}
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Confirm
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
