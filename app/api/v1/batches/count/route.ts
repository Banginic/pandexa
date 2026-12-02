import { createContext } from "@/server/context";
import { getTotalBatches } from "@/features/batches/procedures/get-total-batches";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getTotalBatches(req, ctx);
}

