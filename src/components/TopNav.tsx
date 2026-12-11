import React from 'react';
import { ShoppingBasket } from 'lucide-react';

interface TopNavProps {
  subscriptionCount: number;
  onOpenDrawer: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ subscriptionCount, onOpenDrawer }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#D8DFD5] no-print">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#inicio"
          className="font-display text-xl font-semibold tracking-tight text-[#14221C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B6B45]"
        >
          Cosecha Justa
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#46574E]"
        >
          <a
            href="#canasta"
            className="hover:text-[#14221C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Armar Canasta
          </a>
          <a
            href="#trazabilidad"
            className="hover:text-[#14221C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Trazabilidad
          </a>
          <a
            href="#calculadora"
            className="hover:text-[#14221C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Calculadora
          </a>
          <a
            href="#simulador"
            className="hover:text-[#14221C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Simulador
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenDrawer}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1B6B45] hover:bg-[#155436] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45]"
        >
          <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {subscriptionCount > 0 ? `Mi Pedido (${subscriptionCount})` : 'Suscribir Canasta'}
          </span>
        </button>
      </div>
    </header>
  );
};
