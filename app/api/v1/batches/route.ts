
import { createBatch } from "@/features/batches/procedures/create-batch";
import { getBatches } from "@/features/batches/procedures/get-batches";
import { createContext } from "@/server/context";

export async function GET(req: Request) {
  const ctx = await createContext(req);
  return getBatches(req, ctx);
}

export async function POST(req: Request) {
  const ctx = await createContext(req);
  return createBatch(req, ctx);
}
