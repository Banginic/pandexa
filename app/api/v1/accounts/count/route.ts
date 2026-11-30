import { createContext } from "@/server/context";
import { getTotalAccounts } from "@/features/account/procedures/get-total-accounts";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalAccounts(req, ctx);
}

