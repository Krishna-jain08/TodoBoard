ALTER TABLE todos ADD COLUMN category TEXT CHECK (category IN ('work', 'study', 'personal', 'ideas', 'projects'));
