import { clientFetch } from "@/components/index";
import { MemberTypes } from "../types";

export async function getMemberProfile(userId: string) {
  return clientFetch<MemberTypes>({
    endpoint: `/members/profiles/${userId}`,
    method: "GET",
    title: "members",
  });
}
