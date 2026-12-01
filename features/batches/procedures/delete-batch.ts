import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { db } from "@/drizzle";
import { batches } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const deleteBatch = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    // Find existing data

    const data = await context.db
      .select({ id: batches.id,  })
      .from(batches)
      .where(eq(batches.id, input.id))
      .limit(1);

    if (data.length === 0) {
      return "NotFound";
    }



    await db.delete(batches).where(eq(batches.id, input.id));

    await redisDel(TAGS.batch);

    return { data: [], status: 203 };
  },
});
