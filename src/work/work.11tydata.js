import fs from "node:fs";
import path from "node:path";
import sizeOf from "image-size";

// Every project folder gets this automatically.
// Images are picked up from the folder in filename order (01.jpg, 02.jpg, ...),
// and each one is marked wide or tall so the page can lay them out.
export default {
  layout: "project.njk",
  permalink: (data) => `/work/${data.page.fileSlug}/`,
  eleventyComputed: {
    images: (data) => {
      const dir = path.dirname(data.page.inputPath);
      const files = data.image_order || fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f) && !/^cover\./i.test(f)).sort();
      return files.map((file) => {
        let w = 1, h = 1;
        try { ({ width: w, height: h } = sizeOf(path.join(dir, file))); } catch {}
        return { file, w, h, wide: w / h >= 1.15 };
      });
    },
    cover: (data) => data.cover || (data.images && data.images[0] && data.images[0].file),
  },
};
