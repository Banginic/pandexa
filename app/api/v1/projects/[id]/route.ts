import { deleteProject } from "@/features/projects/procedures/delete-project";
import { getProject } from "@/features/projects/procedures/get-project";
import { updateProject } from "@/features/projects/procedures/update-project";
import { createContext } from "@/server/context";

//  ------------------------------------------------------
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return getProject(req, ctx, paramsId);
}
//  ------------------------------------------------------
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return updateProject(req, ctx, paramsId);
}
//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteProject(req, ctx, paramsId);
}
