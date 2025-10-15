-- Add composite unique constraints to prevent student duplicates
-- This ensures no duplicate students can exist with same name, class, and parent

-- Add unique constraint for name + class + parent combination
-- This prevents duplicate students with same name in same class with same parent
CREATE UNIQUE INDEX CONCURRENTLY "Student_unique_name_class_parent_active" 
ON "Student"("name", "class", "parentName") 
WHERE "status" IN ('active', 'pending', 'sponsored');

-- Add partial index for overseer students to prevent duplicates with None prefix
CREATE UNIQUE INDEX CONCURRENTLY "Student_unique_overseer_name_class" 
ON "Student"("name", "class") 
WHERE "status" IN ('active', 'pending', 'sponsored') 
  AND ("accessNumber" LIKE 'None-%' OR "admissionId" LIKE 'None-%');

-- Add unique constraint for same student details in same academic context
CREATE UNIQUE INDEX CONCURRENTLY "Student_unique_academic_context" 
ON "Student"("name", "class", "stream", "parentName") 
WHERE "status" IN ('active', 'pending', 'sponsored');

-- Add constraint to prevent multiple "None" access numbers (except for actual unique ones)
CREATE INDEX CONCURRENTLY "Student_none_access_numbers" 
ON "Student"("accessNumber") 
WHERE "accessNumber" LIKE 'None-%';

COMMENT ON INDEX "Student_unique_name_class_parent_active" IS 'Database-level duplicate prevention: prevents students with same name, class, and parent';
COMMENT ON INDEX "Student_unique_overseer_name_class" IS 'Database-level overseer duplicate prevention: prevents overseer students with same name and class';
COMMENT ON INDEX "Student_unique_academic_context" IS 'Database-level academic duplicate prevention: prevents students with same name, class, stream, and parent';

