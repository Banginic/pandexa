import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { users } from "@/drizzle/schema";
import { z } from "zod";

export const updateRole = createProcedure({
  schema: z.object({
    role: z.enum(["user", "election_committee"]),
    id: z.string().uuid(),
  }),

  protectAdmins: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Unauthorized");
    }

    // Check existing user
    const existData = await context.db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.id, input.id))
      .limit(1);

    if (existData.length === 0) {
      return "NotFound";
    }

    // Update role
    const data = await context.db
      .update(users)
      .set({
        role: input.role,
      })
      .where(eq(users.id, input.id))
      .returning();

    return {
      data,
      status: 202,
    };
  },
});