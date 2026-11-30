// Notes (thoughts and field notes) live here, one markdown file each.
// Front matter: title, kind ("thought" or "field note"), date (YYYY-MM-DD).
export default {
  layout: "note.njk",
  tags: ["notes"],
  permalink: (data) => `/notes/${data.page.fileSlug}/`,
};
