import { clientFetch } from "@/components/index";
import { AccountTypes } from "../types";

export async function getAccount(id: string) {
  return clientFetch<AccountTypes>({
    endpoint: `/accounts/${id}`,
    method: "GET",
    title: "account",
  });
}
