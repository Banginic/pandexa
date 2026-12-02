import { createContext } from "@/server/context";
import { getTotalPosts } from "@/features/posts/procedures/get-total-posts";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalPosts(req, ctx);
}

