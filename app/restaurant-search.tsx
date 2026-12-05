"use client";

// Search stays on the device: no request, no delay, and it works while
// offline. It only filters the restaurants already shown on the home page.
import { useMemo, useState } from "react";
import type { Restaurant } from "@/lib/restaurants";
import { RestaurantCard } from "./ui/restaurant-card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icons";

export function RestaurantSearch({
  restaurants,
}: {
  restaurants: Restaurant[];
}) {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return restaurants;
    return restaurants.filter((restaurant) =>
      [restaurant.name, restaurant.description, restaurant.address].some(
        (field) => field?.toLowerCase().includes(term),
      ),
    );
  }, [query, restaurants]);

  return (
    <>
      <div className="relative mt-5">
        <Icon
          name="search"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search restaurants"
          aria-label="Search restaurants"
          className="input input-with-icon"
        />
      </div>

      <div className="mt-5 flex items-center justify-between">
        <h2 className="section-title">Restaurants near you</h2>
        <span className="text-xs font-bold text-stone-400">
          {matches.length} {matches.length === 1 ? "place" : "places"}
        </span>
      </div>

      {matches.length === 0 ? (
        <EmptyState
          icon="search"
          title="No match found"
          description="Try a different name or clear your search to see every restaurant."
        />
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {matches.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </ul>
      )}
    </>
  );
}
