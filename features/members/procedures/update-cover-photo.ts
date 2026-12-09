import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { members } from "@/drizzle/schema";
import { PhotoSchema } from "../schemas/photoSchema";
import { eq } from "drizzle-orm";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";
import { invalidateMemberCache } from "../lib/invalidateMemberCache";

export const updateCoverPhoto = createProcedure({
  schema: PhotoSchema,
  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Please Login to add photo");
    }

    const [existMember] = await context.db
      .select({
        id: members.id,
        coverPhototPublicId: members.coverPhototPublicId,
        slug: members.slug
      })
      .from(members)
      .where(eq(members.id, input.memberId))
      .limit(1);

    if (!existMember) {
      return "NotFound";
    }

    // Upload new photo
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "members cover",
    );

    // Delete previous Cloudinary photo if it exists
    if (existMember.coverPhototPublicId) {
      await deletePhoto(existMember.coverPhototPublicId);
    }

    // Update member record
    const [data] = await context.db
      .update(members)
      .set({
        coverPhototUrl: secure_url,
        coverPhototPublicId: public_id,
        updatedAt: new Date(),
      })
      .where(eq(members.id, input.memberId))
      .returning();

      await invalidateMemberCache(existMember.slug);

    return { data, status: 202 };
  },
});
