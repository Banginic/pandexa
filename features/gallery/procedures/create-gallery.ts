import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { GallerySchema } from "../schemas/gallerySchema";
import { galleries } from "@/drizzle/schema";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const createGallery = createProcedure({
  schema: GallerySchema,
  protect: true,
  handler: async ({ context, input }) => {

    const userId = context.session?.user.id

    if(!userId){
  throw new Error("Please Login to add photo")
    }
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "galleries",
    );

    const data = await context.db
      .insert(galleries)
      .values({
        photo: secure_url,
        userId,
        photoPublicId: public_id,
      })
      .returning();

       await redisDel('gallery:8');

    return { data, status: 201 };
  },
});
