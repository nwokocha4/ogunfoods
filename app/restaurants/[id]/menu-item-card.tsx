import { formatNaira } from "@/lib/money";
import type { MenuItem } from "@/lib/restaurants";
import { FoodTile } from "../../ui/food-tile";
import { Icon } from "../../ui/icons";
import { addToCart } from "./actions";

// One dish, with the photo and price up front and one clear add button.
export function MenuItemCard({
item,
restaurantId,
}: {
item: MenuItem;
restaurantId: string;
}) {
return (
<li className="surface overflow-hidden">
<div className="relative h-36">
<FoodTile
name={item.name}
imageUrl={item.image_url}
className="h-full w-full"
/>
</div>
<div className="p-5">
<div className="flex items-start justify-between gap-3">
<h2 className="text-base font-extrabold leading-tight tracking-tight text-stone-900">
{item.name}
</h2>
<p className="shrink-0 text-base font-extrabold text-stone-900">
{formatNaira(item.price)}
</p>
</div>
{item.description && (
<p className="mt-1.5 text-sm leading-6 text-stone-500">
{item.description}
</p>
)}
{!item.is_available ? (
<p className="mt-3 inline-flex rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-500">
Currently unavailable
</p>
) : (
<form action={addToCart} className="mt-4">
<input type="hidden" name="restaurant_id" value={restaurantId} />
<input type="hidden" name="menu_item_id" value={item.id} />
<button type="submit" className="btn-primary w-full">
Add to cart
<Icon name="plus" className="h-4 w-4" />
</button>
</form>
)}
</div>
</li>
);
}
