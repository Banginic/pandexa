import { eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { testimonials } from "@/drizzle/schema";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { TestimonialSchema } from "../schemas/testimonialSchema";
import { redisDel } from "@/lib/redis";

//................................................................................................
export const createTestimonial = createProcedure({
  schema: TestimonialSchema,
  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please login to create a testimonial.");
    }

    // Check existing testimonial
    const [existData] = await context.db
      .select()
      .from(testimonials)
      .where(eq(testimonials.userId, userId))
      .limit(1);

    if (existData) {
      return "Exist";
    }

    // Upload photo
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "testimonials",
    );

    // Create testimonial
    const [data] = await context.db
      .insert(testimonials)
      .values({
        userId,
        name: input.name,
        projectName: input.projectName,
        body: input.body,
        rating: input.rating,
        photo: secure_url,
        photoPublicId: public_id,
      })
      .returning();

    await redisDel("testimonials");

    return { data, status: 201 };
  },
});