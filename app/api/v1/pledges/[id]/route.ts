import { deletePledge } from "@/features/pledges/procedures/delete-pledge";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deletePledge(req, ctx, paramsId);
}
