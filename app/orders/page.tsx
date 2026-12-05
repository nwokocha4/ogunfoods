// "My orders" — orders that are still in progress.
//
// Delivered orders move to the separate history page so the customer can
// see what is happening now without scrolling past finished orders.
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { listMyOrders } from "@/lib/orders";
import { EmptyState } from "../ui/empty-state";
import { Icon } from "../ui/icons";
import { PageHeader } from "../ui/page-header";
import { LiveOrders } from "./live-orders";
import { OrderCard } from "./order-card";

export default async function MyOrdersPage() {
await connection();
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const orders = await listMyOrders();

return (
<main className="page">
<PageHeader
eyebrow="Foodrun"
title="My orders"
description="Orders still on the move. Delivered ones live in your history."
action={
<Link href="/orders/history" className="btn-secondary shrink-0">
<Icon name="history" className="h-4 w-4" />
History
</Link>
}
/>
<LiveOrders channel="my-orders" />

{orders.length === 0 ? (
<EmptyState
icon="receipt"
title="No orders yet"
description="When you place an order it will appear here with its reference."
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
