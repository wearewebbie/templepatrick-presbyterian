import fs from "fs";

const dir = "src/assets/images/instagram";

// Every image in the folder, in natural order (2 before 10).
export default () =>
  fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `${dir}/${file}`);
