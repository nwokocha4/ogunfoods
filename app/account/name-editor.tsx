"use client";

// Account name editing. The name is shown as plain text until Edit is
// tapped. Changes save when the input loses focus or Enter is pressed,
// so there is no Save button to forget.
import { useEffect, useRef, useState } from "react";
import { saveName } from "./actions";

export function NameEditor({ initialName }: { initialName: string }) {
  const [name, setName] = useState(initialName.trim());
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const savingRef = useRef(false);

  useEffect(() => {
    if (!editing) return;
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [editing]);

  async function commit(value: string) {
    if (savingRef.current) return;
    const nextName = value.trim();
    if (!nextName) {
      setStatus("Please enter a name.");
      inputRef.current?.focus();
      return;
    }
    if (nextName === name) {
      setEditing(false);
      setStatus(null);
      return;
    }

    savingRef.current = true;
    setStatus("Saving…");
    const formData = new FormData();
    formData.set("full_name", nextName);

    try {
      const result = await saveName(formData);
      if (result.ok) {
        setName(result.name);
        setEditing(false);
        setStatus("Saved");
      } else {
        setStatus(result.error ?? "Could not save name.");
      }
    } finally {
      savingRef.current = false;
    }
  }

  return (
    <div>
      {editing ? (
        <input
          ref={inputRef}
          id="full_name"
          name="full_name"
          type="text"
          autoComplete="name"
          defaultValue={name}
          placeholder="Your name"
          aria-label="Your name"
          onBlur={(event) => void commit(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              void commit(event.currentTarget.value);
            }
            if (event.key === "Escape") {
              setEditing(false);
              setStatus(null);
            }
          }}
          className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base text-stone-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />
      ) : (
        <p className="text-lg font-semibold text-stone-900">
          {name || "Not set yet"}
        </p>
      )}

      <div className="mt-2 flex items-center gap-3">
        {!editing && (
          <button
            type="button"
            onClick={() => {
              setStatus(null);
              setEditing(true);
            }}
            className="text-sm font-bold text-emerald-700 underline underline-offset-2"
          >
            Edit
          </button>
        )}
        {status && (
          <span aria-live="polite" className="text-xs text-stone-500">
            {status}
          </span>
        )}
      </div>
    </div>
  );
}
