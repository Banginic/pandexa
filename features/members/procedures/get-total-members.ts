import { count } from "drizzle-orm";
import { z } from "zod";
import { createProcedure } from "@/server/procedure";
import { members } from "@/drizzle/schema";

export const getTotalMembers = createProcedure({
  schema: z.object({}),
  protectAdmin: true,
  handler: async ({ context }) => {
    const total = await context.db
      .select({
        count: count(),
      })
      .from(members);
    return {
      data: total[0]?.count ?? 0,
    };
  },
});
