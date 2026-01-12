import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { useClothStock } from '../hooks/useClothStock';
import { ClothTable } from '../components/cloth/ClothTable';
import { ClothFormModal } from '../components/cloth/ClothFormModal';
import { QuantityModal } from '../components/cloth/QuantityModal';
import { ClothStock } from '../types/cloth';

export const ClothStockPage = () => {
    const {
        data: clothStock,
        loading,
        error,
        addCloth,
        updateCloth,
        deleteCloth,
        adjustQuantity
    } = useClothStock();


    // Modals state
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formMode, setFormMode] = useState<'add' | 'edit'>('add');
    const [selectedCloth, setSelectedCloth] = useState<ClothStock | null>(null);

    const [isQuantityOpen, setIsQuantityOpen] = useState(false);
    const [quantityMode, setQuantityMode] = useState<'add' | 'reduce'>('add');

    const handleAddClick = () => {
        setFormMode('add');
        setSelectedCloth(null);
        setIsFormOpen(true);
    };

    const handleEditClick = (cloth: ClothStock) => {
        setFormMode('edit');
        setSelectedCloth(cloth);
        setIsFormOpen(true);
    };

    const handleDeleteClick = async (cloth: ClothStock) => {
        if (window.confirm(`Are you sure you want to delete ${cloth.color} - ${cloth.design}?`)) {
            await deleteCloth(cloth.id);
        }
    };

    const handleAddQuantityClick = (cloth: ClothStock) => {
        setQuantityMode('add');
        setSelectedCloth(cloth);
        setIsQuantityOpen(true);
    };

    const handleReduceQuantityClick = (cloth: ClothStock) => {
        setQuantityMode('reduce');
        setSelectedCloth(cloth);
        setIsQuantityOpen(true);
    };

    // Form submission handlers
    const handleFormSubmit = async (data: any) => {
        if (formMode === 'add') {
            await addCloth(data);
        } else if (selectedCloth) {
            await updateCloth(selectedCloth.id, data);
        }
        return true;
    };

    const handleQuantityConfirm = async (amount: number) => {
        if (selectedCloth) {
            await adjustQuantity(selectedCloth.id, amount);
        }
        return true;
    };

    if (loading) return <p className="p-6 text-gray-500">Loading...</p>;
    if (error) return <p className="p-6 text-red-500">{error}</p>;
    // Keep header so user can still Add Stock even if empty
    if (!clothStock.length) {
        return (
            <div className="p-6 h-full flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Cloth Stock Register</h1>
                        <p className="text-gray-500 mt-1">Manage your inventory, designs, and quantities.</p>
                    </div>
                    <button onClick={handleAddClick} className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Add New Stock
                    </button>
                </div>
                <div className="flex-1 flex items-center justify-center text-gray-400">
                    <p>No cloth stock available</p>
                </div>
                <ClothFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    onSubmit={handleFormSubmit}
                    initialData={selectedCloth}
                    mode={formMode}
                />
            </div>
        );
    }

    return (
        <div className="p-6 h-full flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Cloth Stock Register</h1>
                    <p className="text-gray-500 mt-1">Manage your inventory, designs, and quantities.</p>
                </div>

                <button
                    onClick={handleAddClick}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Add New Stock
                </button>
            </div>

            <div className="flex-1 min-h-0">
                <ClothTable
                    data={clothStock}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                    onAddQuantity={handleAddQuantityClick}
                    onReduceQuantity={handleReduceQuantityClick}
                />
            </div>

            <ClothFormModal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={selectedCloth}
                mode={formMode}
            />

            <QuantityModal
                isOpen={isQuantityOpen}
                onClose={() => setIsQuantityOpen(false)}
                onConfirm={handleQuantityConfirm}
                item={selectedCloth}
                mode={quantityMode}
            />
        </div>
    );
};
