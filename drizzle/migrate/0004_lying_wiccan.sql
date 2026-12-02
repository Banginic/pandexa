CREATE TABLE "testimonials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(25) NOT NULL,
	"body" varchar(500) NOT NULL,
	"user_id" uuid,
	"project_name" varchar(50) NOT NULL,
	"rating" integer DEFAULT 5 NOT NULL,
	"photoPublicId" varchar(255) DEFAULT '' NOT NULL,
	"is_verified" boolean DEFAULT true NOT NULL,
	"photo" varchar(250) DEFAULT '' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;