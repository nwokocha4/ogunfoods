// Checkout page (Phase 3, step 5).
//
// Signed-in only. Shows the cart lines, the delivery form (name, phone,
// address, area dropdown, notes), and the fee breakdown from settings:
// food subtotal + delivery fee + service fee = total. The ₦500 minimum
// is enforced here on the server before showing the Place button.
// Placing the order itself is unchanged.
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCart } from "@/lib/cart";
import { getCheckoutData, serviceFeeFor } from "@/lib/checkout";
import { formatNaira } from "@/lib/money";
import { Icon } from "../ui/icons";
import { OrderSummary } from "../ui/order-summary";
import { PageHeader } from "../ui/page-header";
import { CheckoutForm } from "./checkout-form";

export default async function CheckoutPage() {
await connection();
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const [cart, checkout] = await Promise.all([getCart(), getCheckoutData()]);

if (cart.lines.length === 0) redirect("/cart");

const subtotal = cart.lines.reduce(
(sum, line) => sum + line.unit_price * line.quantity,
0,
);
const serviceFee = serviceFeeFor(subtotal, checkout.serviceFeePercent);
const total = subtotal + checkout.deliveryFee + serviceFee;
const meetsMinimum = subtotal >= checkout.minimumOrder;

const { data: profile } = await supabase
.from("profiles")
.select("full_name, phone")
.eq("id", user.id)
.maybeSingle();

return (
<main className="page">
<PageHeader
eyebrow="Almost there"
title="Checkout"
description="Add a delivery address and confirm your total."
backHref="/cart"
backLabel="Back to cart"
/>

<OrderSummary
lines={cart.lines}
subtotal={subtotal}
deliveryFee={checkout.deliveryFee}
serviceFee={serviceFee}
serviceFeeLabel={`Service fee (${checkout.serviceFeePercent}%)`}
total={total}
/>

{!meetsMinimum ? (
<div className="notice-warn mt-5">
<p className="text-sm font-extrabold">
Minimum order is {formatNaira(checkout.minimumOrder)}.
</p>
<p className="mt-1 text-sm leading-6">
Your food subtotal is {formatNaira(subtotal)}. Add a little more
from the menu to check out.
</p>
<Link href="/" className="btn-primary mt-4 w-full">
Browse restaurants
<Icon name="arrow-right" className="h-4 w-4" />
</Link>
</div>
) : (
<CheckoutForm areas={checkout.areas} total={total} profile={profile} />
)}
</main>
);
}
