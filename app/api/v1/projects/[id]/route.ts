import { deleteProject } from "@/features/projects/procedures/delete-project";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteProject(req, ctx, paramsId);
}
