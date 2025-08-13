-- Create user_stats table for leaderboard functionality
CREATE TABLE public.user_stats (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  lessons_completed INTEGER NOT NULL DEFAULT 0,
  total_playtime_minutes INTEGER NOT NULL DEFAULT 0,
  current_streak INTEGER NOT NULL DEFAULT 0,
  max_streak INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "User stats are viewable by everyone" 
ON public.user_stats 
FOR SELECT 
USING (true);

CREATE POLICY "Users can insert their own stats" 
ON public.user_stats 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own stats" 
ON public.user_stats 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_user_stats_updated_at
BEFORE UPDATE ON public.user_stats
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Function to automatically create user_stats when profile is created
CREATE OR REPLACE FUNCTION public.create_user_stats()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_stats (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user_stats when profile is created
CREATE TRIGGER on_profile_created
  AFTER INSERT ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.create_user_stats();

-- Insert some sample profiles and stats for demonstration
DO $$
DECLARE
    nova_id UUID := gen_random_uuid();
    ada_id UUID := gen_random_uuid();
    knight_id UUID := gen_random_uuid();
BEGIN
    -- Insert sample profiles
    INSERT INTO public.profiles (id, username, created_at, updated_at) VALUES
    (nova_id, 'NovaCoder', now(), now()),
    (ada_id, 'CodeWizard_Ada', now(), now()),
    (knight_id, 'JVMKnight', now(), now());
    
    -- Insert corresponding user stats
    INSERT INTO public.user_stats (user_id, xp, level, lessons_completed, total_playtime_minutes, current_streak, max_streak) VALUES
    (nova_id, 450, 3, 8, 127, 5, 12),
    (ada_id, 320, 2, 6, 89, 3, 8),
    (knight_id, 280, 2, 5, 76, 2, 6);
END $$;