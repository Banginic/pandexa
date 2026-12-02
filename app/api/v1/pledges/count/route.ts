import { createContext } from "@/server/context";
import { getTotalPledges } from "@/features/pledges/procedures/get-total-pledges";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalPledges(req, ctx);
}

