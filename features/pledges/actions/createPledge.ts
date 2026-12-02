import { serverPost } from "@/components/index";
import { PledgeTypes } from "../types";
import { PledgeBackendSchemaType } from "../schemas/pledgeSchema";

export async function createPledge(body: PledgeBackendSchemaType) {
  return serverPost<PledgeTypes>({
    endpoint: "/pledges",
    method: "POST",
    body,
    title: "pledges",
  });
}
