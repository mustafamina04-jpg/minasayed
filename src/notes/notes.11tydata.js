// Notes (thoughts and field notes) live here, one markdown file each.
// A note WITHOUT a title shows as plain text in the right-hand column of the home page.
// A note WITH a title shows as a clickable title that opens its own page.
// Front matter: kind ("thought" or "field note"), date (YYYY-MM-DD), optional title, optional with (co-author).
export default {
  tags: ["notes"],
  layout: "note.njk",
  permalink: (data) => (data.title ? `/notes/${data.page.fileSlug}/` : false),
};
