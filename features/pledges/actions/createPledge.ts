import { serverPost } from "@/components/index";
import { PledgeTypes } from "../types";
import { PledgeSchemaType } from "../schemas/pledgeSchema";

export async function createPledge(body: PledgeSchemaType) {
  return serverPost<PledgeTypes>({
    endpoint: "/pledges",
    method: "POST",
    body,
    title: "pledges",
  });
}
