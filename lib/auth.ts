import { headers } from "next/headers";
import { whopsdk } from "@/lib/whop";

export async function requireWhopUser() {
  const hdrs = await headers();
  const { userId } = await whopsdk.verifyUserToken(hdrs);

  return { userId };
}
