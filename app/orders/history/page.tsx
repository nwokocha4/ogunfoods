// Delivered orders, kept off the main Orders page.
//
// A customer can still open any past order from here: the reference, what
// they bought and the delivery details all stay on the order page.
import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { listMyOrders } from "@/lib/orders";
import { LiveOrders } from "../live-orders";
import { OrderCard } from "../order-card";

export default async function OrderHistoryPage() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const orders = await listMyOrders({ history: true });

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#FFFCF7] px-6 py-10">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
        My orders
      </p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-stone-900">
        Order history
      </h1>
      <LiveOrders channel="order-history" />
      <p className="mt-2 text-sm leading-6 text-stone-500">
        Delivered orders only. Anything still on the move stays on the Orders
        page.
      </p>
      <Link href="/orders" className="mt-3 text-sm font-bold text-emerald-800 underline">
        ← Back to orders
      </Link>

      {orders.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold text-stone-800">No delivered orders yet</p>
          <p className="mt-1 text-sm leading-6 text-stone-500">
            Once an order is delivered, you will find it here.
          </p>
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
