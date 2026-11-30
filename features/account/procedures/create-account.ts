import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { elections, members, users } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { AccountBackendSchema } from "../schemas/accountSchema";
import { sendClientRegistrationEmail } from "@/features/emails/actions/sendClientRegistrationEmail";

//................................................................................................
export const createAccount = createProcedure({
  schema: AccountBackendSchema,
  protect: true,
  handler: async ({ context, input }) => {
    const now = new Date();
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Unauthorized");
    }

    // Check existing data
    const existData = await context.db
      .select()
      .from(members)
      .where(
        and(eq(members.name, input.name), eq(members.branchId, input.branchId)),
      )
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const election = await context.db.query.elections.findFirst({
  where: eq(elections.id, input.electionId),
});

if (!election) {
  throw new Error("Election not found");
}

if (
  now < election.registrationOpensAt ||
  now > election.registrationClosesAt
) {
  throw new Error("Election registration is currently closed");
}

    const data = await context.db
      .insert(members)
      .values({
        name: input.name,
        branchId: input.branchId,
        electionId: input.electionId,
        userId,
        phone: input.phone,
        gender: input.gender,
        address: input.address,
        country: input.country,
        votingLocation: input.votingLocation,
      })
      .returning();

    const emailData = await context.db
      .select({ email: users.email })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    // Notify client via email
    await sendClientRegistrationEmail({
      name: input.name,
      email: emailData[0].email,
      phone: input.phone,
      address: input.address,
      country: input.country,
    });

    return { data, status: 201 };
  },
});
