// One order row, shared by "My orders" and "Order history".
// Keeping the card in one place means a status or price change only needs
// to be made once.
import Link from "next/link";
import { formatNaira } from "@/lib/money";
import { STATUS_LABELS, type OrderStatus } from "@/lib/order-status";
import type { Order } from "@/lib/orders";
import { ProgressTrack } from "./progress-track";

// Cancelled needs to look finished-and-closed, not "in progress".
function statusClasses(status: OrderStatus): string {
  if (status === "cancelled") return "bg-red-50 text-red-800";
  if (status === "delivered") return "bg-emerald-50 text-emerald-800";
  return "bg-amber-50 text-amber-800";
}

// A short readable date, e.g. "12 Mar, 7:40 pm".
function shortDate(iso: string): string {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function OrderCard({ order }: { order: Order }) {
  const paid = order.status !== "received";

  return (
    <li>
      <Link
        href={`/orders/${order.id}`}
        className="block rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-stone-300"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-base font-extrabold text-stone-900">
              {order.restaurant_name}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-stone-400">
              {order.reference} · {shortDate(order.created_at)}
            </p>
          </div>
          <span
            className={
              "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold " +
              statusClasses(order.status)
            }
          >
            {STATUS_LABELS[order.status]}
          </span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="text-sm font-extrabold text-stone-900">
            {formatNaira(order.total)}
          </p>
          {!paid && (
            <p className="text-xs font-bold text-amber-700">Transfer needed</p>
          )}
        </div>

        <ProgressTrack status={order.status} />
      </Link>
    </li>
  );
}
