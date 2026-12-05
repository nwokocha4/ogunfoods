import { formatNaira } from "@/lib/money";
import { Icon } from "../ui/icons";
import { placeOrder } from "./actions";

// The delivery form stays separate so the checkout page can show the money
// breakdown at a glance. All fields still post to the same server action.
export function CheckoutForm({
areas,
total,
profile,
}: {
areas: { id: string; name: string }[];
total: number;
profile: { full_name: string | null; phone: string | null } | null;
}) {
return (
<form action={placeOrder} className="surface mt-5 p-5">
<div className="flex items-center gap-2">
<Icon name="pin" className="h-4 w-4 text-brand" />
<p className="section-title">Where should we deliver?</p>
</div>

<label htmlFor="name" className="mt-4 block text-sm font-bold text-stone-800">
Your name
</label>
<input
id="name"
name="name"
type="text"
autoComplete="name"
required
defaultValue={profile?.full_name?.trim() ?? ""}
placeholder="e.g. Adaeze Okafor"
className="input mt-2"
/>

<label htmlFor="phone" className="mt-4 block text-sm font-bold text-stone-800">
Phone number
</label>
<input
id="phone"
name="phone"
type="tel"
autoComplete="tel"
required
defaultValue={profile?.phone ?? ""}
placeholder="0803 123 4567"
className="input mt-2"
/>

<label htmlFor="address" className="mt-4 block text-sm font-bold text-stone-800">
Delivery address
</label>
<input
id="address"
name="address"
type="text"
autoComplete="street-address"
required
placeholder="House number, street"
className="input mt-2"
/>

<label htmlFor="area" className="mt-4 block text-sm font-bold text-stone-800">
Delivery area
</label>
<select id="area" name="area" required defaultValue="" className="input mt-2">
<option value="" disabled>
Choose an area
</option>
{areas.map((area) => (
<option key={area.id} value={area.id}>
{area.name}
</option>
))}
</select>

<label htmlFor="notes" className="mt-4 block text-sm font-bold text-stone-800">
Notes <span className="font-normal text-stone-400">(optional)</span>
</label>
<textarea
id="notes"
name="notes"
rows={2}
placeholder="e.g. Call when you arrive"
className="input mt-2"
/>

<button type="submit" className="btn-primary mt-5 w-full">
Place order · {formatNaira(total)}
<Icon name="arrow-right" className="h-4 w-4" />
</button>
</form>
);
}
