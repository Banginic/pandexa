import { deleteGallery } from "@/features/gallery/procedures/delete-gallery";
import { createContext } from "@/server/context";


//  ------------------------------------------------------
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const paramsId = await params;
  const ctx = await createContext(req);
  return deleteGallery(req, ctx, paramsId);
}
