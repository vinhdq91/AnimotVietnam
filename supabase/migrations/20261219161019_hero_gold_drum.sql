-- New homepage look: take the office photo out of the top of the homepage,
-- so the gold drum shows there. The photo itself stays in the photo library.
-- To use another photo later: Admin -> Pages -> Top of the homepage.
update public.home_chapters
set image = null, image_crop = null
where key = 'hero';
