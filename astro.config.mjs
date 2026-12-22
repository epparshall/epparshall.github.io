// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import rehypeRaw from 'rehype-raw';
import { affiliate } from './src/config/affiliate.mjs';
import { optimizeImages } from './src/lib/images.mjs';

function renameFootnoteLabel() {
  return (tree) => {
    function walk(node) {
      if (
        node.type === 'element' &&
        node.tagName === 'h2' &&
        node.properties?.id === 'footnote-label'
      ) {
        node.children = [{ type: 'text', value: 'Sources' }];
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    }

    walk(tree);
  };
}

function wrapTables() {
  return (tree) => {
    function walk(node) {
      if (!Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'table') {
          return {
            type: 'element',
            tagName: 'div',
            // Focusable, so a table wider than the screen can be scrolled with the keyboard.
            properties: { className: ['table-scroll'], tabIndex: 0, role: 'group', ariaLabel: 'Table' },
            children: [child],
          };
        }
        walk(child);
        return child;
      });
    }

    walk(tree);
  };
}

// Strips tracking junk from Amazon product links, adds the Associates tag when one
// is configured in src/config/affiliate.mjs, and marks tagged links as sponsored.
function tagAffiliateLinks() {
  return (tree) => {
    function walk(node) {
      if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
        let url;
        try {
          url = new URL(node.properties.href);
        } catch {
          url = null;
        }
        if (url && /(^|\.)amazon\.com$/.test(url.hostname)) {
          const keep = new URLSearchParams();
          if (url.searchParams.has('k')) keep.set('k', url.searchParams.get('k'));
          if (url.searchParams.has('i')) keep.set('i', url.searchParams.get('i'));
          if (affiliate.amazonTag) keep.set('tag', affiliate.amazonTag);
          url.search = keep.toString();
          node.properties.href = url.toString();
          if (affiliate.amazonTag) node.properties.rel = ['sponsored', 'noopener', 'noreferrer'];
        }
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    }

    walk(tree);
  };
}

// Pages are served at trailing-slash URLs, and GitHub Pages answers the slashless form
// with a redirect. This adds the slash to links inside posts, so nobody waits on that hop.
function addTrailingSlashes() {
  return (tree) => {
    function walk(node) {
      if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
        // Root-relative page links only: not "//host", and not files like /rss.xml.
        const match = node.properties.href.match(/^(\/(?!\/)[^?#]*)([?#].*)?$/);
        if (match && !match[1].endsWith('/') && !/\.[a-z0-9]+$/i.test(match[1])) {
          node.properties.href = `${match[1]}/${match[2] ?? ''}`;
        }
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(walk);
      }
    }

    walk(tree);
  };
}

// Travel tips are written with ### sections directly under the page title. Rendering them
// as h2 keeps the heading outline in order for screen readers; the page styles them the same.
function promoteTipHeadings() {
  return (tree, file) => {
    if (!/[\\/]travelResources[\\/]/.test(String(file.path ?? ''))) return;

    function walk(node) {
      if (node.type === 'element' && node.tagName === 'h3') node.tagName = 'h2';
      if (Array.isArray(node.children)) node.children.forEach(walk);
    }

    walk(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://epparshall.github.io',
  base: '/',
  redirects: {
    '/publications': '/work/',
    '/travel/resources/clip-on-sunscreen': '/travel/resources/travel-sunscreen/',
    '/travel/resources/face-sunscreen': '/travel/resources/travel-sunscreen/',
    '/travel/resources/fidelity-visa': '/travel/resources/fidelity-travel-cards/',
    '/travel/resources/fidelity-debit': '/travel/resources/fidelity-travel-cards/',
    '/travel/resources/jetpac-esim': '/travel/resources/travel-esim/',
  },
  integrations: [sitemap()],
  markdown: {
    // rehypeRaw comes first so the plugins below also see HTML written inside markdown.
    rehypePlugins: [
      rehypeRaw,
      renameFootnoteLabel,
      wrapTables,
      tagAffiliateLinks,
      addTrailingSlashes,
      promoteTipHeadings,
      optimizeImages,
    ],
  },
});
