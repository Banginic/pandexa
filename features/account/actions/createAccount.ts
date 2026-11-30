import { serverPost } from "@/components/index";
import { AccountTypes } from "../types";
import { AccountBackendSchemaType } from "../schemas/accountSchema";

export async function createAccount(body: AccountBackendSchemaType) {
  return serverPost<AccountTypes>({
    endpoint: "/accounts",
    method: "POST",
    body,
    title: "account",
  });
}
