-- Remove reminder columns from todos table
ALTER TABLE todos DROP COLUMN IF EXISTS reminder_time;
ALTER TABLE todos DROP COLUMN IF EXISTS reminder_repeat;
