# Mina Sayed portfolio site: instructions for Claude

This is Mina's personal portfolio site. It is built with Eleventy and published to GitHub Pages automatically whenever changes are pushed to `main`. Mina does not want to touch code. When she asks for a change, make it, check it, commit and push.

## Adding a new project (the most common request)

1. Pick a short lowercase slug, e.g. `juno-world`.
2. Create `src/work/<slug>/index.md` with this front matter, then the description as plain paragraphs:

   ```markdown
   ---
   title: juno world
   number: 11
   category: branding
   year: 2026
   context: Client name or institution
   role: identity, packaging
   summary: One line, used for search engines and link previews.
   video: https://vimeo.com/123456   # optional, one YouTube or Vimeo link
   ambient_video: https://youtu.be/... # optional, plays silently on a loop with no controls
   ambient_ratio: 16 / 9              # optional, the video's width / height, so there are no black bars
   videos:                            # optional, several films, each with a title
     - title: 01 Impressions
       url: https://youtu.be/...
   captions:                          # optional
     "02.jpg": Caption for that image
   ---

   Description paragraphs go here.
   ```

   - `number`: one higher than the current highest project number. Higher numbers appear first on the home page.
   - `category`: reuse an existing one when it fits (`arts and culture`, `branding`, `personal work`, `capstone project`). A new category creates a new section on the home page automatically.
   - Leave out any field Mina hasn't given you. Never invent years, clients or credits.
   - Optional `cover: 03.jpg` picks a different image for the home-page thumbnail. A file named `cover.jpg` is used only as the thumbnail and never appears in the project gallery (useful for a close-up crop).
3. Put the images in the same folder, named `01.jpg`, `02.jpg`, ... in the order they should appear. `01` is the cover used on the home page. Images are picked up automatically.
   - Resize anything wider than 2400px to 2400px wide and save as JPEG around quality 85, so the site stays fast.
   - Convert HEIC or PNG photos to JPEG unless transparency matters.
4. Run `npx @11ty/eleventy` to check it builds, then commit ("Add <title>") and push.

## Adding a note (thoughts and field notes)

The right-hand column on the home page lists notes, newest first. A note without a title is short, loose writing shown in full as plain text. A note with a `title` (and optional `with:` co-author) is a longer piece: it shows as a clickable title that opens its own page. To add one, create `src/notes/<slug>.md`:

```markdown
---
kind: thought        # "thought" or "field note"
date: 2026-12-01
---

The text of the note, in Mina's exact words.
```

A titled note can also hold images: put them in `src/assets/notes/<slug>/` and add `image_folder`, `thumb` (shown as a small thumbnail above the title on the home page) and an `images` list (`file`, `alt`, `w`, `h`) to its front matter. See `what-happens-to-a-plant-that-doesnt-get-watered.md`.

## Other common edits

- Name, tagline, email, Instagram, Studio Mawj link: `src/_data/site.json`
- About text: `src/about.md`
- Colors and fonts: the variables at the top of `src/assets/style.css` (fonts are self-hosted in `src/assets/fonts/`). The site currently uses free stand-in fonts (Newsreader, IBM Plex Mono, Courier Prime). Mina's chosen fonts are HAL Timezone (titles, Book weight), OO Review Mono (text) and OO Arketa (labels); only add those once she sends purchased web-license files, never trial or unlicensed files, because this repository is public.
- Layout: three columns (name, work, notes), after the Bus Projects homepage. Keep this structure unless Mina asks to change it.
- Reordering projects: change their `number` values
- Removing a project: delete its folder
- Hiding a project without deleting it: add `draft: true` to its front matter. Draft projects (page and images) are left out of the published site entirely. Slow Burn is unpublished on purpose: it has not launched and the featured artist has not approved publication. Its files are deliberately NOT in this public repository. Never add Slow Burn here unless Mina says it has launched and she has permission.

## Writing style for site copy

- American English spelling.
- Never use em dashes.
- Titles are lowercase.
- Keep descriptions in Mina's own words; tidy grammar but don't rewrite her voice.

## Preview locally

`npm install` once, then `npm start` and open http://localhost:8080.
