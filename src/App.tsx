/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { DynamicStoryReel } from './components/DynamicStoryReel';
import { BasketConfigurator, ConfiguredSubscription } from './components/BasketConfigurator';
import { TraceabilityWalkthrough } from './components/TraceabilityWalkthrough';
import { ImpactCalculator } from './components/ImpactCalculator';
import { TribunalSimulator } from './components/TribunalSimulator';
import { SavedOrder, SubscriptionDrawer } from './components/SubscriptionDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'cosecha_justa_demo_orders_v1';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draftConfig, setDraftConfig] = useState<ConfiguredSubscription | null>(null);
  const [savedOrders, setSavedOrders] = useState<SavedOrder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedOrder[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedOrders));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedOrders]);

  const handleStartOrder = () => {
    const el = document.getElementById('canasta');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddSubscription = (config: ConfiguredSubscription) => {
    setDraftConfig(config);
    setDrawerOpen(true);
  };

  const handleConfirmOrder = (order: SavedOrder) => {
    setSavedOrders((prev) => [order, ...prev]);
  };

  const handleRemoveOrder = (orderCode: string) => {
    setSavedOrders((prev) => prev.filter((o) => o.orderCode !== orderCode));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14221C]">
      <TopNav
        subscriptionCount={savedOrders.length}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onStartOrder={handleStartOrder} />
        <DynamicStoryReel />
        <BasketConfigurator onAddSubscription={handleAddSubscription} />
        <TraceabilityWalkthrough />
        <ImpactCalculator />
        <TribunalSimulator />
      </main>

      <Footer />

      <SubscriptionDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        draftConfig={draftConfig}
        savedOrders={savedOrders}
        onConfirmOrder={handleConfirmOrder}
        onRemoveOrder={handleRemoveOrder}
      />
    </div>
  );
}
