import { useState } from 'react';
import { Layout } from './layout/Layout';
import { DashboardMetrics } from './features/dashboard/DashboardMetrics';
import { CategoryChart } from './features/dashboard/CategoryChart';
import { AlertsWidget } from './features/alerts/AlertsWidget';
import { SubscriptionList } from './features/subscriptions/SubscriptionList';
import { AddSubscriptionModal } from './features/subscriptions/AddSubscriptionModal';

import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useKeyboardShortcuts({
    'Ctrl+n': () => setIsAddModalOpen(true),
  });

  return (
    <Layout onAddClick={() => setIsAddModalOpen(true)}>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-slate-400 mt-1">Manage your recurring payments and subscriptions.</p>
        </div>
        <div className="flex gap-3">
          {/* Filter placeholder */}
        </div>
      </header>

      <section>
        <DashboardMetrics />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CategoryChart />
        </div>
        <div>
          <AlertsWidget />
        </div>
      </section>

      <section>
        <SubscriptionList />
      </section>

      <AddSubscriptionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </Layout>
  )
}

export default App
