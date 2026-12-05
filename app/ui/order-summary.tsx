import { formatNaira } from "@/lib/money";

// The same money breakdown on checkout and on an placed order. Prices come
// from the server, so this component only lays them out.
export type SummaryLine = {
quantity: number;
item_name: string;
unit_price: number;
};

export function OrderSummary({
lines,
subtotal,
deliveryFee,
serviceFee,
total,
serviceFeeLabel = "Service fee",
}: {
lines: SummaryLine[];
subtotal: number;
deliveryFee: number;
serviceFee: number;
total: number;
serviceFeeLabel?: string;
}) {
return (
<div className="surface p-5">
<p className="section-title">Your order</p>
<ul className="mt-3 space-y-1.5">
{lines.map((line, index) => (
<li
key={`${line.item_name}-${index}`}
className="flex items-start justify-between gap-3 text-sm text-stone-600"
>
<span>
{line.quantity} × {line.item_name}
</span>
<span className="shrink-0 font-bold text-stone-900">
{formatNaira(line.unit_price * line.quantity)}
</span>
</li>
))}
</ul>
<div className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
<div className="flex items-center justify-between gap-3 text-stone-600">
<span>Food subtotal</span>
<span className="font-bold text-stone-900">{formatNaira(subtotal)}</span>
</div>
<div className="flex items-center justify-between gap-3 text-stone-600">
<span>Delivery fee</span>
<span className="font-bold text-stone-900">{formatNaira(deliveryFee)}</span>
</div>
<div className="flex items-center justify-between gap-3 text-stone-600">
<span>{serviceFeeLabel}</span>
<span className="font-bold text-stone-900">{formatNaira(serviceFee)}</span>
</div>
<div className="flex items-center justify-between gap-3 border-t border-line pt-3 text-base font-black text-stone-900">
<span>Total</span>
<span>{formatNaira(total)}</span>
</div>
</div>
</div>
);
}
