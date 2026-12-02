import { createProcedure } from "@/server/procedure";
import { pledges, projects } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { count, eq } from "drizzle-orm";
import { TAGS } from "@/constants/tags";
import { PledgeBackendSchema } from "../schemas/pledgeSchema";

//................................................................................................
export const createPledge = createProcedure({
  schema: PledgeBackendSchema,
  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please Login to add photo");
    }

    const parsedDate = new Date(input.date);

    // Check user's existing
    const [result] = await context.db
      .select({ total: count() })
      .from(projects)
      .where(eq(projects.id, input.projectId));

    if (!result) {
      throw new Error("NO Project Available");
    }

    // Save gallery photo
    const data = await context.db
      .insert(pledges)
      .values({
        amount: input.amount,
        date: parsedDate,
        projectId: input.projectId,
        userId,
      })
      .returning();

    // Clear gallery cache
    await redisDel(TAGS.pledge);

    return { data, status: 201 };
  },
});
