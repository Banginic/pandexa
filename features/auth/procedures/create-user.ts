import { eq,  } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { users } from "@/drizzle/schema";
import { SignUpSchema } from "../schemas/signUpSchema";
import { hashPassword } from "@/lib/bcrypt";
import { isSpamText } from "@/lib/isSpamText";

export const createUser = createProcedure({
  schema: SignUpSchema,
  handler: async ({ context, input }) => {
    // Honey pot validation
    if (input.website) {
      return "Spam";
    }

    if (isSpamText(input.name) || isSpamText(input.email)) {
      return "Spam";
    }

    // Check existing user
    const existData = await context.db
      .select()
      .from(users)
      .where(eq(users.name, input.name))
      .limit(1);

    if (existData.length > 0) {
      return "Exist";
    }

    // Hash password
    const hashedPassword = await hashPassword(input.password);

    // Create user
    const data = await context.db
      .insert(users)
      .values({
        name: input.name,
        email: input.email,
        role: "user",
        password: hashedPassword,
      })
      .returning();

    return {
      data,
      status: 201,
    };
  },
});
