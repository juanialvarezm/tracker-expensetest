export type Currency = 'EUR';
export type PaymentFrequency = 'monthly' | 'annual';
export type SubscriptionStatus = 'active' | 'inactive';

export interface Subscription {
    id: string;
    name: string;
    price: number;
    currency: Currency;
    frequency: PaymentFrequency;
    category: string;
    startDate: string; // ISO string
    status: SubscriptionStatus;
}
