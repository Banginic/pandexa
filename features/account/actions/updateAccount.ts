import { serverPost } from "@/components/index";
import { AccountTypes } from "../types";
import {  AccountSchemaType } from "../schemas/accountSchema";

export async function updateAccount(body: AccountSchemaType) {
  return serverPost<AccountTypes>({
    endpoint: "/accounts",
    method: "PATCH",
    body,
    title: "account",
  });
}
