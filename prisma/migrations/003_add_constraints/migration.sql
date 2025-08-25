/* Constraints migration */

ALTER TABLE Users ADD CONSTRAINT chk_skill_level CHECK (skill_level >= 0 AND skill_level <= 10);
ALTER TABLE Matches ADD CONSTRAINT chk_status CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled'));
ALTER TABLE CalendarIntegrations ADD CONSTRAINT chk_calendar_type CHECK (calendar_type IN ('google', 'outlook'));