import { serverPost } from "@/components/index";
import { MemberTypes } from "../types";
import { UpdateMemberSchemaType } from "../schemas/updateMemberSchema";

export function updateMember(body: UpdateMemberSchemaType) {
  return serverPost<MemberTypes>({
    body,
    endpoint: `/members/${body.memberId}`,
    method: "PATCH",
    title: "members",
  });
}
