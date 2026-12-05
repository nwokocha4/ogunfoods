"use client";

// The bottom tab bar. It highlights the screen you are on so people always
// know where they are. Admin and agent screens sit under Account.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./ui/icons";

const tabs: { href: string; label: string; icon: IconName }[] = [
{ href: "/", label: "Home", icon: "home" },
{ href: "/orders", label: "Orders", icon: "receipt" },
{ href: "/cart", label: "Cart", icon: "bag" },
{ href: "/account", label: "Account", icon: "user" },
];

function isActive(pathname: string, href: string): boolean {
if (href === "/") return pathname === "/";
if (href === "/account") {
return pathname.startsWith("/account") || pathname.startsWith("/admin") || pathname.startsWith("/agent");
}
return pathname.startsWith(href) || (href === "/cart" && pathname === "/checkout");
}

export function Nav() {
const pathname = usePathname();

return (
<nav
aria-label="Main navigation"
className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 backdrop-blur-md"
>
<div className="mx-auto grid w-full max-w-md grid-cols-4 pb-[env(safe-area-inset-bottom)]">
{tabs.map((tab) => {
const active = isActive(pathname, tab.href);
return (
<Link
key={tab.href}
href={tab.href}
aria-current={active ? "page" : undefined}
className={
"flex min-h-16 flex-col items-center justify-center gap-1 px-1 pt-2 pb-3 text-[11px] font-extrabold transition " +
(active ? "text-brand" : "text-stone-500 hover:text-brand")
}
>
<span
className={
"flex h-8 w-12 items-center justify-center rounded-full transition " +
(active ? "bg-emerald-50" : "bg-transparent")
}
>
<Icon name={tab.icon} className="h-5 w-5" />
</span>
{tab.label}
</Link>
);
})}
</div>
</nav>
);
}
