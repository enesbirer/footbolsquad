-- Add new columns
ALTER TABLE fixtures ADD COLUMN IF NOT EXISTS week INT NOT NULL DEFAULT 0;
ALTER TABLE fixtures ADD COLUMN IF NOT EXISTS stadium VARCHAR(120);

-- Clear old data
DELETE FROM matches;
DELETE FROM fixtures;

-- We cannot easily loop in SQL for seeding random data without stored procedures.
-- Please run the backend/migrate_fixtures.js script if you can connect to DB.
-- OR re-import the updated sql_init.sql.
