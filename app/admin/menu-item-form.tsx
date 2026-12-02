"use client";

// "Add a menu item" form. The restaurant is chosen from a dropdown so
// one form covers every restaurant, which keeps the page short on a phone.
import { useActionState } from "react";
import { createMenuItem, type AdminActionState } from "./actions";

const fieldClass =
  "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export type RestaurantChoice = { id: string; name: string };

export function MenuItemForm({
  restaurants,
}: {
  restaurants: RestaurantChoice[];
}) {
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    createMenuItem,
    null,
  );

  return (
    <form action={formAction} className="mt-4 space-y-3">
      <label className="block text-sm font-bold text-stone-700">
        Restaurant
        <select name="restaurant_id" required className={fieldClass}>
          {restaurants.map((restaurant) => (
            <option key={restaurant.id} value={restaurant.id}>
              {restaurant.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-bold text-stone-700">
        Dish name
        <input
          name="name"
          placeholder="Jollof rice and chicken"
          required
          className={fieldClass}
        />
      </label>

      <label className="block text-sm font-bold text-stone-700">
        Price in naira
        <input
          name="price"
          inputMode="numeric"
          placeholder="3500"
          required
          className={fieldClass}
        />
      </label>

      <label className="block text-sm font-bold text-stone-700">
        Description
        <input
          name="description"
          placeholder="Smoky rice, grilled chicken"
          className={fieldClass}
        />
      </label>

      <label className="block text-sm font-bold text-stone-700">
        Photo link
        <input
          name="image_url"
          type="url"
          placeholder="https://example.com/dish.jpg"
          className={fieldClass}
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-base font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
      >
        {pending ? "Adding…" : "Add menu item"}
      </button>

      {state?.ok && (
        <p aria-live="polite" className="text-sm font-semibold text-emerald-700">
          Item added to the menu.
        </p>
      )}
      {state && !state.ok && state.error && (
        <p aria-live="polite" className="text-sm font-semibold text-red-700">
          {state.error}
        </p>
      )}
    </form>
  );
}
