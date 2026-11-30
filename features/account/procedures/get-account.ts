import { desc, eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { branches, elections, members, users } from "@/drizzle/schema";

//................................................................................................
export const getAccount = createProcedure({
  schema: z.object({
    id: z.string(),
  }),
  protect: true,
  handler: async ({ context, input }) => {
    // Get members
    const data = await context.db
      .select({
        id: members.id,
        name: members.name,
        phone: members.phone,
        address: members.address,
        country: members.country,
        votingLocation: members.votingLocation,
        gender: members.gender,
        branchName: branches.name,
        electionTitle: elections.title,
        email: users.email,
        userId: users.id,
        role: users.role,
        createdAt: members.createdAt,
      })
      .from(members)
      .leftJoin(users, eq(users.id, members.userId))
      .leftJoin(branches, eq(branches.id, members.branchId))
      .leftJoin(elections, eq(elections.id, members.electionId))
      .where(eq(members.id, input.id))
      .orderBy(desc(members.createdAt))
      .limit(1);

    return { data };
  },
});
