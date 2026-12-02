
import { updateProfilePhoto } from "@/features/members/procedures/update-profile-photo";
import { createContext } from "@/server/context";

export async function PATCH(req: Request) {
  const ctx = await createContext(req);
  return updateProfilePhoto(req, ctx);
}
