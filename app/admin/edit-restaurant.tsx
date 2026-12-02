"use client";

// One "Edit details" button per restaurant. The form opens inline so the
// admin page stays short, and the dish list keeps working underneath.
import { useActionState, useState, type ReactNode } from "react";
import { updateRestaurant, type AdminActionState } from "./actions";

const fieldClass =
  "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export type EditableRestaurant = {
  id: string;
  name: string;
  description: string | null;
  address: string | null;
  opening_hours: string | null;
  image_url: string | null;
  is_active: boolean;
};

export function RestaurantRow({
  restaurant,
  children,
}: {
  restaurant: EditableRestaurant;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    updateRestaurant,
    null,
  );

  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-extrabold text-stone-900">
            {restaurant.name}
          </p>
          <p className="mt-0.5 truncate text-xs font-semibold text-stone-400">
            {restaurant.address ?? "No address"}
            {restaurant.opening_hours ? ` · ${restaurant.opening_hours}` : ""}
          </p>
        </div>
        <span
          className={
            "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold " +
            (restaurant.is_active
              ? "bg-emerald-50 text-emerald-800"
              : "bg-stone-100 text-stone-500")
          }
        >
          {restaurant.is_active ? "Live" : "Hidden"}
        </span>
      </div>

      {restaurant.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          loading="lazy"
          className="mt-3 h-24 w-full rounded-xl object-cover"
        />
      )}

      <button
        type="button"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className="mt-2 rounded-lg border border-stone-300 px-2 py-1 text-xs font-bold text-stone-600"
      >
        {open ? "Close details" : "Edit details"}
      </button>

      {open && (
        <form action={formAction} className="mt-3 space-y-3 border-t border-stone-200 pt-3">
          <input type="hidden" name="restaurant_id" value={restaurant.id} />

          <label className="block text-xs font-bold text-stone-700">
            Restaurant name
            <input name="name" defaultValue={restaurant.name} required className={fieldClass} />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Description
            <input
              name="description"
              defaultValue={restaurant.description ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Address
            <input
              name="address"
              defaultValue={restaurant.address ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Opening hours
            <input
              name="opening_hours"
              placeholder="Mon–Sat, 9am–9pm"
              defaultValue={restaurant.opening_hours ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Photo link
            <input
              name="image_url"
              type="url"
              defaultValue={restaurant.image_url ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-stone-700">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={restaurant.is_active}
              className="h-4 w-4 accent-emerald-700"
            />
            Show on the home page
          </label>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save restaurant"}
          </button>
          {state?.ok && (
            <p aria-live="polite" className="text-xs font-semibold text-emerald-700">
              Restaurant saved.
            </p>
          )}
          {state && !state.ok && state.error && (
            <p aria-live="polite" className="text-xs font-semibold text-red-700">
              {state.error}
            </p>
          )}
        </form>
      )}

      {children}
    </div>
  );
}