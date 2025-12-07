-- Add status column to todos table
ALTER TABLE todos ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';

-- Update existing todos to have 'pending' status
UPDATE todos SET status = 'pending' WHERE status IS NULL;
