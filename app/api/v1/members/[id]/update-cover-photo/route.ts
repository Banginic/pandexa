
import { updateCoverPhoto } from "@/features/members/procedures/update-cover-photo";
import { createContext } from "@/server/context";

export async function PATCH(req: Request) {
  const ctx = await createContext(req);
  return updateCoverPhoto(req, ctx);
}
