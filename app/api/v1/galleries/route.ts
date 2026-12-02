
import { createGallery } from "@/features/gallery/procedures/create-gallery";
import { getGalleries } from "@/features/gallery/procedures/get-galleries";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getGalleries(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createGallery(req, ctx);
}
