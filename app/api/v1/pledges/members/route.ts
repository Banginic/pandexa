
import { getMemberPledges } from "@/features/pledges/procedures/get-member-pledges";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getMemberPledges(req, ctx);
}
