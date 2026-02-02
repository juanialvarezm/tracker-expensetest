import React from 'react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { Trash2, ExternalLink } from 'lucide-react';
import clsx from 'clsx';
import { format, parseISO } from 'date-fns';

export const SubscriptionList: React.FC = () => {
    const { subscriptions, deleteSubscription, toggleStatus } = useSubscriptions();

    const handleDelete = (id: string, name: string) => {
        // In a real app we'd use a nice modal, for strict "single page speed" we might use native confirm or custom modal.
        // Using native confirm for speed as requested "rapida", but plan said "Del to delete (with confirmation)".
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            deleteSubscription(id);
        }
    };

    if (subscriptions.length === 0) {
        return (
            <div className="text-center py-20 text-slate-500 bg-slate-900/30 rounded-2xl border border-slate-800/50 border-dashed">
                <p>No subscriptions yet. Press 'Add New' to start tracking.</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden backdrop-blur-sm">
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-lg font-semibold">Your Subscriptions</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-slate-400 text-sm border-b border-slate-800/50">
                            <th className="p-4 font-medium pl-6">Name</th>
                            <th className="p-4 font-medium">Cost</th>
                            <th className="p-4 font-medium">Frequency</th>
                            <th className="p-4 font-medium">Next Payment</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium text-right pr-6">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                        {subscriptions.map((sub) => (
                            <tr key={sub.id} className="group hover:bg-slate-800/30 transition-colors">
                                <td className="p-4 pl-6">
                                    <div className="flex items-center gap-3">
                                        <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                                            generateColor(sub.category))}>
                                            {sub.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-medium text-slate-200">{sub.name}</div>
                                            <div className="text-xs text-slate-500">{sub.category}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4 font-medium">€{sub.price}</td>
                                <td className="p-4 text-slate-400 capitalize">{sub.frequency}</td>
                                <td className="p-4 text-slate-400">
                                    {sub.startDate ? format(parseISO(sub.startDate), 'MMM d, yyyy') : '-'}
                                    {/* Todo: Calculate actual next payment based on frequency */}
                                </td>
                                <td className="p-4">
                                    <button
                                        onClick={() => toggleStatus(sub.id)}
                                        className={clsx(
                                            "px-3 py-1 rounded-full text-xs font-medium border transition-colors",
                                            sub.status === 'active'
                                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                                                : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                                        )}
                                    >
                                        {sub.status}
                                    </button>
                                </td>
                                <td className="p-4 text-right pr-6">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
                                            <ExternalLink size={16} /> {/* Placeholder for Edit */}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(sub.id, sub.name)}
                                            className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const colors = [
    'bg-blue-600', 'bg-purple-600', 'bg-emerald-600', 'bg-rose-600', 'bg-amber-600', 'bg-cyan-600'
];

function generateColor(str: string) {
    // Simple deterministic color hash
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % colors.length;
    return colors[index];
}
