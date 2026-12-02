"use client";

// The "Add a restaurant" form. Submitting calls the server action; the
// action re-checks that you are the owner before anything is saved.
import { useActionState } from "react";
import { createRestaurant, type AdminActionState } from "./actions";

const fieldClass =
  "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

function Field({
  label,
  name,
  placeholder,
  required,
  type,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block text-sm font-bold text-stone-700">
      {label}
      <input
        name={name}
        type={type ?? "text"}
        placeholder={placeholder}
        required={required}
        className={fieldClass}
      />
    </label>
  );
}

export function RestaurantForm() {
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    createRestaurant,
    null,
  );

  return (
    <form action={formAction} className="mt-4 space-y-3">
      <Field label="Name" name="name" placeholder="Mama Titi's Kitchen" required />
      <Field label="Description" name="description" placeholder="Home-style Nigerian food" />
      <Field label="Address" name="address" placeholder="12 Allen Avenue, Ikeja" />
      <Field label="Opening hours" name="opening_hours" placeholder="8:00 AM - 9:00 PM" />
      <Field
        label="Photo link"
        name="image_url"
        type="url"
        placeholder="https://example.com/photo.jpg"
      />

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-emerald-700 px-4 py-3 text-base font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
      >
        {pending ? "Adding…" : "Add restaurant"}
      </button>

      {state?.ok && (
        <p aria-live="polite" className="text-sm font-semibold text-emerald-700">
          Restaurant added. It is live on the home page.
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