// Order confirmation page (Phase 4, step 1).
//
// The customer lands here straight after placing an order. They see the
// reference, the total, the exact bank transfer instructions, and the
// progress bar. Nothing is bought until the owner confirms the payment.
import { connection } from "next/server";
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getOrder, getBankDetails } from "@/lib/orders";
import { canCustomerCancel } from "@/lib/order-status";
import { Icon } from "../../ui/icons";
import { OrderSummary } from "../../ui/order-summary";
import { PageHeader } from "../../ui/page-header";
import { cancelOrder } from "../actions";
import { LiveOrders } from "../live-orders";
import { OrderProgress } from "../progress-bar";
import { PaymentCard } from "../payment-card";

export default async function OrderConfirmationPage({
params,
}: {
params: Promise<{ id: string }>;
}) {
await connection();
const { id } = await params;
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const [order, bank] = await Promise.all([getOrder(id), getBankDetails()]);
if (!order) notFound();

const awaitingPayment = order.status === "received";

return (
<main className="page">
<LiveOrders channel={`order-${order.id}`} orderId={order.id} />
<PageHeader
eyebrow={awaitingPayment ? "Order received" : "Your order"}
title={order.reference}
description={order.restaurant_name}
backHref="/orders"
backLabel="My orders"
/>

{awaitingPayment && <PaymentCard order={order} bank={bank} />}

<div className="mt-5">
<OrderProgress status={order.status} />
</div>

<div className="mt-5">
<OrderSummary
lines={order.lines}
subtotal={order.food_subtotal}
deliveryFee={order.delivery_fee}
serviceFee={order.service_fee}
total={order.total}
/>
</div>

<div className="surface mt-5 p-5">
<p className="section-title">Delivering to</p>
<p className="mt-3 text-sm leading-6 text-stone-600">
{order.customer_name}
<br />
{order.delivery_address}
{order.area_name ? `, ${order.area_name}` : ""}
<br />
{order.customer_phone}
</p>
{order.notes && (
<p className="mt-3 rounded-xl bg-stone-50 p-3 text-sm leading-6 text-stone-600">
Note: {order.notes}
</p>
)}
</div>

{canCustomerCancel(order.status) && (
<form action={cancelOrder} className="mt-5">
<input type="hidden" name="order_id" value={order.id} />
<button type="submit" className="btn-secondary w-full">
Cancel this order
</button>
<p className="mt-2 text-center text-xs leading-5 text-stone-500">
You can cancel until your payment is confirmed.
</p>
</form>
)}

<Link href="/orders" className="btn-primary mt-5 w-full">
Track this order
<Icon name="arrow-right" className="h-4 w-4" />
</Link>
</main>
);
}
