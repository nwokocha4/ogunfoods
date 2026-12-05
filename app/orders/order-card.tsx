// One order row, shared by "My orders" and "Order history".
// Keeping the card in one place means a status or price change only needs
// to be made once.
import Link from "next/link";
import { formatNaira } from "@/lib/money";
import { STATUS_LABELS, type OrderStatus } from "@/lib/order-status";
import type { Order } from "@/lib/orders";
import { Icon } from "../ui/icons";
import { ProgressTrack } from "./progress-track";

// Cancelled needs to look finished-and-closed, not "in progress".
function statusClasses(status: OrderStatus): string {
if (status === "cancelled") return "bg-red-50 text-red-700";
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
<Link href={`/orders/${order.id}`} className="surface block p-5 transition hover:-translate-y-0.5 hover:border-emerald-300">
<div className="flex items-start justify-between gap-3">
<div className="min-w-0">
<h2 className="truncate text-base font-extrabold leading-tight tracking-tight text-stone-900">
{order.restaurant_name}
</h2>
<p className="mt-1 text-xs font-semibold text-stone-500">
{order.reference} · {shortDate(order.created_at)}
</p>
</div>
<span
className={
"shrink-0 rounded-full px-2.5 py-1 text-[11px] font-extrabold " +
statusClasses(order.status)
}
>
{STATUS_LABELS[order.status]}
</span>
</div>

<div className="mt-4 flex items-end justify-between gap-3">
<div>
<p className="text-lg font-black tracking-tight text-stone-900">
{formatNaira(order.total)}
</p>
{!paid && (
<p className="mt-0.5 text-xs font-bold text-amber-700">
Transfer needed
</p>
)}
</div>
<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-brand">
<Icon name="arrow-right" className="h-4 w-4" />
</span>
</div>

<ProgressTrack status={order.status} />
</Link>
</li>
);
}
