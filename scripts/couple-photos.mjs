// Builds the web copies of the couple's photographs.
//
//   npm run photos
//
// Reads public/images/couple/1.jpeg ... 6.jpeg (the camera originals, up to
// 7000px tall) and writes two copies of each into public/images/couple/web/:
//
//   N.jpg       portrait 3:4 (1200x1600), for phones. A photo taller than 3:4
//               loses only empty wall or floor; `top` is the share of that
//               surplus taken from the top (0 = all from the bottom).
//   N-wide.jpg  landscape 3:2 (1800x1200), for laptops and desktops. The full
//               width of the photo, cut to a band starting `wideTop` of the
//               way down: chosen so both of them are in it, heads to hands.
//
// The site's photo frames have these same shapes, so neither copy loses an
// edge on screen. Replace an original and re-run to refresh its copies; if
// the new photo is framed differently, adjust its `wideTop`.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/images/couple";
const OUT = `${SRC}/web`;

const PHOTOS = [
  { file: "1.jpeg", top: 1, wideTop: 0.24 }, // B&W, hand in hand
  { file: "2.jpeg", top: 1, wideTop: 0.23 }, // B&W, looking at each other
  { file: "3.jpeg", top: 0.5, wideTop: 0.22 }, // on the sofa
  { file: "4.jpeg", top: 0.7, wideTop: 0.18 }, // on the sofa, side view
  { file: "5.jpeg", top: 0.5, wideTop: 0.08 }, // basket of chocolates
  { file: "6.jpeg", top: 0.5, wideTop: 0.08 }, // bouquet of roses
];

/** Cuts a `ratio` (width / height) window from the photo and saves it. */
async function save(file, out, ratio, size, top) {
  const input = sharp(`${SRC}/${file}`).rotate();
  const { width, height } = await input.metadata();
  const h = Math.min(height, Math.round(width / ratio));
  const w = Math.min(width, Math.round(h * ratio));
  const extract = {
    left: Math.round((width - w) / 2),
    top: Math.min(height - h, Math.round(top(height, h))),
    width: w,
    height: h,
  };
  await input
    .extract(extract)
    .resize(size[0], size[1], { fit: "fill" })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(out);
  console.log(`${file} ${width}x${height} -> ${out} (${w}x${h} from y=${extract.top})`);
}

await mkdir(OUT, { recursive: true });

for (const [index, { file, top, wideTop }] of PHOTOS.entries()) {
  const n = index + 1;
  await save(file, `${OUT}/${n}.jpg`, 3 / 4, [1200, 1600], (height, h) => (height - h) * top);
  await save(file, `${OUT}/${n}-wide.jpg`, 3 / 2, [1800, 1200], (height) => height * wideTop);
}
