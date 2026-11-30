import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { members, users } from "@/drizzle/schema";
import { AccountSchema } from "../schemas/accountSchema";

//................................................................................................
export const updateAccount = createProcedure({
  schema: AccountSchema,
  protect: true,
  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Unauthorized");
    }

    // Check existing data
    const existData = await context.db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (existData.length === 0) {
      return "NotFound";
    }

    const data = await context.db
      .update(members)
      .set({
        name: input.name,
        phone: input.phone,
        address: input.address,
        country: input.country,
       
      }).where(eq(members.userId, userId))
      .returning();

    return { data, status: 202 };
  },
});
