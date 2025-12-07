-- Add reminder fields to todos table
ALTER TABLE todos
ADD COLUMN reminder_time TIME,
ADD COLUMN reminder_repeat TEXT CHECK (reminder_repeat IN ('none', 'daily', 'weekly', 'monthly'));
