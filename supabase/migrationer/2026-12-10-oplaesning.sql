-- Oplæsning i eksamenstilstand: privat Storage-bucket til færdige lydfiler (mp3).
-- Kun Edge Function "oplaesning" (service role) læser og skriver her, så der skal ingen regler til for brugerne.
-- Kan køres flere gange.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('oplaesning', 'oplaesning', false, 5242880, array['audio/mpeg'])
on conflict (id) do nothing;
