import { createProcedure } from "@/server/procedure";
import { members, users } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { and, eq } from "drizzle-orm";
import { TAGS } from "@/constants/tags";
import { UpdateMemberSchema } from "../schemas/updateMemberSchema";
import { invalidateMemberCache } from "../lib/invalidateMemberCache";

//................................................................................................
export const updateMember = createProcedure({
  schema: UpdateMemberSchema,
  protectClient: true,
  handler: async ({ context, input }) => {
    const userId = await context.session?.user.id;
    if (!userId) {
      return "Unauthorized";
    }

    const [exist] = await context.db
      .select({
        id: members.id,
        slug: members.slug
      })
      .from(members)
      .where(and(eq(members.id, input.memberId), eq(members.userId, userId)))
      .limit(1);

    if (!exist) {
      return "NotFound";
    }

    const data = await context.db.transaction(async (tx) => {
      const [newUser] = await tx
        .update(users)
        .set({
          name: input.name,
          email: input.email,
        })

        .where(eq(users.id, userId))
        .returning();

      const newMember = await tx
        .update(members)
        .set({
          name: input.name,
          nickname: input.nickname ?? "",
          address: input.address,
          profession: input.profession,
          userId: newUser.id,
          phone: input.phone,
        })
        .where(eq(members.id, input.memberId))
        .returning();

        
        return newMember;
      });
      
      await invalidateMemberCache(exist.slug)

    return { data, status: 202 };
  },
});
