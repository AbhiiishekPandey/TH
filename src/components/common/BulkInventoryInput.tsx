import React from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface BulkInventoryInputProps {
    quantities: Record<string, number>;
    onChange: (newQuantities: Record<string, number>) => void;
    onAddSize?: (size: string) => void;
}

export const BulkInventoryInput: React.FC<BulkInventoryInputProps> = ({ quantities, onChange, onAddSize }) => {

    const handleMasterChange = (value: number) => {
        const newQuantities = { ...quantities };
        Object.keys(newQuantities).forEach(key => {
            newQuantities[key] = value;
        });
        onChange(newQuantities);
    };

    const handleIncrementAll = () => {
        const newQuantities = { ...quantities };
        Object.keys(newQuantities).forEach(key => {
            newQuantities[key] = (newQuantities[key] || 0) + 1;
        });
        onChange(newQuantities);
    };

    const handleDecrementAll = () => {
        const newQuantities = { ...quantities };
        Object.keys(newQuantities).forEach(key => {
            newQuantities[key] = Math.max(0, (newQuantities[key] || 0) - 1);
        });
        onChange(newQuantities);
    };

    const handleIndividualChange = (size: string, value: number) => {
        onChange({
            ...quantities,
            [size]: Math.max(0, value),
        });
    };

    const handleEnterKey = (e: React.KeyboardEvent<HTMLInputElement>, value: number) => {
        if (e.key === 'Enter') {
            handleMasterChange(value);
            (e.target as HTMLInputElement).blur();
        }
    };

    return (
        <div className="flex items-end gap-2 overflow-x-auto pb-2">
            {/* Master Control - "All" */}
            <div className="flex flex-col items-center gap-2 mr-2 border-r border-gray-200 pr-4">
                <span className="text-sm font-bold text-gray-700">All</span>
                <div className="relative">
                    <input
                        type="number"
                        min="0"
                        placeholder="-"
                        onChange={(e) => handleMasterChange(parseInt(e.target.value) || 0)}
                        className="w-16 h-10 text-center bg-gray-50 border border-gray-300 rounded-lg font-semibold focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    />
                    {/* Custom Spinners for Master Control ONLY */}
                    <div className="absolute right-0 top-0 bottom-0 flex flex-col border-l border-gray-300">
                        <button
                            onClick={handleIncrementAll}
                            className="flex-1 px-1 hover:bg-gray-200 text-gray-600 rounded-tr-lg"
                        >
                            <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                            onClick={handleDecrementAll}
                            className="flex-1 px-1 hover:bg-gray-200 text-gray-600 rounded-br-lg border-t border-gray-300"
                        >
                            <ChevronDown className="w-3 h-3" />
                        </button>
                    </div>
                </div>
            </div>

            {Object.entries(quantities).map(([size, qty], index) => (
                <div key={size} className="flex flex-col items-center gap-2">
                    <span className="text-xs font-medium text-gray-500">{size}</span>
                    <input
                        type="number"
                        min="0"
                        value={qty}
                        onKeyDown={(e) => {
                            // Allow first input to set all on Enter
                            if (index === 0) handleEnterKey(e, parseInt(e.currentTarget.value) || 0);
                        }}
                        onChange={(e) => handleIndividualChange(size, parseInt(e.target.value) || 0)}
                        className="w-16 h-10 text-center border border-gray-200 rounded-lg no-spinner focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            ))}

            {/* Add New Size Input */}
            {onAddSize && (
                <div className="flex flex-col items-center gap-2 ml-2">
                    <span className="text-xs font-medium text-transparent">Add</span>
                    <input
                        type="text"
                        placeholder="+"
                        className="w-16 h-10 text-center border border-dashed border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-200 text-sm"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                const val = e.currentTarget.value.trim();
                                if (val && onAddSize) {
                                    onAddSize(val);
                                    e.currentTarget.value = '';
                                }
                            }
                        }}
                        onBlur={(e) => {
                            const val = e.target.value.trim();
                            if (val && onAddSize) {
                                onAddSize(val);
                                e.target.value = '';
                            }
                        }}
                    />
                </div>
            )}
        </div>
    );
};
