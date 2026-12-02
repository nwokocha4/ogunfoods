"use client";

// One row per signed-in person: their phone, their current role, and a
// dropdown to change it. Save calls the server action, which checks that
// you are the owner before writing.
import { useActionState } from "react";
import { updateRole, type AdminActionState } from "./actions";

export type Person = {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: "customer" | "agent" | "admin";
};

function displayPhone(phone: string | null): string {
  if (!phone) return "no phone on file";
  return phone.startsWith("+234") ? "0" + phone.slice(4) : phone;
}

export function RoleRow({ person, isMe }: { person: Person; isMe: boolean }) {
  const [state, formAction, pending] = useActionState<AdminActionState, FormData>(
    updateRole,
    null,
  );

  return (
    <li className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-base font-extrabold text-stone-900">
        {person.full_name || "No name yet"}
        {isMe && <span className="ml-2 text-xs font-bold text-stone-400">(you)</span>}
      </p>
      <p className="mt-0.5 text-xs font-semibold text-stone-400">
        {displayPhone(person.phone)}
      </p>

      {isMe ? (
        <p className="mt-3 text-sm font-semibold text-emerald-800">Admin</p>
      ) : (
        <form action={formAction} className="mt-3 flex items-center gap-2">
          <input type="hidden" name="profile_id" value={person.id} />
          <label className="sr-only" htmlFor={`role-${person.id}`}>
            Role
          </label>
          <select
            id={`role-${person.id}`}
            name="role"
            defaultValue={person.role}
            className="flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          >
            <option value="customer">Customer</option>
            <option value="agent">Delivery agent</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            disabled={pending}
            className="rounded-xl bg-stone-900 px-3 py-2 text-sm font-bold text-white transition hover:bg-stone-800 disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save"}
          </button>
        </form>
      )}

      {state?.ok && (
        <p aria-live="polite" className="mt-2 text-xs font-semibold text-emerald-700">
          Role saved.
        </p>
      )}
      {state && !state.ok && state.error && (
        <p aria-live="polite" className="mt-2 text-xs font-semibold text-red-700">
          {state.error}
        </p>
      )}
    </li>
  );
}