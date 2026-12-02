
import { createMember } from "@/features/members/procedures/create-member";
import { getMembers } from "@/features/members/procedures/get-members";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getMembers(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createMember(req, ctx);
}
