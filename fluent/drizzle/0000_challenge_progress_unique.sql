-- Prevent a learner from completing the same challenge more than once.
-- Apply this migration before deploying the matching application code.
CREATE UNIQUE INDEX IF NOT EXISTS "challenge_progress_user_challenge_unique"
ON "challenge_progress" USING btree ("user_id", "challenge_id");
