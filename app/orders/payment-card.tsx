import type { BankDetails, Order } from "@/lib/orders";
import { formatNaira } from "@/lib/money";
import { Icon } from "../ui/icons";

// Bank transfer details only show while payment is still unverified.
export function PaymentCard({
order,
bank,
}: {
order: Order;
bank: BankDetails;
}) {
const rows = [
{ label: "Bank", value: bank.bank_name ?? "—" },
{ label: "Account number", value: bank.account_number ?? "—" },
{ label: "Account name", value: bank.account_name ?? "—" },
{ label: "Narration", value: order.reference },
];

return (
<section className="notice-warn mt-5">
<p className="text-xs font-extrabold uppercase tracking-[0.18em]">
Pay this amount
</p>
<p className="mt-1 text-3xl font-black tracking-tight">
{formatNaira(order.total)}
</p>

<p className="mt-4 text-sm leading-6">
Transfer the amount above and put{" "}
<span className="font-extrabold">{order.reference}</span> in the
narration. Payment was not confirmed yet, so nothing will be
purchased until we see it.
</p>

<dl className="mt-4 space-y-2 rounded-xl bg-white/70 p-4 text-sm">
{rows.map((row) => (
<div key={row.label} className="flex items-start justify-between gap-3">
<dt className="text-stone-600">{row.label}</dt>
<dd className="text-right font-extrabold text-stone-900">
{row.value}
</dd>
</div>
))}
</dl>

<p className="mt-3 flex items-center gap-2 text-xs font-bold">
<Icon name="shield" className="h-4 w-4 shrink-0" />
Thank you, {order.customer_name}. We will update this page as soon
as your payment is confirmed.
</p>
</section>
);
}
