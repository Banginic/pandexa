import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { projects } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const deleteProject = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),
  protectAdmin: true,

  handler: async ({ context, input }) => {
    const [existData] = await context.db
      .select({ ida: projects.id })
      .from(projects)
      .where(eq(projects.id, input.id))
      .limit(1);

    if (!existData) {
      return "NotFound";
    }

    await context.db.delete(projects).where(eq(projects.id, input.id));

    await redisDel(TAGS.project);

    return { data: [], status: 203 };
  },
});
