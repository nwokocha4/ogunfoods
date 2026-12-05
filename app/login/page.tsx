// Login page. Sign in with a Nigerian phone number, then a 6-digit code.
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../ui/icons";
import { LoginFlow } from "./login-flow";

export const metadata: Metadata = {
title: "Sign in — Foodrun",
};

export default function LoginPage() {
return (
<main className="page flex flex-col justify-center">
<section className="hero">
<div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1.5 text-xs font-extrabold">
<Icon name="spark" className="h-3.5 w-3.5" />
Foodrun
</div>
<h1 className="mt-5 text-3xl font-black leading-tight tracking-tight">
Welcome back.
</h1>
<p className="mt-2 text-sm leading-6 text-white/80">
We send a 6-digit code to your phone. No password to remember.
</p>
</section>

<div className="mt-5">
<LoginFlow />
</div>

<p className="mt-5 text-center text-xs leading-5 text-stone-500">
You can browse restaurants without signing in. We ask for this at
checkout.
</p>
<Link
href="/"
className="mt-4 block text-center text-sm font-bold text-brand underline underline-offset-4"
>
Back to restaurants
</Link>
</main>
);
}
