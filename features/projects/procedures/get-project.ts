import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { projects } from "@/drizzle/schema";

//................................................................................................
export const getProject = createProcedure({
  schema: z.object({
    id: z.string(),
  }),

  handler: async ({ context, input }) => {
    // Get project
    const data = await context.db
      .select({
        id: projects.id,
        title: projects.title,
        description: projects.description,
        isActive: projects.isActive,
        photoUrl: projects.photoUrl,
        date: projects.date,
        createdAt: projects.createdAt,
      })

      .from(projects)
      .where(eq(projects.id, input.id))
      .limit(1);

    return { data };
  },
});
