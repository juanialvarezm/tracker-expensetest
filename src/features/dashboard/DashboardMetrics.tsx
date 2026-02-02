import React from 'react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { CreditCard, Calendar, TrendingUp } from 'lucide-react';
import clsx from 'clsx';

export const DashboardMetrics: React.FC = () => {
    const { subscriptions } = useSubscriptions();

    const activeSubs = subscriptions.filter(s => s.status === 'active');

    const monthlyTotal = activeSubs.reduce((acc, sub) => {
        return acc + (sub.frequency === 'monthly' ? sub.price : sub.price / 12);
    }, 0);

    const annualCommitted = activeSubs.reduce((acc, sub) => {
        return acc + (sub.frequency === 'annual' ? sub.price : sub.price * 12);
    }, 0);

    const maxExpense = activeSubs.length > 0
        ? activeSubs.reduce((max, sub) => sub.price > max.price ? sub : max, activeSubs[0])
        : null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MetricCard
                label="Monthly Cost"
                value={`€${monthlyTotal.toFixed(2)}`}
                subtext="Estimated monthly expense"
                icon={<CreditCard className="text-slate-100" />}
                color="bg-blue-600"
            />
            <MetricCard
                label="Annual Commitment"
                value={`€${annualCommitted.toFixed(2)}`}
                subtext="Total yearly projection"
                icon={<Calendar className="text-slate-100" />}
                color="bg-emerald-600"
            />
            <MetricCard
                label="Highest Expense"
                value={maxExpense ? `€${maxExpense.price}` : '€0.00'}
                subtext={maxExpense ? `${maxExpense.name} (${maxExpense.frequency})` : '-'}
                icon={<TrendingUp className="text-slate-100" />}
                color="bg-rose-600"
            />
        </div>
    );
};

const MetricCard = ({ label, value, subtext, icon, color }: { label: string, value: string, subtext: string, icon: React.ReactNode, color: string }) => (
    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm hover:border-slate-700 transition-all group">
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-slate-400 font-medium text-sm">{label}</p>
                <h3 className="text-3xl font-bold mt-1 group-hover:text-blue-400 transition-colors">{value}</h3>
            </div>
            <div className={clsx("w-12 h-12 rounded-xl flex items-center justify-center shadow-lg", color)}>
                {icon}
            </div>
        </div>
        <p className="text-slate-500 text-xs">{subtext}</p>
    </div>
);
