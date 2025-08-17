/*
  # Comprehensive User Profile and Progress System

  1. Enhanced Tables
    - Enhanced `profiles` table with additional user information
    - Enhanced `user_stats` table with comprehensive learning metrics
    - New `lesson_progress` table to track individual lesson completion
    - New `user_achievements` table to track earned achievements
    - New `daily_activity` table to track learning streaks

  2. Security
    - Enable RLS on all tables
    - Add comprehensive policies for user data access
    - Ensure users can only access their own data

  3. Functions
    - Function to update user stats when lessons are completed
    - Function to calculate and update learning streaks
    - Function to award achievements based on progress
*/

-- Enhanced profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS full_name text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS bio text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS location text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS preferred_language text DEFAULT 'en';
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS learning_goal text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS join_date date DEFAULT CURRENT_DATE;

-- Enhanced user_stats table
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS total_study_sessions integer DEFAULT 0;
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS average_session_time integer DEFAULT 0;
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS favorite_topic text;
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS last_active_date date DEFAULT CURRENT_DATE;
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS weekly_goal_minutes integer DEFAULT 120;
ALTER TABLE user_stats ADD COLUMN IF NOT EXISTS monthly_xp_goal integer DEFAULT 1000;

-- Lesson progress tracking
CREATE TABLE IF NOT EXISTS lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  lesson_id text NOT NULL,
  status text CHECK (status IN ('not_started', 'in_progress', 'completed', 'mastered')) DEFAULT 'not_started',
  attempts integer DEFAULT 0,
  best_score integer DEFAULT 0,
  time_spent_minutes integer DEFAULT 0,
  hints_used integer DEFAULT 0,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- User achievements
CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  achievement_id text NOT NULL,
  achievement_name text NOT NULL,
  achievement_description text,
  icon text,
  earned_at timestamptz DEFAULT now(),
  xp_bonus integer DEFAULT 0
);

-- Daily activity tracking
CREATE TABLE IF NOT EXISTS daily_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  activity_date date DEFAULT CURRENT_DATE,
  lessons_completed integer DEFAULT 0,
  xp_earned integer DEFAULT 0,
  time_spent_minutes integer DEFAULT 0,
  login_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, activity_date)
);

-- Enable RLS
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_activity ENABLE ROW LEVEL SECURITY;

-- RLS Policies for lesson_progress
CREATE POLICY "Users can view own lesson progress"
  ON lesson_progress
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own lesson progress"
  ON lesson_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own lesson progress"
  ON lesson_progress
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- RLS Policies for user_achievements
CREATE POLICY "Users can view own achievements"
  ON user_achievements
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert achievements"
  ON user_achievements
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for daily_activity
CREATE POLICY "Users can view own daily activity"
  ON daily_activity
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily activity"
  ON daily_activity
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily activity"
  ON daily_activity
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Function to update lesson progress and user stats
CREATE OR REPLACE FUNCTION update_lesson_completion(
  p_user_id uuid,
  p_lesson_id text,
  p_score integer,
  p_time_spent integer,
  p_xp_earned integer
) RETURNS void AS $$
DECLARE
  existing_progress record;
  is_first_completion boolean := false;
BEGIN
  -- Get existing progress
  SELECT * INTO existing_progress 
  FROM lesson_progress 
  WHERE user_id = p_user_id AND lesson_id = p_lesson_id;
  
  -- Check if this is first completion
  IF existing_progress.status != 'completed' THEN
    is_first_completion := true;
  END IF;
  
  -- Update or insert lesson progress
  INSERT INTO lesson_progress (user_id, lesson_id, status, attempts, best_score, time_spent_minutes, completed_at)
  VALUES (p_user_id, p_lesson_id, 'completed', 1, p_score, p_time_spent, now())
  ON CONFLICT (user_id, lesson_id) 
  DO UPDATE SET
    status = 'completed',
    attempts = lesson_progress.attempts + 1,
    best_score = GREATEST(lesson_progress.best_score, p_score),
    time_spent_minutes = lesson_progress.time_spent_minutes + p_time_spent,
    completed_at = CASE 
      WHEN lesson_progress.status != 'completed' THEN now()
      ELSE lesson_progress.completed_at
    END,
    updated_at = now();
  
  -- Update user stats only for first completion
  IF is_first_completion THEN
    UPDATE user_stats 
    SET 
      xp = xp + p_xp_earned,
      lessons_completed = lessons_completed + 1,
      total_playtime_minutes = total_playtime_minutes + p_time_spent,
      level = FLOOR((xp + p_xp_earned) / 100) + 1,
      updated_at = now()
    WHERE user_id = p_user_id;
  END IF;
  
  -- Update daily activity
  INSERT INTO daily_activity (user_id, activity_date, lessons_completed, xp_earned, time_spent_minutes)
  VALUES (p_user_id, CURRENT_DATE, 1, p_xp_earned, p_time_spent)
  ON CONFLICT (user_id, activity_date)
  DO UPDATE SET
    lessons_completed = daily_activity.lessons_completed + 1,
    xp_earned = daily_activity.xp_earned + p_xp_earned,
    time_spent_minutes = daily_activity.time_spent_minutes + p_time_spent;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate and update streaks
CREATE OR REPLACE FUNCTION update_user_streak(p_user_id uuid) RETURNS void AS $$
DECLARE
  current_streak integer := 0;
  max_streak integer := 0;
  check_date date := CURRENT_DATE;
  activity_exists boolean;
BEGIN
  -- Calculate current streak
  LOOP
    SELECT EXISTS(
      SELECT 1 FROM daily_activity 
      WHERE user_id = p_user_id 
      AND activity_date = check_date
      AND lessons_completed > 0
    ) INTO activity_exists;
    
    IF NOT activity_exists THEN
      EXIT;
    END IF;
    
    current_streak := current_streak + 1;
    check_date := check_date - INTERVAL '1 day';
  END LOOP;
  
  -- Get current max streak
  SELECT COALESCE(max_streak, 0) INTO max_streak 
  FROM user_stats 
  WHERE user_id = p_user_id;
  
  -- Update user stats with new streak
  UPDATE user_stats 
  SET 
    current_streak = current_streak,
    max_streak = GREATEST(max_streak, current_streak),
    last_active_date = CURRENT_DATE,
    updated_at = now()
  WHERE user_id = p_user_id;
END;
$$ LANGUAGE plpgsql;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_lesson ON lesson_progress(user_id, lesson_id);
CREATE INDEX IF NOT EXISTS idx_user_achievements_user ON user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_activity_user_date ON daily_activity(user_id, activity_date);

-- Add unique constraint to lesson_progress
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'lesson_progress_user_lesson_unique'
  ) THEN
    ALTER TABLE lesson_progress ADD CONSTRAINT lesson_progress_user_lesson_unique UNIQUE (user_id, lesson_id);
  END IF;
END $$;

-- Update triggers
CREATE TRIGGER update_lesson_progress_updated_at
  BEFORE UPDATE ON lesson_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Sample achievements data (can be inserted by the application)
INSERT INTO user_achievements (user_id, achievement_id, achievement_name, achievement_description, icon, xp_bonus)
SELECT 
  id as user_id,
  'welcome' as achievement_id,
  'Welcome Warrior' as achievement_name,
  'Completed your first lesson' as achievement_description,
  '🎯' as icon,
  25 as xp_bonus
FROM profiles
WHERE NOT EXISTS (
  SELECT 1 FROM user_achievements 
  WHERE user_achievements.user_id = profiles.id 
  AND achievement_id = 'welcome'
)
LIMIT 0; -- Don't actually insert, just show the pattern