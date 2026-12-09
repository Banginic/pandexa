import { createProcedure } from "@/server/procedure";
import { uploadPhoto } from "@/lib/cloudinary/uploadPhoto";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";
import { members } from "@/drizzle/schema";
import { PhotoSchema } from "../schemas/photoSchema";
import { and, eq } from "drizzle-orm";
import { invalidateMemberCache } from "../lib/invalidateMemberCache";

//................................................................................................
export const updateProfilePhoto = createProcedure({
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
        slug: members.slug,
        profilePhotoPublicId: members.profilePhototPublicId,
      })
      .from(members)
      .where(
        and(
          eq(members.id, input.memberId),
          eq(members.userId, userId),
        ),
      )
      .limit(1);

    if (!existMember) {
      return "NotFound";
    }

    // Upload new profile photo
    const { secure_url, public_id } = await uploadPhoto(
      input.photo,
      "members profile",
    );

    // Update database
    const [data] = await context.db
      .update(members)
      .set({
        profilePhototUrl: secure_url,
        profilePhototPublicId: public_id,
        updatedAt: new Date(),
      })
      .where(eq(members.id, input.memberId))
      .returning();

    // Delete previous Cloudinary photo
    if (existMember.profilePhotoPublicId) {
      try {
        await deletePhoto(existMember.profilePhotoPublicId);
      } catch (error) {
        console.error("Failed to delete previous profile photo:", error);
      }
    }

    await invalidateMemberCache(existMember.slug);

    return { data, status: 202 };
  },
});