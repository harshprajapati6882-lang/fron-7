import type { CreatedOrder } from "../types/order";
import { OrderCard } from "../components/OrderCard";

interface OrdersPageProps {
  orders: CreatedOrder[];
  notice: string;
  onDismissNotice: () => void;
}

export function OrdersPage({ orders, notice, onDismissNotice }: OrdersPageProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-5 px-6 py-7">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Orders</h2>
        <p className="mt-1 text-sm text-slate-400">Track immediately executed orders and inspect run schedules.</p>
      </div>
      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <p>{notice}</p>
          <button type="button" onClick={onDismissNotice} className="text-emerald-100/80 hover:text-emerald-50">
            Dismiss
          </button>
        </div>
      )}
      {orders.length === 0 && <p className="text-sm text-slate-500">No orders created yet.</p>}
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
}
