import { desc, count, eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { pledges, projects, users } from "@/drizzle/schema";

//................................................................................................
export const getMemberPledges = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    projectId: z.string().optional(),
  }),

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const userId = context.session?.user.id;
    if (!userId) {
      throw new Error("Unauthorized.. Please login");
    }

    // Get pledges
    const data = await context.db
      .select({
        id: pledges.id,
        userName: users.name,
        projectName: projects.title,
        amount: pledges.amount,
        data: pledges.date,
        createdAt: pledges.createdAt,
      })
      .from(pledges)
      .leftJoin(users, eq(users.id, pledges.userId))
      .leftJoin(projects, eq(projects.id, pledges.projectId))
      .where(eq(users.id, userId))
      .orderBy(desc(pledges.createdAt))
      .limit(limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(pledges)
      .leftJoin(users, eq(users.id, pledges.userId))
      .leftJoin(projects, eq(projects.id, pledges.projectId))
      .where(eq(users.id, userId));

    const payload = {
      data,
      pagination: {
        page: input.page,
        limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / limit),
      },
    };

    return payload;
  },
});
