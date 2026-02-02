import React, { useState } from 'react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { X } from 'lucide-react';
import type { Subscription } from '../../types';

interface AddSubscriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const AddSubscriptionModal: React.FC<AddSubscriptionModalProps> = ({ isOpen, onClose }) => {
    const { addSubscription } = useSubscriptions();
    const [formData, setFormData] = useState<Partial<Subscription>>({
        name: '',
        price: 0,
        frequency: 'monthly',
        category: 'Entertainment',
        startDate: new Date().toISOString().split('T')[0],
        status: 'active'
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.name && formData.price) {
            addSubscription({
                name: formData.name,
                price: Number(formData.price),
                currency: 'EUR',
                frequency: formData.frequency as 'monthly' | 'annual',
                category: formData.category || 'Other',
                startDate: formData.startDate || new Date().toISOString(),
                status: 'active'
            });
            onClose();
            // Reset form slightly or keep last used? Reset is better.
            setFormData({ ...formData, name: '', price: 0 });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-6 border-b border-slate-800">
                    <h2 className="text-xl font-semibold text-white">Add Subscription</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                        <input
                            autoFocus
                            type="text"
                            required
                            className="w-full bg-slate-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500"
                            placeholder="Netflix, Spotify..."
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Price (EUR)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                className="w-full bg-slate-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500"
                                placeholder="0.00"
                                value={formData.price || ''}
                                onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Frequency</label>
                            <select
                                className="w-full bg-slate-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500"
                                value={formData.frequency}
                                onChange={e => setFormData({ ...formData, frequency: e.target.value as any })}
                            >
                                <option value="monthly">Monthly</option>
                                <option value="annual">Annual</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Category</label>
                            <select
                                className="w-full bg-slate-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="Entertainment">Entertainment</option>
                                <option value="Utilities">Utilities</option>
                                <option value="Work">Work</option>
                                <option value="Personal">Personal</option>
                                <option value="Software">Software</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Start Date</label>
                            <input
                                type="date"
                                required
                                className="w-full bg-slate-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-blue-500 [color-scheme:dark]"
                                value={formData.startDate}
                                onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl font-medium text-slate-400 hover:bg-slate-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-medium text-white shadow-lg shadow-blue-500/20 transition-all active:scale-95"
                        >
                            Add Subscription
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
