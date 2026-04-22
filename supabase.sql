-- Run this in your Supabase SQL Editor to set up the database

-- Create portfolios table
CREATE TABLE IF NOT EXISTS public.portfolios (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  username TEXT UNIQUE NOT NULL,
  template TEXT DEFAULT 'base',
  data JSONB DEFAULT '{}'::jsonb,
  theme_settings JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on Row Level Security (RLS)
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all portfolios
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.portfolios FOR SELECT
  USING ( true );

-- Allow users to insert their own portfolios
CREATE POLICY "Users can insert their own portfolios."
  ON public.portfolios FOR INSERT
  WITH CHECK ( auth.uid() = user_id );

-- Allow users to update their own portfolios
CREATE POLICY "Users can update their own portfolios."
  ON public.portfolios FOR UPDATE
  USING ( auth.uid() = user_id );

-- Allow users to delete their own portfolios
CREATE POLICY "Users can delete their own portfolios."
  ON public.portfolios FOR DELETE
  USING ( auth.uid() = user_id );
