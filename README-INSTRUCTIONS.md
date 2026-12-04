# Portfolio update (your portfolio website, not the HaathKatha project)

This contains the updated files for your PORTFOLIO repo:
github.com/sarkarpunam56789-coder/portfolio  ->  folder: punam-portfolio-nextjs
Result: HaathKatha is the first and biggest project, hero button says "View HaathKatha Project",
and the background is pista green #E8EFD8.

## Next steps

1. Unzip portfolio-update.zip. Open the folder  files/punam-portfolio-nextjs/

2. Go to your repo on GitHub and open the punam-portfolio-nextjs folder.

3. Replace these 5 files (same name, same place). For each one: open its folder on GitHub,
   click Add file > Upload files, drag the file in, and commit. Same name = it replaces the old one.

   | Upload this file     | Into this folder on GitHub          |
   |----------------------|-------------------------------------|
   | site.js              | punam-portfolio-nextjs/content      |
   | ProjectCard.js       | punam-portfolio-nextjs/components   |
   | page.js              | punam-portfolio-nextjs/app          |
   | globals.css          | punam-portfolio-nextjs/app          |
   | resume.pdf           | punam-portfolio-nextjs/public       |

   Careful: there are two page.js files in your repo (app/page.js and app/projects/[slug]/page.js).
   Upload ONLY into app/, never into app/projects/.

4. Wait 1-2 minutes. Vercel redeploys automatically after the commit.
   Then open https://punam-portfolio-nextjs.vercel.app/ and hard refresh (Ctrl+Shift+R).

5. Check:
   - Top button says "View HaathKatha Project" and opens the HaathKatha case study
   - Selected work shows HaathKatha first and largest, then EarthPulse AI, then Scratchly
   - Background is pista green; try on your phone too
   - Resume section shows the new resume with HaathKatha

6. If something looks wrong, in GitHub open the commit and press Revert to go back.

## Then decide (optional)
- LinkedIn link: site uses /in/punamsarkar, resume says /in/punamsarkar5. Edit in content/site.js if needed.
- Daily Habit Journal was removed from the list (kept in site.js under archivedProjects).
- Dark mode was left unchanged.

## Command-line alternative
    git checkout -b portfolio-update
    git apply portfolio-update.patch      # run from repo root
    # then copy files/punam-portfolio-nextjs/public/resume.pdf over public/resume.pdf
