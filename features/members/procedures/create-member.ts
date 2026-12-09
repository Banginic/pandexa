import { createProcedure } from "@/server/procedure";
import { members, users } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { and, eq } from "drizzle-orm";
import { TAGS } from "@/constants/tags";
import { MemberBackendSchema } from "../schemas/memberSchema";
import { hashPassword } from "@/lib/bcrypt";
import { slugify } from "@/lib/slugify";
import { invalidateMemberCache } from "../lib/invalidateMemberCache";

//................................................................................................
export const createMember = createProcedure({
  schema: MemberBackendSchema,
  handler: async ({ context, input }) => {
    const [exist] = await context.db
      .select()
      .from(members)
      .where(
        and(eq(members.name, input.name), eq(members.batchId, input.batchId)),
      )
      .limit(1);

    if (exist) {
      return "Exist";
    }

    const data = await context.db.transaction(async (tx) => {
      const [newUser] = await tx
        .insert(users)
        .values({
          name: input.name,
          role: "member",
          email: input.email,
          password: await hashPassword(input.password),
        })
        .returning();

      const newMember = await tx
        .insert(members)
        .values({
          name: input.name,
          slug: slugify(input.name),
          nickname: input.nickname?.trim() || null,
          address: input.address,
          profession: input.profession,
          batchId: input.batchId,
          postId: input.postId?.trim() || null,
          gender: input.gender,
          userId: newUser.id,
          phone: input.phone,
        })
        .returning();

      return newMember;
    });

    await invalidateMemberCache()

    return { data, status: 201 };
  },
});
