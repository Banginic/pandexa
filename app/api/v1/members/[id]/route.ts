import { getMember } from "@/features/members/procedures/get-member";
import { updateMember } from "@/features/members/procedures/update-member";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return updateMember(req, ctx, paramsId);
}
//  ------------------------------------------------------
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return getMember(req, ctx, paramsId);
}
