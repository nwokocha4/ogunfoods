// "My orders" — orders that are still in progress.
//
// Delivered orders move to the separate history page so the customer can
// see what is happening now without scrolling past finished orders.
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { listMyOrders } from "@/lib/orders";
import { LiveOrders } from "./live-orders";
import { OrderCard } from "./order-card";

export default async function MyOrdersPage() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const orders = await listMyOrders();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#FFFCF7] px-6 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
        My orders
      </h1>
      <LiveOrders channel="my-orders" />
      <p className="mt-2 text-sm leading-6 text-stone-500">
        Orders still on the move. Delivered ones live in your history.
      </p>
      <Link
        href="/orders/history"
        className="mt-3 text-sm font-bold text-emerald-800 underline"
      >
        See delivered order history
      </Link>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-stone-800">No orders yet</p>
          <p className="mt-1 text-sm leading-6 text-stone-500">
            When you place an order it will appear here with its reference.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            Browse restaurants
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
    </main>
  );
}
