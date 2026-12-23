import { redirect } from "next/navigation";
import { hasSupabase } from "./supabase/public";
import { createClient } from "./supabase/server";

export async function getUser() {
  if (!hasSupabase()) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  return user;
}
