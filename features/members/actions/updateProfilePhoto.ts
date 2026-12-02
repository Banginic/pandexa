import { serverPost } from "@/components/index";
import { MemberTypes } from "../types";

export function updateProfilePhoto(body: FormData, memberId: string) {
  return serverPost<MemberTypes>({
    body,
    endpoint: `/members/${memberId}/update-profile-photo`,
    method: "PATCH",
    title: "members",
  });
}
