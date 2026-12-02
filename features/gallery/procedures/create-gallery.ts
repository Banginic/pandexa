import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { GallerySchema } from "../schemas/gallerySchema";
import { galleries } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";
import { count, eq } from "drizzle-orm";

//................................................................................................
export const createGallery = createProcedure({
  schema: GallerySchema,
  protect: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please Login to add photo");
    }

    // Check user's existing gallery photos
    const [result] = await context.db
      .select({ total: count() })
      .from(galleries)
      .where(eq(galleries.userId, userId));

    if (result.total >= 2) {
      throw new Error("You can only upload a maximum of 2 gallery photos.");
    }

    // Upload photo to Cloudinary
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "galleries",
    );

    // Save gallery photo
    const [data] = await context.db
      .insert(galleries)
      .values({
        photo: secure_url,
        userId,
        photoPublicId: public_id,
      })
      .returning();

    // Clear gallery cache
    await redisDel("gallery");

    return { data, status: 201 };
  },
});