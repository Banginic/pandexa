import { createContext } from "@/server/context";
import { getProfile } from "@/features/profiles/procedures/get-profile";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getProfile(req, ctx);
}
