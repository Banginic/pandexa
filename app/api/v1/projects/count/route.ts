import { createContext } from "@/server/context";
import { getTotalProjects } from "@/features/projects/procedures/get-total-projects";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalProjects(req, ctx);
}

