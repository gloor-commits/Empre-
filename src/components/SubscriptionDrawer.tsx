import React, { useState } from 'react';
import { X, CheckCircle2, Trash2 } from 'lucide-react';
import { ConfiguredSubscription } from './BasketConfigurator';

export interface SavedOrder {
  orderCode: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: string;
  config: ConfiguredSubscription;
}

interface SubscriptionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  draftConfig: ConfiguredSubscription | null;
  savedOrders: SavedOrder[];
  onConfirmOrder: (order: SavedOrder) => void;
  onRemoveOrder: (orderCode: string) => void;
}

export const SubscriptionDrawer: React.FC<SubscriptionDrawerProps> = ({
  isOpen,
  onClose,
  draftConfig,
  savedOrders,
  onConfirmOrder,
  onRemoveOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tarjeta / Débito recurrente');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [justConfirmed, setJustConfirmed] = useState<SavedOrder | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftConfig) return;

    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanAddress = address.trim();

    if (cleanName.length < 3) {
      setErrorMsg('Ingresa tu nombre completo para registrar la solicitud.');
      return;
    }
    if (!/^[0-9+\s-]{7,15}$/.test(cleanPhone)) {
      setErrorMsg('Ingresa un número de teléfono o WhatsApp válido (7 a 15 dígitos).');
      return;
    }
    if (cleanAddress.length < 6) {
      setErrorMsg('Ingresa la dirección de entrega en Quito (calle principal y referencia).');
      return;
    }

    setErrorMsg(null);
    const newOrder: SavedOrder = {
      orderCode: `CJ-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('es-EC', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      customerName: cleanName,
      phone: cleanPhone,
      address: cleanAddress,
      paymentMethod,
      config: draftConfig,
    };

    onConfirmOrder(newOrder);
    setJustConfirmed(newOrder);
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#14221C]/40 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Reserva de suscripción Cosecha Justa"
    >
      <div className="w-full max-w-lg bg-white h-full overflow-y-auto border-l border-[#D8DFD5] flex flex-col">
        <div className="px-6 py-5 border-b border-[#E4E8E2] flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#14221C]">
              Reserva de suscripción
            </h2>
            <p className="text-xs text-[#46574E]">
              Simulación de alta de cliente y trazabilidad de pedido
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setJustConfirmed(null);
              onClose();
            }}
            aria-label="Cerrar panel de suscripción"
            className="p-2 text-[#46574E] hover:text-[#14221C] hover:bg-[#F2F4F1] rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1">
          {justConfirmed && (
            <div className="p-4 rounded-xl bg-[#1B6B45]/[0.07] border border-[#1B6B45]/30">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#1B6B45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#14221C]">
                    Suscripción #{justConfirmed.orderCode} confirmada
                  </p>
                  <p className="mt-1 text-xs text-[#2D3B33] leading-relaxed">
                    Tu orden entra al lote de acopio del martes en Cotopaxi y se entrega en{' '}
                    <span className="font-medium">{justConfirmed.config.window}</span>. Pago directo
                    asignado al productor:{' '}
                    <span className="font-mono font-semibold text-[#1B6B45]">
                      $
                      {(
                        justConfirmed.config.plan.farmerPayment * justConfirmed.config.quantity
                      ).toFixed(2)}
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {draftConfig ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E4E8E2]">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#14221C]">
                    {draftConfig.plan.name} × {draftConfig.quantity}
                  </h3>
                  <span className="font-mono text-base font-semibold text-[#14221C] tabular-nums">
                    ${(draftConfig.plan.price * draftConfig.quantity).toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#46574E]">
                  {draftConfig.frequency} · {draftConfig.commitment} · {draftConfig.window}
                </p>
                <p className="mt-1 text-xs text-[#64756B]">{draftConfig.zone}</p>
                <p className="mt-2 text-xs text-[#2D3B33]">
                  Productos ({draftConfig.selectedItems.length}):{' '}
                  {draftConfig.selectedItems.map((i) => i.name).join(', ')}.
                </p>
              </div>

              <div>
                <label
                  htmlFor="sub-name"
                  className="block text-xs font-medium text-[#46574E] mb-1"
                >
                  Nombre y apellido del titular
                </label>
                <input
                  id="sub-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. María Fernanda Torres"
                  className="w-full px-3 py-2.5 text-sm border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                />
              </div>

              <div>
                <label
                  htmlFor="sub-phone"
                  className="block text-xs font-medium text-[#46574E] mb-1"
                >
                  Teléfono / WhatsApp de coordinación
                </label>
                <input
                  id="sub-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ej. 099 412 8830"
                  className="w-full px-3 py-2.5 text-sm border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                />
              </div>

              <div>
                <label
                  htmlFor="sub-address"
                  className="block text-xs font-medium text-[#46574E] mb-1"
                >
                  Dirección exacta en Quito
                </label>
                <input
                  id="sub-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ej. Av. República del Salvador N35-120 y Portugal"
                  className="w-full px-3 py-2.5 text-sm border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                />
              </div>

              <div>
                <label
                  htmlFor="sub-payment"
                  className="block text-xs font-medium text-[#46574E] mb-1"
                >
                  Medio de pago digital anticipado (comisión 2.5%)
                </label>
                <select
                  id="sub-payment"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                >
                  <option value="Tarjeta / Débito recurrente">Tarjeta / Débito recurrente</option>
                  <option value="Transferencia / DeUna">Transferencia / DeUna</option>
                  <option value="Convenio Corporativo">Convenio Corporativo (Nómina)</option>
                </select>
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#B8332A]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#1B6B45] hover:bg-[#155436] rounded-lg transition-colors cursor-pointer"
              >
                Confirmar pedido de demostración
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E4E8E2] text-sm text-[#46574E]">
              Configura una canasta en la sección <strong>Armar Canasta</strong> para iniciar una
              solicitud de suscripción.
            </div>
          )}

          {/* Saved Orders History */}
          <div className="pt-4 border-t border-[#E4E8E2]">
            <h3 className="text-sm font-semibold text-[#14221C]">
              Solicitudes registradas en esta sesión ({savedOrders.length})
            </h3>
            {savedOrders.length === 0 ? (
              <p className="mt-2 text-xs text-[#64756B]">
                Aún no has confirmado suscripciones de prueba.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {savedOrders.map((order) => (
                  <li
                    key={order.orderCode}
                    className="p-3.5 rounded-lg border border-[#E4E8E2] bg-[#FAF9F6] flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-semibold text-[#1B6B45] tabular-nums">
                        #{order.orderCode} · {order.createdAt}
                      </p>
                      <p className="text-sm font-medium text-[#14221C] mt-0.5 truncate">
                        {order.customerName} — {order.config.plan.name} (×{order.config.quantity})
                      </p>
                      <p className="text-xs text-[#46574E] truncate">{order.address}</p>
                      <p className="text-xs font-mono text-[#14221C] mt-1 tabular-nums">
                        Total: ${(order.config.plan.price * order.config.quantity).toFixed(2)} ·
                        Agricultor: $
                        {(order.config.plan.farmerPayment * order.config.quantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveOrder(order.orderCode)}
                      aria-label={`Eliminar pedido ${order.orderCode}`}
                      className="p-1.5 text-[#64756B] hover:text-[#B8332A] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
