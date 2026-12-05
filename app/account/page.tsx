// The first protected page in the app.
//
// It reads the session on the server, and sends anyone without one to
// /login. Because this runs on the server, the check cannot be skipped
// by disabling JavaScript in the browser.
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "../ui/page-header";
import { signOut } from "./actions";
import { NameEditor } from "./name-editor";

export const metadata: Metadata = {
title: "Your account — Foodrun",
};

const ROLE_LABEL: Record<string, string> = {
customer: "Customer",
admin: "Admin (you)",
agent: "Delivery agent",
};

export default async function AccountPage() {
const supabase = await createClient();

// getUser() checks the token with Supabase itself rather than trusting
// the cookie alone. null means not signed in.
const {
data: { user },
} = await supabase.auth.getUser();

if (!user) redirect("/login");

const { data: profile } = await supabase
.from("profiles")
.select("full_name, phone, role, created_at")
.eq("id", user.id)
.maybeSingle();

const phone = profile?.phone ?? "not on file";
const label = phone.startsWith("+234")
? "0" + phone.slice(4)
: phone;
const role = profile?.role ?? "customer";
const isAgent = role === "agent";

return (
<main className="page">
<PageHeader
eyebrow="Foodrun"
title="Your account"
description="Your details and sign-in are here."
/>

<div className="surface p-5">
<dl className="space-y-5">
<div>
<dt className="eyebrow">Phone number</dt>
<dd className="mt-1.5 text-lg font-bold text-stone-900">{label}</dd>
</div>
<div className="border-t border-line pt-5">
<dt className="eyebrow">Name</dt>
<dd className="mt-2">
<NameEditor initialName={profile?.full_name ?? ""} />
</dd>
</div>
{role !== "customer" && (
<div className="border-t border-line pt-5">
<dt className="eyebrow">Role</dt>
<dd className="mt-2">
<span className="notice-good inline-block text-sm font-extrabold">
{ROLE_LABEL[role] ?? role}
</span>
</dd>
</div>
)}
</dl>
</div>

{isAgent && (
<Link href="/agent" className="btn-primary mt-5 w-full">
My deliveries
</Link>
)}

{role === "admin" && (
<Link href="/admin" className="btn-primary mt-5 w-full">
Manage restaurants &amp; roles
</Link>
)}

<form action={signOut} className="mt-5">
<button type="submit" className="btn-secondary w-full">
Sign out
</button>
</form>

<Link
href="/"
className="mt-5 block text-center text-sm font-bold text-brand underline underline-offset-4"
>
Back to home
</Link>
</main>
);
}
