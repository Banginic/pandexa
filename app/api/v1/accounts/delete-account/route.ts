import { createContext } from "@/server/context";
import { deleteAccount } from "@/features/account/procedures/delete-account";

export async function DELETE(req: Request) {
  const ctx = await createContext(req);
  return deleteAccount(req, ctx);
}
