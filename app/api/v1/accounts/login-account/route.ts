import { createContext } from "@/server/context";
import { getLoginAccount } from "@/features/account/procedures/get-login-account";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getLoginAccount(req, ctx);
}
