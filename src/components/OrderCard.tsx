import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { CreatedOrder, OrderStatus } from "../types/order";
import { RunTable } from "./RunTable";

interface OrderCardProps {
  order: CreatedOrder;
}

const statusColor: Record<OrderStatus, string> = {
  processing: "text-emerald-300",
  failed: "text-rose-300",
};

export function OrderCard({ order }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false);
  const finishTime = useMemo(() => order.runs[order.runs.length - 1]?.at, [order.runs]);

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-slate-500">Order ID</p>
          <h3 className="text-lg font-semibold text-white">{order.id}</h3>
          <p className="max-w-xl truncate text-sm text-slate-400">{order.link || "No link provided"}</p>
        </div>
        <div className="space-y-2 text-right">
          <p className="text-sm text-slate-400">Panel Order ID: <span className="font-semibold text-cyan-200">{order.smmOrderId}</span></p>
          <p className="text-sm text-slate-400">Service: <span className="font-semibold text-slate-100">{order.serviceId}</span></p>
          <p className="text-sm text-slate-400">Quantity: <span className="font-semibold text-slate-100">{order.totalViews}</span></p>
          <p className="text-sm text-slate-400">Status: <span className={`font-semibold ${statusColor[order.status]}`}>{order.status}</span></p>
          {order.errorMessage && <p className="text-xs text-rose-300">Error: {order.errorMessage}</p>}
          {finishTime && <p className="text-xs text-slate-500">Finish ETA: {finishTime.toLocaleString()}</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="ml-auto text-sm text-cyan-300 hover:text-cyan-200"
        >
          {expanded ? "Hide Details" : "View Details"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            <RunTable runs={order.runs} />
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
