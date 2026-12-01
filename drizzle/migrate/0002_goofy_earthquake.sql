ALTER TABLE "members" DROP CONSTRAINT "members_batch_id_posts_id_fk";
--> statement-breakpoint
ALTER TABLE "members" ADD COLUMN "post_id" uuid;--> statement-breakpoint
ALTER TABLE "members" ADD CONSTRAINT "members_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;