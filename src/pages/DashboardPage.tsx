import type { CreatedOrder } from "../types/order";

interface DashboardPageProps {
  orders: CreatedOrder[];
}

export function DashboardPage({ orders }: DashboardPageProps) {
  const processing = orders.filter((order) => order.status === "processing").length;
  const failed = orders.filter((order) => order.status === "failed").length;

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-6 py-7">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-400">Basic order summary across your internal automation panel.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-[#0d1424] p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Total Orders</p>
          <p className="mt-1 text-2xl font-semibold text-white">{orders.length}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0d1424] p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Processing Orders</p>
          <p className="mt-1 text-2xl font-semibold text-emerald-300">{processing}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0d1424] p-4">
          <p className="text-xs uppercase tracking-wide text-slate-500">Failed Orders</p>
          <p className="mt-1 text-2xl font-semibold text-rose-300">{failed}</p>
        </div>
      </div>
    </div>
  );
}
