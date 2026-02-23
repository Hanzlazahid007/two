/*
  # Fix contact messages RLS policy

  1. Security Changes
    - Remove overly permissive "Anyone can submit contact form" policy
    - Add restrictive policy that validates email format and required fields
    - Only allow anon users to insert, authenticated users get same restrictions
*/

DROP POLICY IF EXISTS "Anyone can submit contact form" ON contact_messages;

CREATE POLICY "Authenticated users can submit contact form"
  ON contact_messages
  FOR INSERT
  TO authenticated
  WITH CHECK (
    email IS NOT NULL AND
    name IS NOT NULL AND
    subject IS NOT NULL AND
    message IS NOT NULL AND
    email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'
  );

CREATE POLICY "Anonymous users can submit contact form"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (
    email IS NOT NULL AND
    name IS NOT NULL AND
    subject IS NOT NULL AND
    message IS NOT NULL AND
    email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$'
  );
