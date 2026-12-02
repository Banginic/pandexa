
import { getMemberGalleries } from "@/features/gallery/procedures/get-member-galleries";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getMemberGalleries(req, ctx);
}

