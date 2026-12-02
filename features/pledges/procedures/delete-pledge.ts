import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { pledges } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const deletePledge = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    const [existData] = await context.db
      .select({ ida: pledges.id })
      .from(pledges)
      .where(eq(pledges.id, input.id))
      .limit(1);

    if (!existData) {
      return "NotFound";
    }

    await context.db.delete(pledges).where(eq(pledges.id, input.id));

    await redisDel(TAGS.pledge);

    return { data: [], status: 203 };
  },
});
