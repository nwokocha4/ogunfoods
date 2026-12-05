// Restaurant menu page (Phase 2, step 2).
//
// Open to guests — no login needed. Shows the restaurant header plus its
// items with price and an unavailable marker. Add-to-cart is unchanged.
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRestaurantWithMenu } from "@/lib/restaurants";
import { CartToast } from "../../ui/cart-toast";
import { EmptyState } from "../../ui/empty-state";
import { FoodTile } from "../../ui/food-tile";
import { Icon } from "../../ui/icons";
import { PageHeader } from "../../ui/page-header";
import { MenuItemCard } from "./menu-item-card";

export default async function RestaurantMenuPage({
params,
searchParams,
}: {
params: Promise<{ id: string }>;
searchParams: Promise<{ added?: string }>;
}) {
await connection();
const { id } = await params;
const restaurant = await getRestaurantWithMenu(id);
if (!restaurant) notFound();
const { added } = await searchParams;
const addedItem = added
? restaurant.items.find((item) => item.id === added)
: undefined;

const details: { icon: "pin" | "clock"; text: string }[] = [];
if (restaurant.address) details.push({ icon: "pin", text: restaurant.address });
if (restaurant.opening_hours) {
details.push({ icon: "clock", text: restaurant.opening_hours });
}

return (
<main className="page">
<PageHeader
eyebrow="Menu"
title={restaurant.name}
description={restaurant.description ?? undefined}
backHref="/"
backLabel="All restaurants"
action={
<Link href="/cart" className="btn-secondary shrink-0">
<Icon name="bag" className="h-4 w-4" />
Cart
</Link>
}
/>

<div className="relative h-44 overflow-hidden rounded-3xl">
<FoodTile
name={restaurant.name}
imageUrl={restaurant.image_url}
className="h-full w-full"
/>
</div>

{details.length > 0 && (
<div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-stone-500">
{details.map((detail) => (
<span key={detail.text} className="inline-flex items-center gap-1">
<Icon name={detail.icon} className="h-3.5 w-3.5" />
{detail.text}
</span>
))}
</div>
)}

<CartToast
key={addedItem?.id ?? "none"}
itemName={addedItem?.name}
clearUrl={`/restaurants/${restaurant.id}`}
/>

<section className="mt-8">
<h2 className="section-title">Choose your food</h2>
{restaurant.items.length === 0 ? (
<EmptyState
icon="bag"
title="No menu yet"
description="This restaurant has not added any dishes. Check back soon."
actionHref="/"
actionLabel="Browse restaurants"
/>
) : (
<ul className="mt-4 flex flex-col gap-4">
{restaurant.items.map((item) => (
<MenuItemCard key={item.id} item={item} restaurantId={restaurant.id} />
))}
</ul>
)}
</section>
</main>
);
}
