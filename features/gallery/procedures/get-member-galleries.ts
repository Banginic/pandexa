import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { galleries } from "@/drizzle/schema";
import { desc, eq } from "drizzle-orm";

//................................................................................................
export const getMemberGalleries = createProcedure({
  schema: z.object({
    limit: z.number().optional(),
  }),
  protect: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please Login to view your galleries");
    }

    const data = await context.db
      .select()
      .from(galleries)
      .where(eq(galleries.userId, userId))
      .orderBy(desc(galleries.createdAt))
      .limit(input.limit ?? 2);

    return { data };
  },
});