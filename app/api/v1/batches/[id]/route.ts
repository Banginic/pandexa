import { deleteBatch } from "@/features/batches/procedures/delete-batch";
import { createContext } from "@/server/context";


//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteBatch(req, ctx, paramsId);
}

