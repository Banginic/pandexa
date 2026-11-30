import { serverPost } from "@/components/index";
import { AccountTypes } from "../types";

export async function updateRole(body: { role: string; id: string }) {
  return serverPost<AccountTypes>({
    endpoint: `/accounts/${body.id}`,
    method: "PATCH",
    body,
    title: "account",
  });
}
