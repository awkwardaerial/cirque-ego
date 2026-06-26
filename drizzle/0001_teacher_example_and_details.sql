ALTER TABLE "moves" ADD COLUMN IF NOT EXISTS "details" text;--> statement-breakpoint
ALTER TABLE "move_videos" ADD COLUMN IF NOT EXISTS "is_teacher_example" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "move_videos" ADD COLUMN IF NOT EXISTS "promoted_by_user_id" text;--> statement-breakpoint
ALTER TABLE "move_videos" ADD COLUMN IF NOT EXISTS "promoted_at" timestamp;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "move_videos" ADD CONSTRAINT "move_videos_promoted_by_user_id_users_id_fk" FOREIGN KEY ("promoted_by_user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
