import { and, asc, count, eq, ilike, or } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { batches, members, posts, users } from "@/drizzle/schema";
import { MemberSearchParamsSchema } from "../schemas/memberSchema";

//................................................................................................
export const getMembers = createProcedure({
  schema: MemberSearchParamsSchema,
  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    const filters = [];

    if (input.batchId) {
      filters.push(eq(members.batchId, input.batchId));
    }

    if (input.postId) {
      filters.push(eq(members.postId, input.postId));
    }

    if (input.gender) {
      filters.push(eq(members.gender, input.gender));
    }

    if (input.query) {
      const search = `%${input.query.trim()}%`;

      filters.push(
        or(ilike(members.name, search), ilike(members.nickname, search))!,
      );
    }

    //
    const data = await context.db
      .select({
        id: members.id,
        slug: members.slug,
        name: users.name,
        nickname: members.nickname,
        profilePhotoUrl: members.profilePhototUrl,
        coverPhototUrl: members.coverPhototUrl,
        batchName: batches.name,
        postName: posts.name,
      })
      .from(members)
      .leftJoin(users, eq(users.id, members.userId))
      .leftJoin(batches, eq(batches.id, members.batchId))
      .leftJoin(posts, eq(posts.id, members.postId))
      .where(and(...filters))
    .order(asc(members.createdAt))
      .limit(input.limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(members)
      .leftJoin(users, eq(users.id, members.userId))
      .leftJoin(batches, eq(batches.id, members.batchId))
      .leftJoin(posts, eq(posts.id, members.postId))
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

    return payload;
  },
});
