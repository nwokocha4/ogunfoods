// Cart page (Phase 3, step 3).
//
// Signed-in customers only — guests are sent to /login, since checkout
// needs a login anyway. Shows each line with quantity controls and the
// food subtotal. Checkout itself is unchanged.
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCart } from "@/lib/cart";
import { formatNaira } from "@/lib/money";
import { EmptyState } from "../ui/empty-state";
import { Icon } from "../ui/icons";
import { PageHeader } from "../ui/page-header";
import { setQuantity, removeLine } from "./actions";

export default async function CartPage() {
await connection();
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const cart = await getCart();
const subtotal = cart.lines.reduce(
(sum, line) => sum + line.unit_price * line.quantity,
0,
);

return (
<main className="page">
<PageHeader
eyebrow="Foodrun"
title="Your cart"
description="Check the quantities before you pay."
backHref="/"
backLabel="Restaurants"
/>

{cart.lines.length === 0 ? (
<EmptyState
icon="bag"
title="Your cart is empty"
description="Pick a restaurant and add something you like."
actionHref="/"
actionLabel="Browse restaurants"
/>
) : (
<>
<ul className="flex flex-col gap-4">
{cart.lines.map((line) => (
<li key={line.id} className="surface p-5">
<div className="flex items-start justify-between gap-3">
<div className="min-w-0">
<h2 className="text-base font-extrabold leading-tight tracking-tight text-stone-900">
{line.item_name}
</h2>
<p className="mt-1 text-sm text-stone-500">
{formatNaira(line.unit_price)} each
</p>
</div>
<p className="shrink-0 text-base font-extrabold text-stone-900">
{formatNaira(line.unit_price * line.quantity)}
</p>
</div>

<div className="mt-4 flex items-center gap-2">
<form action={setQuantity}>
<input type="hidden" name="line_id" value={line.id} />
<input type="hidden" name="quantity" value={line.quantity - 1} />
<button
type="submit"
aria-label={`One fewer ${line.item_name}`}
className="qty-button"
>
<Icon name="minus" className="h-4 w-4" />
</button>
</form>
<p className="w-8 text-center text-base font-extrabold" aria-label={`Quantity ${line.quantity}`}>
{line.quantity}
</p>
<form action={setQuantity}>
<input type="hidden" name="line_id" value={line.id} />
<input type="hidden" name="quantity" value={line.quantity + 1} />
<button
type="submit"
aria-label={`One more ${line.item_name}`}
className="qty-button"
>
<Icon name="plus" className="h-4 w-4" />
</button>
</form>
<form action={removeLine} className="ml-auto">
<input type="hidden" name="line_id" value={line.id} />
<button
type="submit"
aria-label={`Remove ${line.item_name} from cart`}
className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold text-stone-500 transition hover:bg-red-50 hover:text-red-700"
>
<Icon name="trash" className="h-4 w-4" />
Remove
</button>
</form>
</div>
</li>
))}
</ul>

<div className="surface mt-5 flex items-center justify-between gap-3 p-5">
<div>
<p className="text-sm font-bold text-stone-800">Food subtotal</p>
<p className="mt-1 text-xs leading-5 text-stone-500">
Delivery and service fees are added at checkout.
</p>
</div>
<p className="text-xl font-black tracking-tight text-stone-900">
{formatNaira(subtotal)}
</p>
</div>

<Link href="/checkout" className="btn-primary mt-5 w-full">
Go to checkout
<Icon name="arrow-right" className="h-4 w-4" />
</Link>
</>
)}
</main>
);
}
