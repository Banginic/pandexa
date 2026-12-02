import { createContext } from "@/server/context";
import { getTotalMembers } from "@/features/members/procedures/get-total-members";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalMembers(req, ctx);
}

