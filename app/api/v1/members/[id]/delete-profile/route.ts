import { deleteProfile } from "@/features/members/procedures/delete-profile";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteProfile(req, ctx, paramsId);
}
