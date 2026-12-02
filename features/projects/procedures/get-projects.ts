import {  desc, count,} from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { projects } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const getProjects = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    projectId: z.string().optional(),
  }),

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const cacheKey = TAGS.project;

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

    // Get projects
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
      .orderBy(desc(projects.createdAt))
      .limit(limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(projects);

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
