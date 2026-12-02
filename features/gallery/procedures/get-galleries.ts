import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { galleries, users } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";
import { count, eq, sql } from "drizzle-orm";

//................................................................................................
export const getGalleries = createProcedure({
  schema: z.object({
    limit: z.number(),
    page: z.number(),
  }),

  handler: async ({ context, input }) => {
    const cacheKey = "gallery";

    const offset = (input.page - 1) * input.limit;

    const cached = await redisGet(cacheKey);

    if (cached) {
      return cached;
    }

    const data = await context.db
      .select({
        id: galleries.id,
        photo: galleries.photo,
        name: users.name,
      })
      .from(galleries)
      .leftJoin(users, eq(users.id, galleries.userId))
      .orderBy(sql`RANDOM()`)
      .limit(input.limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(galleries)
      .leftJoin(users, eq(users.id, galleries.userId));

    const payload = {
      data,
      pagination: {
        page: input.page,
        limit: input.limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / input.limit),
      },
    };

  

    await redisSet(cacheKey, payload, 86400);

    return payload;
  },
});
