import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useCuttingQueue } from '../context/CuttingQueueContext';

interface SizeRow {
	label: string;
	quantity: number;
}

export const CuttingQueueAddPage: React.FC = () => {
	const navigate = useNavigate();
	const { addItem } = useCuttingQueue();
	const [organization, setOrganization] = useState<string>('');
	const [dressName, setDressName] = useState<string>('');
	const [sizes, setSizes] = useState<SizeRow[]>([
		{ label: '30', quantity: 0 },
		{ label: '32', quantity: 0 },
		{ label: '34', quantity: 0 },
	]);

	const handleAddSizeRow = () => {
		setSizes((prev) => [...prev, { label: '', quantity: 0 }]);
	};

	const handleRemoveSizeRow = (index: number) => {
		setSizes((prev) => prev.filter((_, i) => i !== index));
	};

	const isValid = useMemo(() => {
		// Allow submission if at least one size has a positive quantity
		return sizes.some((s) => s.quantity > 0);
	}, [sizes]);

	const handleNext = () => {
		const id = `${Date.now()}`;
		addItem({
			id,
			organization: organization || undefined,
			dressName: dressName || undefined,
			title: (dressName || organization || `Cutting Job ${new Date().toLocaleString()}`),
			sizes: sizes
				.filter((s) => s.label.trim().length > 0)
				.map((s) => ({ size: s.label.trim(), quantity: Number(s.quantity) || 0 })),
		});
		navigate('/cutting/queue');
	};

	return (
		<div className="p-6 space-y-6">
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-3">
					<button onClick={() => navigate(-1)} className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center" aria-label="Back">
						<ArrowLeft className="w-5 h-5" />
					</button>
					<h2 className="text-xl font-semibold text-gray-900">Cutting • Add to Queue</h2>
				</div>
				<Link to="/" className="text-sm text-gray-500 hover:text-gray-700">Dashboard</Link>
			</div>

			<div className="card space-y-6">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div>
						<label className="block text-sm text-gray-600 mb-1">Organization</label>
						<input
							type="text"
							value={organization}
							onChange={(e) => setOrganization(e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
						/>
					</div>
					<div>
						<label className="block text-sm text-gray-600 mb-1">Dress Name</label>
						<input
							type="text"
							value={dressName}
							onChange={(e) => setDressName(e.target.value)}
							className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
						/>
					</div>
				</div>

				<div>
					<label className="block text-sm text-gray-600 mb-2">Size & Quantity</label>
					<div className="space-y-2">
						{sizes.map((row, index) => (
							<div key={index} className="grid grid-cols-12 gap-2">
								<input
									placeholder="Size"
									value={row.label}
									onChange={(e) => {
										const next = [...sizes];
										next[index] = { ...row, label: e.target.value };
										setSizes(next);
									}}
									className="col-span-5 md:col-span-3 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
								/>
								<input
									type="number"
									min={0}
									value={row.quantity}
									onChange={(e) => {
										const next = [...sizes];
										next[index] = { ...row, quantity: Number(e.target.value) };
										setSizes(next);
									}}
									className="col-span-5 md:col-span-3 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
								/>
								<button
									onClick={() => handleRemoveSizeRow(index)}
									className="col-span-2 md:col-span-2 w-full rounded-lg hover:bg-gray-100 flex items-center justify-center"
									aria-label="Remove row"
								>
									<Trash2 className="w-4 h-4 text-danger-600" />
								</button>
							</div>
						))}
						<button
							onClick={handleAddSizeRow}
							className="mt-2 border-2 border-dashed border-gray-300 rounded-lg h-10 w-full flex items-center justify-center hover:bg-gray-100"
						>
							<Plus className="w-4 h-4 text-gray-500" />
						</button>
					</div>
				</div>

				<div className="flex items-center justify-end">
					<button onClick={handleNext} disabled={!isValid} className={`btn-primary ${!isValid ? 'opacity-60 cursor-not-allowed' : ''}`}>Next</button>
				</div>
			</div>
		</div>
	);
};

export default CuttingQueueAddPage;


