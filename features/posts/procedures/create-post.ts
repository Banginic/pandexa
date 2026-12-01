import { createProcedure } from "@/server/procedure";
import { posts, galleries } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { eq } from "drizzle-orm";
import { slugify } from "@/lib/slugify";
import { TAGS } from "@/constants/tags";
import { PostSchema } from "../schemas/postSchema";

//................................................................................................
export const createPost = createProcedure({
  schema: PostSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    const [exist] = await context.db
      .select()
      .from(posts)
      .where(eq(posts.name, input.name))
      .limit(1);

    if (exist) {
      return "Exist";
    }

    const data = await context.db
      .insert(posts)
      .values({
        name: input.name,
        description: input.description,
        slug: slugify(input.name),
      })
      .returning();

    await redisDel(TAGS.post);

    return { data, status: 201 };
  },
});
