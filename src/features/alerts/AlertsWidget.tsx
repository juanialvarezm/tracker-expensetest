import React from 'react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { CalendarClock, Copy } from 'lucide-react';
import { addDays, parseISO } from 'date-fns';

export const AlertsWidget: React.FC = () => {
    const { subscriptions } = useSubscriptions();

    // Upcoming Payments (Mock logic: Assuming monthly subs pay on same numeric day)
    // Real logic would be complex with dates. kept simple for "local-first MVP"
    const upcomingAlerts = subscriptions
        .filter(s => s.status === 'active')
        .map(sub => {
            // Estimate next date.
            // This logic is simplified.
            const start = parseISO(sub.startDate);
            const day = start.getDate();
            const today = new Date();
            let nextPayment = new Date(today.getFullYear(), today.getMonth(), day);
            if (nextPayment < today) {
                nextPayment = addDays(nextPayment, 30); // simplistic monthly jump
            }
            // If logic needed "check if within 30 days", basic monthly always is?
            // Let's refine: "Upcoming in next 7 days".
            const daysDiff = Math.ceil((nextPayment.getTime() - today.getTime()) / (1000 * 3600 * 24));
            return { ...sub, daysDiff };
        })
        .filter(s => s.daysDiff <= 7 && s.daysDiff >= 0);

    // Duplicates Logic
    const duplicates = subscriptions.filter((sub, index, self) =>
        index !== self.findIndex((t) => (
            t.name.toLowerCase() === sub.name.toLowerCase() && t.price === sub.price
        ))
    );

    if (upcomingAlerts.length === 0 && duplicates.length === 0) return null;

    return (
        <div className="space-y-4">
            {duplicates.length > 0 && (
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-start gap-3">
                    <Copy className="text-amber-500 shrink-0 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-amber-400 font-medium">Possible Duplicates</h4>
                        <p className="text-amber-500/80 text-sm mt-1">
                            {duplicates.map(d => d.name).join(', ')} seem to be duplicated.
                        </p>
                    </div>
                </div>
            )}

            {upcomingAlerts.length > 0 && (
                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                        <CalendarClock className="text-blue-400" size={20} />
                        <h4 className="text-blue-400 font-medium">Upcoming Payments (7d)</h4>
                    </div>
                    <ul className="space-y-2">
                        {upcomingAlerts.map(sub => (
                            <li key={sub.id} className="flex justify-between text-sm">
                                <span className="text-slate-300">{sub.name}</span>
                                <span className="text-slate-500">in {sub.daysDiff} days</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
