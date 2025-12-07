-- Add priority column with default 'medium'
ALTER TABLE todos 
ADD COLUMN priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high'));

-- Add due_date column
ALTER TABLE todos 
ADD COLUMN due_date date;
