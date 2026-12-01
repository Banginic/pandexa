
import { createMember } from "@/features/members/procedures/create-member";
import { createPost } from "@/features/posts/procedures/create-post";
import { getPosts } from "@/features/posts/procedures/get-posts";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getPosts(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createMember(req, ctx);
}
