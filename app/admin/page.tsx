// The owner's page: add a restaurant, and give people a role.
//
// Signed-in admins only. Anyone else is sent to the home page — the
// check runs on the server, so it cannot be skipped from the browser.
// The database rules allow an admin (and nobody else) to write these rows,
// so even a forged request fails at the database.
import type { Metadata } from "next";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "../ui/page-header";
import { RestaurantForm } from "./restaurant-form";
import { MenuItemForm } from "./menu-item-form";
import { EditableMenuList, type EditableDish } from "./edit-menu-item";
import { RestaurantRow } from "./edit-restaurant";
import { RoleRow, type Person } from "./role-row";

export const metadata: Metadata = {
title: "Admin — Foodrun",
};

export default async function AdminPage() {
await connection();
const supabase = await createClient();

const {
data: { user },
} = await supabase.auth.getUser();
if (!user) redirect("/login");

const { data: me } = await supabase
.from("profiles")
.select("role")
.eq("id", user.id)
.maybeSingle();
if (me?.role !== "admin") redirect("/");

const [restaurants, people, menuItems] = await Promise.all([
supabase
.from("restaurants")
.select(
"id, name, description, address, opening_hours, image_url, is_active",
)
.order("created_at", { ascending: false }),
supabase
.from("profiles")
.select("id, full_name, phone, role")
.order("created_at", { ascending: false }),
supabase
.from("menu_items")
.select(
"id, restaurant_id, name, price, description, image_url, is_available",
)
.order("name"),
]);

const itemsByRestaurant = new Map<string, EditableDish[]>();
for (const item of menuItems.data ?? []) {
const list = itemsByRestaurant.get(item.restaurant_id) ?? [];
list.push(item);
itemsByRestaurant.set(item.restaurant_id, list);
}

return (
<main className="page">
<PageHeader
eyebrow="Foodrun"
title="Admin"
description="Manage restaurants, dishes and roles."
backHref="/"
backLabel="Back home"
/>

{/* ---- Add a restaurant ---- */}
<section className="surface p-5">
<h2 className="section-title">Add a restaurant</h2>
<p className="mt-1 text-sm leading-6 text-stone-500">
New restaurants appear on the home page straight away.
</p>
<RestaurantForm />
</section>

{/* ---- Add a menu item ---- */}
<section className="surface mt-5 p-5">
<h2 className="section-title">Add a menu item</h2>
<p className="mt-1 text-sm leading-6 text-stone-500">
Dishes appear on that restaurant&rsquo;s page straight away.
</p>
{restaurants.data && restaurants.data.length > 0 ? (
<MenuItemForm
restaurants={restaurants.data.map((r) => ({
id: r.id,
name: r.name,
}))}
/>
) : (
<p className="mt-3 text-sm text-stone-500">
Add a restaurant first, then its dishes.
</p>
)}
</section>

{/* ---- Restaurants already on the site ---- */}
<section className="mt-8">
<h2 className="section-title">Restaurants</h2>
{restaurants.data && restaurants.data.length > 0 ? (
<ul className="mt-3 flex flex-col gap-3">
{restaurants.data.map((restaurant) => (
<li key={restaurant.id} className="surface p-4">
<RestaurantRow restaurant={restaurant}>
<EditableMenuList items={itemsByRestaurant.get(restaurant.id) ?? []} />
</RestaurantRow>
</li>
))}
</ul>
) : (
<p className="mt-3 text-sm text-stone-500">No restaurants yet.</p>
)}
</section>

{/* ---- People and their roles ---- */}
<section className="mt-8">
<h2 className="section-title">Roles</h2>
<p className="mt-1 text-sm leading-6 text-stone-500">
Everyone who has signed in. Make someone a delivery agent so the
agent page opens for them.
</p>
{people.data && people.data.length > 0 ? (
<ul className="mt-3 flex flex-col gap-3">
{(people.data as Person[]).map((person) => (
<RoleRow
key={person.id}
person={person}
isMe={person.id === user.id}
/>
))}
</ul>
) : (
<p className="mt-3 text-sm text-stone-500">Nobody has signed in yet.</p>
)}
</section>
</main>
);
}
