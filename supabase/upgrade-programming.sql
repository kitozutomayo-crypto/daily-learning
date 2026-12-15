-- Optional upgrade for cross-device synchronization of the six daily exercises.
-- Existing dates, word IDs and legacy Python progress are retained.
alter table public.daily_sessions add column if not exists programming jsonb;
