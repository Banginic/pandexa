
import { createPledge } from "@/features/pledges/procedures/create-pledge";
import { getPledges } from "@/features/pledges/procedures/get-pledges";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getPledges(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createPledge(req, ctx);
}
