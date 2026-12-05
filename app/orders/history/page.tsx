// Delivered orders, kept off the main Orders page.
//
// A customer can still open any past order from here: the reference, what
// they bought and the delivery details all stay on the order page.
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { listMyOrders } from "@/lib/orders";
import { EmptyState } from "../../ui/empty-state";
import { PageHeader } from "../../ui/page-header";
import { LiveOrders } from "../live-orders";
import { OrderCard } from "../order-card";

export default async function OrderHistoryPage() {
await connection();
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const orders = await listMyOrders({ history: true });

return (
<main className="page">
<PageHeader
eyebrow="My orders"
title="Order history"
description="Delivered orders only. Anything still on the move stays on the Orders page."
backHref="/orders"
backLabel="Active orders"
/>
<LiveOrders channel="order-history" />

{orders.length === 0 ? (
<EmptyState
icon="history"
title="No delivered orders yet"
description="Once an order is delivered, you will find it here."
actionHref="/"
actionLabel="Browse restaurants"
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
