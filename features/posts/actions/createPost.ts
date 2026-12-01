import { serverPost } from "@/components/index";
import { PostTypes } from "../types";
import { PostSchemaType } from "../schemas/postSchema";

export function createPost(body: PostSchemaType) {
  return serverPost<PostTypes>({
    body,
    endpoint: "/posts",
    method: "POST",
    title: "posts",
  });
}
