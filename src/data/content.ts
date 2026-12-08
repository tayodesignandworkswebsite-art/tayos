// Site content. The text lives in the sibling *.json files, which are edited
// through the CMS at /admin. This module just loads them and adds the few
// derived values the templates need (photo sizes, anchor ids).
import fs from 'node:fs';
import path from 'node:path';

import companyJson from './company.json';
import homeJson from './home.json';
import aboutValues from './about-values.json';
import servicesJson from './services.json';
import integratedJson from './integrated.json';
import sectorsJson from './sectors.json';
import clientsJson from './clients.json';
import processJson from './process.json';
import qualityJson from './quality.json';
import frameworksJson from './frameworks.json';

// ---- image helpers -------------------------------------------------------
// The CMS stores only the image path and alt text. Width/height are read from
// the file at build time so the editor never has to enter them (they prevent
// layout shift while images load).
type Size = { width?: number; height?: number };

function readSize(file: string): Size {
  try {
    const b = fs.readFileSync(file);
    // PNG
    if (b.toString('ascii', 1, 4) === 'PNG') return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    // WebP
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const t = b.toString('ascii', 12, 16);
      if (t === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (t === 'VP8L') { const v = b.readUInt32LE(21); return { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 }; }
      if (t === 'VP8 ') return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    }
    // JPEG
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch { /* fall through */ }
  return {};
}

export type Photo = { src: string; alt: string; width?: number; height?: number };
const photo = (p: { src: string; alt?: string }): Photo => ({
  src: p.src,
  alt: p.alt ?? '',
  ...readSize(path.join(process.cwd(), 'public', p.src.replace(/^\//, ''))),
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ---- exports used by the pages ------------------------------------------
export const company = companyJson;
export const home = {
  ...homeJson,
  hero: { ...homeJson.hero, image: photo(homeJson.hero.image) },
  about: { ...homeJson.about, photo: photo(homeJson.about.photo) },
  contact: { ...homeJson.contact, photo: photo(homeJson.contact.photo) },
};

// Section anchors: the ids are fixed because the navigation links to them.
export const nav = [
  { href: '#about', label: 'Company' },
  { href: '#services', label: 'Services' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#approach', label: 'Approach' },
  { href: '#quality', label: 'Quality' },
  { href: `mailto:${company.email}`, label: 'Contact' },
];

export const principles = aboutValues.principles;
export const values = aboutValues.values;

export const services = servicesJson.items.map((s) => ({
  ...s,
  id: s.id || slug(s.title),
  photo: photo(s.photo),
  // "extra" is optional: drop it when the editor leaves it blank
  extra: s.extra?.label && s.extra?.text ? s.extra : undefined,
}));

export const integrated = integratedJson.items;
export const sectors = sectorsJson.items;
export const clients = clientsJson.items;
export const process_ = processJson.items;
export { process_ as process };
export const quality = qualityJson.items;
export const frameworks = frameworksJson.items;
