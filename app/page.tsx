// Home page: the restaurant list (Phase 2, step 1).
//
// Open to guests — no login needed. Tapping a restaurant opens its menu.
// The sign-in link stays here so people can get ready before checkout.
import { connection } from "next/server";
import Link from "next/link";
import { listRestaurants } from "@/lib/restaurants";
import { createClient } from "@/lib/supabase/server";
import { RestaurantSearch } from "./restaurant-search";
import { EmptyState } from "./ui/empty-state";
import { Icon, type IconName } from "./ui/icons";

const highlights: { icon: IconName; label: string }[] = [
{ icon: "bolt", label: "Easy order" },
{ icon: "shield", label: "Pay first" },
{ icon: "spark", label: "Live updates" },
];

export default async function Home() {
await connection();
const restaurants = await listRestaurants();
const supabase = await createClient();
const {
data: { user },
} = await supabase.auth.getUser();

return (
<main className="page">
<section className="hero">
<div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-extrabold tracking-wide">
<Icon name="pin" className="h-3.5 w-3.5" />
Lagos, Nigeria
</div>

<h1 className="mt-6 max-w-[15ch] text-4xl font-black leading-[1.02] tracking-tight">
Good food, delivered to your door.
</h1>
<p className="mt-3 max-w-[32ch] text-sm leading-6 text-white/80">
Pick a restaurant, place your order, and follow it all the way to
your table.
</p>

{!user && (
<Link href="/login" className="btn-light mt-6 w-full">
Sign in to order
<Icon name="arrow-right" className="h-4 w-4" />
</Link>
)}
</section>

<div className="mt-5 grid grid-cols-3 gap-2">
{highlights.map((item) => (
<div key={item.label} className="surface flex flex-col items-center gap-1.5 px-2 py-3 text-center">
<Icon name={item.icon} className="h-5 w-5 text-brand" />
<span className="text-[11px] font-extrabold text-stone-600">{item.label}</span>
</div>
))}
</div>

<section className="mt-8">
{restaurants.length === 0 ? (
<EmptyState
icon="bag"
title="No restaurants yet"
description="Foodrun is getting ready. Check back soon for places near you."
/>
) : (
<RestaurantSearch restaurants={restaurants} />
)}
</section>
</main>
);
}
