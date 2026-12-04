DROP POLICY "Visitors can submit contact messages" ON public.contact_submissions;

CREATE POLICY "Visitors can submit contact messages"
  ON public.contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 1 AND 100
    AND char_length(btrim(email)) BETWEEN 3 AND 255
    AND email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    AND (phone IS NULL OR char_length(btrim(phone)) <= 40)
    AND topic IN ('Donation', 'CSR / company funding', 'School visit', 'Other')
    AND char_length(btrim(message)) BETWEEN 1 AND 5000
  );