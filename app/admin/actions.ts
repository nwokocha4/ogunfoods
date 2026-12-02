"use server";

// Owner-only actions for the admin page.
//
// Jobs: add or edit a restaurant, add or edit dishes, and change someone's role.
// Every action checks the role on the server, because a form can be
// forged — the database rules also refuse these writes from a customer,
// but we do not rely on that alone.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AdminActionState = { ok: boolean; error?: string } | null;

const ROLES = ["customer", "agent", "admin"] as const;
type Role = (typeof ROLES)[number];

/** Returns the signed-in admin, or redirects. */
async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") redirect("/");
  return supabase;
}

/** Empty text boxes are stored as null, not as an empty string. */
function text(formData: FormData, key: string): string | null {
  const value = String(formData.get(key) ?? "").trim();
  return value ? value : null;
}

export async function createRestaurant(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const supabase = await requireAdmin();

  const name = text(formData, "name");
  if (!name) {
    return { ok: false, error: "A restaurant needs a name." };
  }

  const { error } = await supabase.from("restaurants").insert({
    name,
    description: text(formData, "description"),
    address: text(formData, "address"),
    opening_hours: text(formData, "opening_hours"),
    image_url: text(formData, "image_url"),
    is_active: true,
  });

  if (error) {
    console.error("Could not add restaurant:", error);
    return { ok: false, error: "Could not add the restaurant. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/restaurants");
  return { ok: true };
}

export async function updateRestaurant(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const supabase = await requireAdmin();

  const restaurantId = String(formData.get("restaurant_id") ?? "");
  const name = text(formData, "name");
  if (!restaurantId) {
    return { ok: false, error: "That restaurant is no longer on the list." };
  }
  if (!name) {
    return { ok: false, error: "A restaurant needs a name." };
  }

  // An unchecked box is simply missing from the form data.
  const isActive = formData.has("is_active");

  const { data: updated, error } = await supabase
    .from("restaurants")
    .update({
      name,
      description: text(formData, "description"),
      address: text(formData, "address"),
      opening_hours: text(formData, "opening_hours"),
      image_url: text(formData, "image_url"),
      is_active: isActive,
    })
    .eq("id", restaurantId)
    .select("id")
    .maybeSingle();

  if (error || !updated) {
    console.error("Could not edit restaurant:", error?.message ?? "not found");
    return { ok: false, error: "Could not save the restaurant. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/restaurants");
  revalidatePath(`/restaurants/${restaurantId}`);
  return { ok: true };
}

export async function createMenuItem(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const supabase = await requireAdmin();

  const restaurantId = String(formData.get("restaurant_id") ?? "");
  const name = text(formData, "name");
  // Prices are whole naira (see CLAUDE.md). Strip anything that is not a
  // digit so "₦ 3,500" typed by hand still saves as 3500.
  const priceText = String(formData.get("price") ?? "").replace(/[^0-9]/g, "");

  if (!restaurantId) {
    return { ok: false, error: "Choose which restaurant this dish belongs to." };
  }
  if (!name) {
    return { ok: false, error: "A menu item needs a name." };
  }
  if (priceText === "") {
    return { ok: false, error: "Enter a price in naira, e.g. 3500." };
  }

  const { error } = await supabase.from("menu_items").insert({
    restaurant_id: restaurantId,
    name,
    price: Number(priceText),
    description: text(formData, "description"),
    image_url: text(formData, "image_url"),
    is_available: true,
  });

  if (error) {
    console.error("Could not add menu item:", error);
    return { ok: false, error: "Could not add the item. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/restaurants");
  return { ok: true };
}

export async function updateMenuItem(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const supabase = await requireAdmin();

  const itemId = String(formData.get("menu_item_id") ?? "");
  const restaurantId = String(formData.get("restaurant_id") ?? "");
  const name = text(formData, "name");
  // Same whole-naira rule as when adding a dish.
  const priceText = String(formData.get("price") ?? "").replace(/[^0-9]/g, "");

  if (!itemId) {
    return { ok: false, error: "That dish is no longer on the list." };
  }
  if (!name) {
    return { ok: false, error: "A menu item needs a name." };
  }
  if (priceText === "") {
    return { ok: false, error: "Enter a price in naira, e.g. 3500." };
  }

  // An unchecked box is simply missing from the form data.
  const isAvailable = formData.has("is_available");

  const { data: updated, error } = await supabase
    .from("menu_items")
    .update({
      name,
      price: Number(priceText),
      description: text(formData, "description"),
      image_url: text(formData, "image_url"),
      is_available: isAvailable,
    })
    .eq("id", itemId)
    .select("id")
    .maybeSingle();

  if (error || !updated) {
    console.error("Could not edit menu item:", error?.message ?? "not found");
    return { ok: false, error: "Could not save the dish. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/");
  if (restaurantId) revalidatePath(`/restaurants/${restaurantId}`);
  return { ok: true };
}

export async function updateRole(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const supabase = await requireAdmin();

  const profileId = String(formData.get("profile_id") ?? "");
  const role = String(formData.get("role") ?? "") as Role;

  if (!profileId) {
    return { ok: false, error: "That person is no longer on the list." };
  }
  if (!ROLES.includes(role)) {
    return { ok: false, error: "That is not a role we have." };
  }

  // You are the only owner in v1. If you demoted yourself there would be
  // no way back in through the website, so refuse it here.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user?.id === profileId) {
    return { ok: false, error: "You cannot change your own role." };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("id", profileId);

  if (error) {
    console.error("Could not change role:", error);
    return { ok: false, error: "Could not change the role. Please try again." };
  }

  revalidatePath("/admin");
  revalidatePath("/agent");
  return { ok: true };
}