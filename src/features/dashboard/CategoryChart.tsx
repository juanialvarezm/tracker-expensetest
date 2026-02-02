import React from 'react';
import { useSubscriptions } from '../../context/SubscriptionContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const CategoryChart: React.FC = () => {
    const { subscriptions } = useSubscriptions();

    const data = React.useMemo(() => {
        const acc: Record<string, number> = {};
        subscriptions
            .filter(s => s.status === 'active')
            .forEach(sub => {
                const monthlyCost = sub.frequency === 'monthly' ? sub.price : sub.price / 12;
                acc[sub.category] = (acc[sub.category] || 0) + monthlyCost;
            });

        return Object.entries(acc)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [subscriptions]);

    const COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f43f5e', '#f59e0b', '#06b6d4'];

    if (data.length === 0) return null;

    return (
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm h-80">
            <h3 className="text-lg font-semibold mb-4">Cost by Category (Monthly)</h3>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {data.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0)" />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: any) => [`€${Number(value).toFixed(2)}`, 'Cost']}
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};
