"use client";

// Step 1: ask for a phone number and send the code.
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/browser";
import { normalizeNigerianPhone } from "@/lib/phone";
import { plainAuthError } from "@/lib/auth/auth-errors";
import { Icon } from "../ui/icons";

export function PhoneStep({
onCodeSent,
}: {
onCodeSent: (e164: string) => void;
}) {
const [value, setValue] = useState("");
const [error, setError] = useState<string | null>(null);
const [busy, setBusy] = useState(false);

async function handleSubmit(e: FormEvent) {
e.preventDefault();
setError(null);

// 0803... and +234803... both mean the same number.
const phone = normalizeNigerianPhone(value);
if (!phone) {
setError(
"That does not look like a Nigerian mobile number. Try 0803 123 4567.",
);
return;
}

setBusy(true);
const supabase = createClient();
const { error: sendError } = await supabase.auth.signInWithOtp({ phone });
setBusy(false);

if (sendError) {
setError(plainAuthError(sendError));
return;
}

onCodeSent(phone);
}

return (
<form onSubmit={handleSubmit} className="surface p-5">
<label htmlFor="phone" className="block text-sm font-bold text-stone-800">
Phone number
</label>

<input
id="phone"
name="phone"
type="tel"
inputMode="tel"
autoComplete="tel"
autoFocus
placeholder="0803 123 4567"
value={value}
onChange={(e) => setValue(e.target.value)}
disabled={busy}
className="input mt-2 text-lg"
/>

{error && (
<p
role="alert"
className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm leading-5 text-red-700"
>
{error}
</p>
)}

<button type="submit" disabled={busy} className="btn-primary mt-4 w-full">
{busy ? "Sending your code…" : "Send me a code"}
<Icon name="arrow-right" className="h-4 w-4" />
</button>
</form>
);
}
