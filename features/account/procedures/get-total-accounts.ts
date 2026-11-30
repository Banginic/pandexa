import { and, count, eq } from "drizzle-orm";
import { z } from "zod";
import { createProcedure } from "@/server/procedure";
import { members } from "@/drizzle/schema";

export const getTotalAccounts = createProcedure({
  schema: z.object({ electionId: z.string().optional() }),
  protect: true,
  handler: async ({ context, input }) => {
    const filters = [];
    if (input.electionId) {
      filters.push(eq(members.electionId, input.electionId));
    }

    const total = await context.db
      .select({
        count: count(),
      })
      .from(members)
      .where(and(...filters));
    return {
      data: total[0]?.count ?? 0,
    };
  },
});
