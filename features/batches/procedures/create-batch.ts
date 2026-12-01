import { createProcedure } from "@/server/procedure";
import { batches, galleries } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { BactchSchema } from "../schemas/batchSchema";
import { eq } from "drizzle-orm";
import { slugify } from "@/lib/slugify";
import { TAGS } from "@/constants/tags";

//................................................................................................
export const createBatch = createProcedure({
  schema: BactchSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    const [exist] = await context.db
      .select()
      .from(batches)
      .where(eq(batches.name, input.name))
      .limit(1);

    if (exist) {
      return "Exist";
    }

    const data = await context.db
      .insert(batches)
      .values({
        name: input.name,
        description: input.description,
        slug: slugify(input.name),
      })
      .returning();

    await redisDel(TAGS.batch);

    return { data, status: 201 };
  },
});
