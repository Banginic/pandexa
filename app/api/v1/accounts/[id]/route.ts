import { deleteAccount } from "@/features/account/procedures/delete-account";
import { getAccount } from "@/features/account/procedures/get-account";
import { updateRole } from "@/features/account/procedures/update-role";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return getAccount(req, ctx, paramsId);
}

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteAccount(req, ctx, paramsId);
}
//  ------------------------------------------------------
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return updateRole(req, ctx, paramsId);
}
