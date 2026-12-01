"use server";

// Server actions run on the server, so signing out clears the session
// where the session actually lives.
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function saveName(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const fullName = String(formData.get("full_name") ?? "").trim();
  if (!fullName) return { ok: false as const, error: "Name cannot be empty." };

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: fullName })
    .eq("id", user.id);

  if (error) {
    console.error("Could not save profile name:", error);
    return { ok: false as const, error: "Could not save name." };
  }

  revalidatePath("/account");
  return { ok: true as const, name: fullName };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}