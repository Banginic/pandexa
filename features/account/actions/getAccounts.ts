import { clientFetch } from "@/components/index";
import { AccountSearchParamsType, AccountTypes, } from "../types";

export async function getAccounts(searchParams: AccountSearchParamsType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return clientFetch<AccountTypes>({
    endpoint: "/accounts",
    params: `&${params.toString()}`,
    method: "GET",
    title: "accounts",
  });
}
