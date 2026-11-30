import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { users } from "@/drizzle/schema";
import { z } from "zod";
import { sendClientDeletion } from "@/features/emails/actions/sendClientDeletionEmail";

//................................................................................................
export const deleteAccount = createProcedure({
  schema: z.object({ userId: z.string().min(1).optional() }),
  protect: true,
  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      return "Unauthorized";
    }

    // Check existing data
    const existData = await context.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
      })
      .from(users)
      .where(and(eq(users.id, userId)))
      .limit(1);

    if (existData.length === 0) {
      return "Unauthorized";
    }

    await context.db.delete(users).where(and(eq(users.id, userId)));

    // NOTIFY CLIENT=======================================
    await sendClientDeletion({
      name: existData[0].name,
      email: existData[0].email,
      address: "",
      country: "",
    });

    return { existData, status: 203 };
  },
});
