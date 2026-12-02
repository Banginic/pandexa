import { serverPost } from "@/components/index";
import { MemberTypes } from "../types";


export function updateCoverPhoto(body: FormData, memberId: string) {
  return serverPost<MemberTypes>({
    body,
    endpoint: `/members/${memberId}/update-cover-photo`,
    method: "PATCH",
    title: "members",
  });
}
