import { and, desc, count, eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { members, pledges, projects, users } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const getPledges = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    projectId: z.string().optional(),
  }),

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const cacheKey = TAGS.pledge;

    const cached = await redisGet<{
      data: typeof data;
      pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
      };
    }>(cacheKey);

    if (cached) {
      return cached;
    }

    // Filters
    const filters = [];

    //
    if (input.projectId) {
      filters.push(eq(pledges.projectId, input.projectId));
    }

    // Get pledges
    const data = await context.db
      .select({
        id: pledges.id,
        userName: users.name,
        projectName: projects.title,
        amount: pledges.amount,
        message: pledges.message,
        phone: members.phone,
        data: pledges.date,
        createdAt: pledges.createdAt,
      })
      .from(pledges)
      .leftJoin(users, eq(users.id, pledges.userId))
      .leftJoin(projects, eq(projects.id, pledges.projectId))
      .leftJoin(members, eq(members.userId, users.id))
      .where(and(...filters))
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
      .where(and(...filters));

    const payload = {
      data,
      pagination: {
        page: input.page,
        limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / limit),
      },
    };
    await redisSet(cacheKey, payload, 86400);

    return payload;
  },
});
