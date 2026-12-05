import Link from "next/link";
import type { Restaurant } from "@/lib/restaurants";
import { FoodTile } from "./food-tile";
import { Icon } from "./icons";

// The main browse card: image first, then the details that help someone
// decide where to eat. The whole card is one tap target.
export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <li>
      <Link
        href={`/restaurants/${restaurant.id}`}
        className="surface block overflow-hidden transition hover:-translate-y-0.5 hover:border-emerald-300"
      >
        <div className="relative h-40">
          <FoodTile
            name={restaurant.name}
            imageUrl={restaurant.image_url}
            className="h-full w-full"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-stone-800 shadow-sm">
            View menu
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-extrabold leading-tight tracking-tight text-stone-900">
              {restaurant.name}
            </h2>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-brand">
              <Icon name="arrow-right" className="h-4 w-4" />
            </span>
          </div>
          {restaurant.description && (
            <p className="mt-1.5 text-sm leading-6 text-stone-500">
              {restaurant.description}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-stone-500">
            {restaurant.address && (
              <span className="inline-flex items-center gap-1">
                <Icon name="pin" className="h-3.5 w-3.5" />
                {restaurant.address}
              </span>
            )}
            {restaurant.opening_hours && (
              <span className="inline-flex items-center gap-1">
                <Icon name="clock" className="h-3.5 w-3.5" />
                {restaurant.opening_hours}
              </span>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
}
