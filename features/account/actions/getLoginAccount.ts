import { clientFetch } from "@/components/index";
import { AccountTypes } from "../types";

export async function getLoginAccount() {
  return clientFetch<AccountTypes>({
    endpoint: "/accounts/login-account",
    method: "GET",
    title: "login account",
  });
}
