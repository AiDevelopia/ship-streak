// Writes a builder's details into a loaded design file
// (public/certificates/*.html). Safe to run more than once.
import qrcode from "qrcode-generator";
import {
  certificateText,
  parcelLayout,
  stampLayout,
  type BuilderCertificate,
} from "./certificates";

export type Look = "market-stall" | "airmail-label";

// Same limits as the script in the design files.
const NAME_SIZE = {
  "market-stall": { max: 124, height: 200 },
  "airmail-label": { max: 150, height: 186 },
};

function setText(doc: Document, selector: string, value: string) {
  const element = doc.querySelector(selector);
  if (element) element.textContent = value;
}

/** Makes the text smaller, one pixel at a time, until `fits` says yes. */
function shrink(element: HTMLElement, from: number, fits: () => boolean) {
  let size = from;
  element.style.fontSize = `${size}px`;
  while (!fits() && size > 10) element.style.fontSize = `${--size}px`;
}

function qrSvg(value: string) {
  const code = qrcode(0, "M");
  code.addData(value);
  code.make();
  return code
    .createSvgTag({ cellSize: 1, margin: 0, scalable: true })
    .replace('fill="black"', 'fill="#10241a"');
}

export async function fillCertificate(
  doc: Document,
  look: Look,
  certificate: BuilderCertificate,
  name: string,
) {
  const words = certificateText(certificate);
  const count = certificate.tasks.length;

  setText(doc, ".name", name);
  setText(doc, ".w", words.shipped);

  const qr = doc.querySelector(".qr");
  if (qr) qr.innerHTML = qrSvg(words.proofUrl);

  if (look === "market-stall") {
    setText(doc, ".n", words.taskCount);
    setText(doc, ".f > div:nth-child(1)", `${words.date}, certificate ${certificate.certificateNumber}`);
    setText(doc, ".f > div:nth-child(2) b", words.proofLabel);

    const { scale, positions } = parcelLayout(count);
    const pile = doc.querySelector('svg.bg > g[transform^="translate(888"]');
    pile?.setAttribute("transform", `translate(888 584) scale(${scale}) translate(-888 -584)`);
    Array.from(pile?.children ?? []).forEach((parcel, i) => {
      if (i >= positions.length) parcel.remove();
      else parcel.setAttribute("transform", `translate(${positions[i][0]} ${positions[i][1]})`);
    });
  } else {
    setText(doc, ".z > .v", words.proofLabel);
    setText(doc, ".z > .l:last-child", `${words.date}, certificate ${certificate.certificateNumber}`);

    const { scale, xs } = stampLayout(count);
    const stamps = Array.from(doc.querySelectorAll("svg.fg > g")).filter((g) =>
      g.querySelector(':scope > rect[width="92"]'),
    );
    stamps.forEach((stamp, i) => {
      if (i >= xs.length) stamp.remove();
      else stamp.setAttribute("transform", `translate(${xs[i]} 62) scale(${scale})`);
    });
    doc
      .querySelector('svg.fg > g[fill="none"]')
      ?.setAttribute("transform", `translate(${xs[0] - 64} 126) rotate(-9)`);

    const [day, year] = Array.from(doc.querySelectorAll('svg.fg text[font-size="17"]'));
    if (day) day.textContent = words.stampDay;
    if (year) year.textContent = words.stampYear;
  }

  // Measure only after the certificate font has loaded.
  await doc.fonts.load("800 100px B");
  await doc.fonts.ready;

  const nameElement = doc.querySelector<HTMLElement>(".name");
  const summary = doc.querySelector<HTMLElement>(".w");
  if (!nameElement || !summary) return;

  const { max, height } = NAME_SIZE[look];
  shrink(
    nameElement,
    max,
    () => nameElement.scrollWidth <= nameElement.clientWidth && nameElement.offsetHeight <= height,
  );

  // Many tasks make a long sentence, so it shrinks to stay in its box.
  const box = summary.parentElement!;
  summary.style.fontSize = "";
  const designSize = look === "market-stall" ? 25 : 22;
  shrink(summary, designSize, () => {
    if (look === "airmail-label") return summary.offsetHeight <= 90;
    const used = Array.from(box.children).reduce((sum, child) => sum + (child as HTMLElement).offsetHeight, 0);
    return used + 46 <= box.clientHeight; // 46 = the margins between the lines
  });
}