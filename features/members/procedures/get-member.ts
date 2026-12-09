import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { batches, members, posts, users } from "@/drizzle/schema";
import { z } from "zod";
import { TAGS } from "@/constants/tags";
import { redisGet, redisSet } from "@/lib/redis";

//................................................................................................
export const getMember = createProcedure({
  schema: z.object({ id: z.string() }),
  handler: async ({ context, input }) => {
    const cacheKey = `${TAGS.member}:${input.id}`;

    const cached = await redisGet(cacheKey);
    if (cached) {
      return cached;
    }
    //
    const data = await context.db
      .select({
        id: members.id,
        name: members.name,
        nickname: members.nickname,
        address: members.address,
        phone: members.phone,
        email: users.email,
        profilePhotoUrl: members.profilePhototUrl,
        coverPhototUrl: members.coverPhototUrl,
        profession: members.profession,
        gender: members.gender,
        batchName: batches.name,
        postName: posts.name,
        createdAt: members.createdAt,
        updatedAt: members.createdAt,
      })
      .from(members)
      .leftJoin(users, eq(users.id, members.userId))
      .leftJoin(batches, eq(batches.id, members.batchId))
      .leftJoin(posts, eq(posts.id, members.postId))
      .where(eq(members.slug, input.id))
      .limit(1);

    await redisSet(cacheKey, data, 86400);

    return { data };
  },
});
