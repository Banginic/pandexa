import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { galleries } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";
import { sql } from "drizzle-orm";

//................................................................................................
export const getGalleries = createProcedure({
  schema: z.object({
    limit: z.number().optional(),
  }),

  handler: async ({ context, input }) => {
    const limit = input.limit ?? 12;
    const cacheKey = `gallery:${limit}`;

    const cached = await redisGet(cacheKey);

    if (cached) {
      return cached;
    }

    const data = await context.db
      .select()
      .from(galleries)
      .orderBy(sql`RANDOM()`)
      .limit(limit);

    const result = { data };

    await redisSet(cacheKey, result, 86400);

    return result;
  },
});