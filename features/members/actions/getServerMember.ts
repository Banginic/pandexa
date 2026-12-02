import { serverFetch } from "@/components/index";
import { MemberTypes } from "../types";

export async function getServerMember(slug: string) {
  return serverFetch<MemberTypes>({
    endpoint: `/members/${slug}`,
    method: "GET",
    title: "members",
  });
}
