import { serverPost } from "@/components/index";
import { MemberTypes } from "../types";
import { MemberBackendSchemaType } from "../schemas/memberSchema";


export function createMember(body: MemberBackendSchemaType) {
  return serverPost<MemberTypes>({
    body,
    endpoint: "/members",
    method: "POST",
    title: "members",
  });
}
