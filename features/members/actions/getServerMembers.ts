import { serverFetch } from "@/components/index";
import { MemberSearchParamsSchemaType } from "../schemas/memberSchema";
import { MemberTypes } from "../types";

export async function getServerMembers(
  searchParams: MemberSearchParamsSchemaType,
) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return serverFetch<MemberTypes>({
    endpoint: "/members",
    params: `&${params.toString()}`,
    method: "GET",
    title: "members",
  });
}
