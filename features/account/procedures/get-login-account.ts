import { desc, eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { branches, elections, members, users } from "@/drizzle/schema";

//................................................................................................
export const getLoginAccount = createProcedure({
  schema: z.object({}),

  handler: async ({ context, input }) => {

    const userId = context.session?.user.id;
    if (!userId) {
      throw Error("Unauthorized");
    }
    // Get member
    const data = await context.db
      .select({
        name: members.name,
        email: users.email,
        phone: members.phone,
        gender: members.gender,
        address: members.address,
        electionId: members.electionId,
        branchName: branches.name,
        country: members.country,
        votingLocation: members.votingLocation,
        createdAt: members.createdAt,
      })
      .from(members)
      .leftJoin(users, eq(users.id, members.userId))
      .leftJoin(branches, eq(branches.id, members.branchId))
      .where(eq(members.userId, userId))
      .orderBy(desc(members.createdAt))
      .limit(1);
  

    return { data };
  },
});
