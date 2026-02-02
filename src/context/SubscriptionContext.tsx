import React, { createContext, useContext, type ReactNode } from 'react';
import type { Subscription } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface SubscriptionContextType {
    subscriptions: Subscription[];
    addSubscription: (subscription: Omit<Subscription, 'id'>) => void;
    updateSubscription: (id: string, updates: Partial<Subscription>) => void;
    deleteSubscription: (id: string) => void;
    toggleStatus: (id: string) => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [subscriptions, setSubscriptions] = useLocalStorage<Subscription[]>('subscriptions', []);

    const addSubscription = (newSub: Omit<Subscription, 'id'>) => {
        const subscription: Subscription = {
            ...newSub,
            id: crypto.randomUUID(),
        };
        setSubscriptions([...subscriptions, subscription]);
    };

    const updateSubscription = (id: string, updates: Partial<Subscription>) => {
        setSubscriptions(prev =>
            prev.map(sub => sub.id === id ? { ...sub, ...updates } : sub)
        );
    };

    const deleteSubscription = (id: string) => {
        setSubscriptions(prev => prev.filter(sub => sub.id !== id));
    };

    const toggleStatus = (id: string) => {
        setSubscriptions(prev =>
            prev.map(sub =>
                sub.id === id ? { ...sub, status: sub.status === 'active' ? 'inactive' : 'active' } : sub
            )
        );
    };

    return (
        <SubscriptionContext.Provider value={{ subscriptions, addSubscription, updateSubscription, deleteSubscription, toggleStatus }}>
            {children}
        </SubscriptionContext.Provider>
    );
};

export const useSubscriptions = () => {
    const context = useContext(SubscriptionContext);
    if (context === undefined) {
        throw new Error('useSubscriptions must be used within a SubscriptionProvider');
    }
    return context;
};
