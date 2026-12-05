// The delivery agent's work list (Phase 4, step 6).
//
// An agent sees only the orders assigned to them, with one button for the
// next valid status. Received orders wait for the owner to confirm payment;
// delivered and cancelled orders are finished.
import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { isAgent, listAssignedOrders, type AgentOrder } from "@/lib/agent-orders";
import {
nextAgentStatus,
STATUS_LABELS,
type OrderStatus,
} from "@/lib/order-status";
import { advanceOrderStatus } from "./actions";
import { formatNaira } from "@/lib/money";
import { EmptyState } from "../ui/empty-state";
import { PageHeader } from "../ui/page-header";
import { ProgressTrack } from "../orders/progress-track";
import { LiveOrders } from "../orders/live-orders";

export const metadata: Metadata = {
title: "My deliveries — Foodrun",
};

const ERROR_TEXT: Record<string, string> = {
missing: "That order is no longer assigned to you.",
status: "That order cannot be moved any further.",
stale: "The order changed in another tab. Reload before trying again.",
update: "The status could not be changed. Please try again.",
};

function statusClasses(status: OrderStatus): string {
if (status === "cancelled") return "bg-red-50 text-red-700";
if (status === "delivered") return "bg-emerald-50 text-emerald-800";
return "bg-amber-50 text-amber-800";
}

function shortDate(iso: string): string {
return new Date(iso).toLocaleString("en-GB", {
day: "numeric",
month: "short",
hour: "numeric",
minute: "2-digit",
hour12: true,
});
}

function OrderCard({ order }: { order: AgentOrder }) {
const next = nextAgentStatus(order.status);

return (
<li className="surface p-5">
<div className="flex items-start justify-between gap-3">
<div className="min-w-0">
<h2 className="truncate text-base font-extrabold text-stone-900">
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

<ProgressTrack status={order.status} />

<div className="mt-4 space-y-1 text-sm leading-6 text-stone-600">
<p className="font-extrabold text-stone-900">{order.customer_name}</p>
<p>{order.delivery_address}</p>
{order.area_name && <p>{order.area_name}</p>}
<p>
<a
href={`tel:${order.customer_phone}`}
className="font-bold text-brand underline underline-offset-2"
>
{order.customer_phone}
</a>
</p>
{order.notes && <p className="text-stone-500">Note: {order.notes}</p>}
</div>

{order.lines.length > 0 && (
<ul className="mt-3 space-y-1 border-t border-line pt-3 text-sm text-stone-600">
{order.lines.map((line) => (
<li key={line.id} className="flex justify-between gap-3">
<span>
{line.quantity} × {line.item_name}
</span>
<span className="shrink-0 font-bold text-stone-900">
{formatNaira(line.unit_price * line.quantity)}
</span>
</li>
))}
</ul>
)}

<p className="mt-3 flex justify-between border-t border-line pt-3 text-base font-extrabold text-stone-900">
<span>Order total</span>
<span>{formatNaira(order.total)}</span>
</p>

{next && (
<form action={advanceOrderStatus} className="mt-4">
<input type="hidden" name="order_id" value={order.id} />
<button type="submit" className="btn-primary w-full">
Mark as {STATUS_LABELS[next]}
</button>
</form>
)}
</li>
);
}

export default async function AgentPage({
searchParams,
}: {
searchParams: Promise<{ error?: string }>;
}) {
await connection();
const { error } = await searchParams;
if (!(await isAgent())) redirect("/account");

const orders = await listAssignedOrders();

return (
<main className="page">
<PageHeader
eyebrow="Delivery agent"
title="My deliveries"
description="Only orders assigned to you are shown here."
/>
<LiveOrders channel="agent-orders" />

{error && (
<p role="alert" className="notice-warn mt-5 text-sm font-bold">
{ERROR_TEXT[error] ?? "Something went wrong. Please try again."}
</p>
)}

{orders.length === 0 ? (
<EmptyState
icon="bag"
title="No assignments yet"
description="When the owner assigns an order to you, it will appear here."
/>
) : (
<ul className="flex flex-col gap-4">
{orders.map((order) => (
<OrderCard key={order.id} order={order} />
))}
</ul>
)}
</main>
);
}
