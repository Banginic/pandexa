import { createContext } from "@/server/context";
import { getTotalPhotos } from "@/features/gallery/procedures/get-total-photos";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalPhotos(req, ctx);
}

