# Mina Sayed: portfolio site

Mina's personal site. It updates itself: whenever a change is pushed to GitHub, the site rebuilds and goes live within a couple of minutes.

## How to add new work

Open this folder in Claude Code and say something like:

> Add a new project called "juno world". It's branding for a client, 2026. Here's the description: ... The images are in ~/Desktop/juno.

Claude will create the page, prepare the images, and publish it. That's it.

Other things you can ask:

- "Change the About text to ..."
- "Move Slow Burn to the top."
- "Add a caption to the third image of not (so) guilty."
- "Add my Instagram handle, it's ..."
- "Add a field note called ... here's the text."
- "Add this Vimeo link to Essays."

## Where things live

- `src/work/` has one folder per project: a text file (`index.md`) plus its images (`01.jpg`, `02.jpg`, ...).
- `src/about.md` is the About page.
- `src/_data/site.json` holds your name, tagline and contact details.
- `CLAUDE.md` holds the instructions Claude follows when editing the site.
