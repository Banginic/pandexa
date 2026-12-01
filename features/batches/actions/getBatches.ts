import { clientFetch } from "@/components/index";
import { BatchTypes,  } from "../types";
import { BatchSearchParamsSchemaType } from "../schemas/batchSchema";

export async function getBatches(searchParams: BatchSearchParamsSchemaType) {
  const params = new URLSearchParams();

  Object.entries(searchParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  });

  return clientFetch<BatchTypes>({
    endpoint: "/batches",
    params: `&${params.toString()}`,
    method: "GET",
    title: "batches",
  });
}
