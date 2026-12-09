import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { batches, members, posts, users } from "@/drizzle/schema";

//................................................................................................
export const getMemberProfile = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required" }).optional(),
  }),
  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user?.id;
    if (!userId) {
      throw new Error("User not authenticated");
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
      .where(eq(members.userId, userId))
      .limit(1);

    return { data };
  },
});
