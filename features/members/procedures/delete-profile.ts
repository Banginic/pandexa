import { and, eq } from "drizzle-orm";
import { createProcedure } from "@/server/procedure";
import { z } from "zod";
import { members, users } from "@/drizzle/schema";
import { deletePhoto } from "@/lib/cloudinary/deletePhoto";
import { invalidateMemberCache } from "../lib/invalidateMemberCache";

//................................................................................................
export const deleteProfile = createProcedure({
  schema: z.object({
    id: z.string({ message: "ID is required." }),
  }),

  protectClient: true,

  handler: async ({ context, input }) => {
    const userId = context.session?.user.id;

    if (!userId) {
      throw new Error("Not Authorized");
    }

    // Database transaction
    const deletedData = await context.db.transaction(async (tx) => {
      // Find member and verify ownership
      const [member] = await tx
        .select({
          id: members.id,
          slug: members.slug,
          userId: members.userId,
          profilePhototPublicId: members.profilePhototPublicId,
          coverPhototPublicId: members.coverPhototPublicId,
        })
        .from(members)
        .innerJoin(users, eq(members.userId, users.id))
        .where(
          and(
            eq(users.id, userId),
            eq(members.id, input.id),
          ),
        )
        .limit(1);

      if (!member) {
        return null;
      }

      // Delete member
      await tx.delete(members).where(eq(members.id, member.id));
       await invalidateMemberCache(member.slug)

      // Delete associated user
      await tx.delete(users).where(eq(users.id, userId));

      return {
        profilePhotoPublicId: member.profilePhototPublicId,
        coverPhotoPublicId: member.coverPhototPublicId,
      };
    });

    if (!deletedData) {
      return "NotFound";
    }

    // Delete Cloudinary images after successful transaction
    const photos = [
      deletedData.profilePhotoPublicId,
      deletedData.coverPhotoPublicId,
    ].filter((id): id is string => Boolean(id));

    const results = await Promise.allSettled(
      photos.map((publicId) => deletePhoto(publicId)),
    );

    results.forEach((result) => {
      if (result.status === "rejected") {
      }
    });

   

    return { data: [], status: 203 };
  },
});