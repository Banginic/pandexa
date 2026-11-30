import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { galleries } from "@/drizzle/schema";
import { redisGet, redisSet } from "@/lib/redis";
import { eq } from "drizzle-orm";

//................................................................................................
export const getGalleries = createProcedure({
  schema: z.object({
    limit: z.number().optional(),
  }),

  handler: async ({ context, input }) => {
    const cacheKey = ["gallery", input.limit ?? 8 ].join(":");

    const cached = await redisGet<{
      data: typeof data;
    }>(cacheKey);

    if (cached) {
      return cached;
    }

    const data = await context.db
      .select()
      .from(galleries)
      .orderBy()
      .limit(input.limit ?? 12);

    await redisSet(cacheKey, data, 86400);

    return {
      data,
    };
  },
});
