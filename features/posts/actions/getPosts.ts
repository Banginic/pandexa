import { clientFetch } from "@/components/index";
import {  PostTypes,  } from "../types";
import { PostSearchParamsSchemaType } from "../schemas/postSchema";

export async function getPosts(searchParams: PostSearchParamsSchemaType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  });

  return clientFetch<PostTypes>({
    endpoint: "/posts",
    params: `&${params.toString()}`,
    method: "GET",
    title: "posts",
  });
}
