import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { projects } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { and, eq } from "drizzle-orm";
import { TAGS } from "@/constants/tags";
import { ProjectSchema } from "../schemas/projectSchema";

//................................................................................................
export const createProject = createProcedure({
  schema: ProjectSchema,
  protectAdmin: true,

  handler: async ({ context, input }) => {
    const [exist] = await context.db
      .select({ id: projects.id })
      .from(projects)
      .where(
        and(
          eq(projects.title, input.title),
          eq(projects.date, new Date(input.date)),
        ),
      );

    if (exist) {
      return "Exist";
    }

    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "projects",
    );

    // Save gallery photo
    const [data] = await context.db
      .insert(projects)
      .values({
        title: input.title,
        description: input.description,
        date: new Date(input.date),
        photoUrl: secure_url,
        photoPublicId: public_id,
      })
      .returning();

    await redisDel(TAGS.project);

    return { data, status: 201 };
  },
});
