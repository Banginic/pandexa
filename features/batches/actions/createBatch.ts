import { serverPost } from "@/components/index";
import { BatchSchemaType } from "../schemas/batchSchema";
import { BatchTypes } from "../types";

export function createBatch(body: BatchSchemaType) {
  return serverPost<BatchTypes>({
    body,
    endpoint: "/batches",
    method: "POST",
    title: "batches",
  });
}
