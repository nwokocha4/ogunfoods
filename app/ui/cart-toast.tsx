"use client";

// A short-lived notification that stays on screen while the customer
// keeps scrolling the menu. It appears when the menu URL has ?added=.
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";

export function CartToast({
itemName,
clearUrl,
}: {
itemName?: string;
clearUrl: string;
}) {
const [visible, setVisible] = useState(Boolean(itemName));

useEffect(() => {
if (!itemName) return;

// Remove ?added so a refresh does not show the same notification again.
window.history.replaceState(null, "", clearUrl);

const timer = window.setTimeout(() => setVisible(false), 5000);
return () => window.clearTimeout(timer);
}, [itemName, clearUrl]);

if (!visible || !itemName) return null;

return (
<div
role="status"
aria-live="polite"
className="surface fixed inset-x-4 bottom-20 z-[60] mx-auto flex max-w-md items-center gap-3 p-4 shadow-xl"
>
<span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-brand">
<Icon name="check" className="h-5 w-5" />
</span>
<div className="min-w-0 flex-1">
<p className="text-sm font-extrabold text-stone-900">Added to cart</p>
<p className="truncate text-xs text-stone-500">{itemName}</p>
</div>
<Link href="/cart" className="shrink-0 text-xs font-extrabold text-brand underline underline-offset-2">
View cart
</Link>
<button
type="button"
onClick={() => setVisible(false)}
aria-label="Dismiss notification"
className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
>
×
</button>
</div>
);
}
