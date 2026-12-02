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
