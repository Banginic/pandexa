import { eq, and } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { TestimonialSchema } from "../schemas/testimonialSchema";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const createTestimonial = createProcedure({
  schema: TestimonialSchema,
  protectAdmin: true,
  handler: async ({ context, input }) => {
    // Check existing data
    const existData = await context.db
      .select()
      .from(testimonials)
      .where(and(eq(testimonials.name, input.name)))
      .limit(1);

    if (existData.length === 1) {
      return "Exist";
    }

    const {secure_url, public_id} = await uploadPhoto(input.photo, "testimonials");

    const data = await context.db
      .insert(testimonials)
      .values({
        name: input.name,
        projectName: input.projectName,
        body: input.body,
        rating: input.rating,
        photo: secure_url,
        photoPublicId: public_id
      })
      .returning();

      await redisDel('testimonials')

    return { data, status: 201 };
  },
});
