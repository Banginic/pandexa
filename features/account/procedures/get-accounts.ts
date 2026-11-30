import { and, desc, count, eq, ilike } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { branches, members, users } from "@/drizzle/schema";

export const getAccounts = createProcedure({
  schema: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    gender: z.string().optional(),
    query: z.string().optional(),

    role: z.enum(["user", "election_committee"]).optional(),
    votingLocation: z.string().optional(),
  }),

  protect: true,

  handler: async ({ context, input }) => {
    const page = input.page ?? 1;
    const limit = input.limit ?? 20;

    const offset = (page - 1) * limit;

    // Filters
    const filters = [];

    if (input.gender) {
      filters.push(eq(members.gender, input.gender));
    }

    if (input.votingLocation) {
      filters.push(eq(members.votingLocation, input.votingLocation));
    }

    if (input.query?.trim()) {
      filters.push(ilike(members.name, `%${input.query.trim()}%`));
    }

    if (input.role) {
      filters.push(eq(users.role, input.role));
    }

    // Get members
    const data = await context.db
      .select({
        id: members.id,
        userId: users.id,
        name: members.name,
        email: users.email,
        phone: members.phone,
        address: members.address,
        branchName: branches.name,
        gender: members.gender,
        votingLocation: members.votingLocation,
        role: users.role,
      })
      .from(members)
      .innerJoin(users, eq(users.id, members.userId))
      .innerJoin(branches, eq(branches.id, members.branchId))

      .where(and(...filters))
      .orderBy(desc(members.createdAt))
      .limit(limit)
      .offset(offset);

    // Count total
    const total = await context.db
      .select({
        count: count(),
      })
      .from(members)
      .innerJoin(users, eq(users.id, members.userId))
      .where(and(...filters));

    return {
      data,
      pagination: {
        page,
        limit,
        total: total[0].count,
        totalPages: Math.ceil(total[0].count / limit),
      },
    };
  },
});
