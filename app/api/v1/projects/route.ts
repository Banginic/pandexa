import { createProject } from "@/features/projects/procedures/create-project";
import { getProjects } from "@/features/projects/procedures/get-projects";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getProjects(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createProject(req, ctx);
}
