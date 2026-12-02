"use client";

// One "Edit" button per dish keeps the admin page short on a phone:
// the form only opens for the dish being changed.
import { useActionState, useState } from "react";
import { formatNaira } from "@/lib/money";
import { updateMenuItem, type AdminActionState } from "./actions";

const fieldClass =
  "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export type EditableDish = {
  id: string;
  restaurant_id: string;
  name: string;
  price: number;
  description: string | null;
  image_url: string | null;
  is_available: boolean;
};

export function EditableMenuList({ items }: { items: EditableDish[] }) {
  if (items.length === 0) {
    return <p className="mt-2 text-xs font-semibold text-stone-400">No dishes yet.</p>;
  }
  return (
    <ul className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={item.id} className="rounded-xl bg-stone-50 px-3 py-2">
          <DishRow item={item} />
        </li>
      ))}
    </ul>
  );
}

function DishRow({ item }: { item: EditableDish }) {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    updateMenuItem,
    null,
  );

  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="truncate text-stone-700">{item.name}</span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="font-semibold text-stone-900">
            {formatNaira(item.price)}
          </span>
          <button
            type="button"
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            className="rounded-lg border border-stone-300 px-2 py-1 text-xs font-bold text-stone-600"
          >
            {open ? "Close" : "Edit"}
          </button>
        </span>
      </div>
      {!item.is_available && (
        <p className="mt-0.5 text-xs font-semibold text-amber-700">
          Hidden from customers
        </p>
      )}

      {open && (
        <form action={formAction} className="mt-3 space-y-3 border-t border-stone-200 pt-3">
          <input type="hidden" name="menu_item_id" value={item.id} />
          <input type="hidden" name="restaurant_id" value={item.restaurant_id} />

          <label className="block text-xs font-bold text-stone-700">
            Dish name
            <input name="name" defaultValue={item.name} required className={fieldClass} />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Price in naira
            <input
              name="price"
              inputMode="numeric"
              defaultValue={item.price}
              required
              className={fieldClass}
            />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Description
            <input
              name="description"
              defaultValue={item.description ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="block text-xs font-bold text-stone-700">
            Photo link
            <input
              name="image_url"
              type="url"
              defaultValue={item.image_url ?? ""}
              className={fieldClass}
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-stone-700">
            <input
              type="checkbox"
              name="is_available"
              defaultChecked={item.is_available}
              className="h-4 w-4 accent-emerald-700"
            />
            Show this dish on the menu
          </label>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save dish"}
          </button>
          {state?.ok && (
            <p aria-live="polite" className="text-xs font-semibold text-emerald-700">
              Dish saved.
            </p>
          )}
          {state && !state.ok && state.error && (
            <p aria-live="polite" className="text-xs font-semibold text-red-700">
              {state.error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
