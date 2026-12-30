// Writes public/api/rss at build time, so /api/rss stays available in the static export.
import { Feed } from 'feed';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

// components/activedevelopment.js is ESM without "type": "module" and has no imports,
// so load it through a data: URL.
const source = await readFile(new URL('../components/activedevelopment.js', import.meta.url), 'utf8');
const { allintegrations, additionaldevelopment } = await import('data:text/javascript,' + encodeURIComponent(source));

const SITE = 'https://docs.icon.community';
const PAGE = `${SITE}/cross-chain-communication/active-development`;

// Fixed on purpose, so rebuilding does not make old items look new. This is the date of the
// last commit that changed components/activedevelopment.js (b967b0c, "xCall to GMP").
const DATE = new Date('2024-06-28T16:10:54+02:00');

// URL of a file in public/, or undefined if there is no such file.
function publicUrl(path) {
    const file = path.replace(/^\/?/, '');
    return existsSync(new URL(`../public/${file}`, import.meta.url)) ? encodeURI(`${SITE}/${file}`) : undefined;
}

const feed = new Feed({
    title: "ICON Documentation: cross-chain development",
    description: "The cross-chain integrations and development work that was listed in the ICON Network documentation.",
    id: `${SITE}/`,
    link: PAGE,
    language: "en",
    image: publicUrl('images/icon-documentation-over-white.svg'),
    favicon: publicUrl('favicon.ico'),
    updated: DATE,
    author: {
        name: "ICON Foundation",
        link: "https://www.icon.foundation/contact",
    },
    copyright: "ICON Foundation ©",
    feedLinks: {
        atom: `${SITE}/api/rss`,
    },
});

// Process allintegrations
allintegrations.forEach((integration) => {
    feed.addItem({
        title: integration.name,
        id: `integration-${integration.name}`,
        link: PAGE,
        description: `Status: ${integration.status}. Protocols: ${integration.protocol.join(', ') || 'N/A'}`,
        date: DATE,
        image: publicUrl(integration.logo),
    });
});

// Process additionaldevelopment
additionaldevelopment.forEach((work) => {
    feed.addItem({
        title: work.name,
        id: `work-${work.name}`,
        link: PAGE,
        description: `${work.description} Status: ${work.status}. Notes: ${work.notes}`,
        date: DATE,
    });
});

await mkdir(new URL('../public/api/', import.meta.url), { recursive: true });
await writeFile(new URL('../public/api/rss', import.meta.url), feed.rss2());
