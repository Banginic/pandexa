import { clientFetch } from "@/components/index";
import { MemberTypes } from "../types";
import { MemberSearchParamsSchemaType } from "../schemas/memberSchema";

export async function getMembers(searchParams: MemberSearchParamsSchemaType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  });

  return clientFetch<MemberTypes>({
    endpoint: "/members",
    params: `&${params.toString()}`,
    method: "GET",
    title: "members",
  });
}
