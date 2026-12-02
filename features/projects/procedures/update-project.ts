import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { projects } from "@/drizzle/schema";

//................................................................................................
export const updateProject = createProcedure({
  schema: z.object({
    status: z.string(),
    id: z.string(),
  }),
  protectAdmin: true,
  handler: async ({ context, input }) => {
    // guard against duplicate Academic Year entries for the
    const [existing] = await context.db
      .select({ id: projects.id })
      .from(projects)
      .where(eq(projects.id, input.id))
      .limit(1);

    if (!existing) {
      return "NotFound";
    }

    const data = await context.db
      .update(projects)
      .set({
        isActive: input.status === "active",
      })
      .where(eq(projects.id, input.id))
      .returning();

    return { data, status: 202 };
  },
});
