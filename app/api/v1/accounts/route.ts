

import { createContext } from "@/server/context";
import { createAccount } from "@/features/account/procedures/create-account";
import { getAccounts } from "@/features/account/procedures/get-accounts";
import { updateAccount } from "@/features/account/procedures/update-account";


export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getAccounts(req, ctx);
}



export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createAccount(req, ctx);
}

export async function PATCH(req: Request) {
  const ctx = await createContext(req);
  return updateAccount(req, ctx);
}



