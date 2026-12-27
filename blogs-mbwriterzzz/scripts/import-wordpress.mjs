#!/usr/bin/env node
/**
 * WordPress SQL Backup Recovery & Import Utility for MBWriterzzz Blog Platform
 * Pure Node.js (zero external dependencies).
 *
 * Usage:
 *   node scripts/import-wordpress.mjs --sql "<path.sql>" [--uploads "<wp-content/uploads>"] [--inspect] [--site-url "https://blogs.mbwriterzzz.com"]
 *   node scripts/import-wordpress.mjs --regen-seo [--site-url "https://blogs.mbwriterzzz.com"]
 *
 * Security:
 * - Never exports wp_users passwords, activation keys, or email addresses.
 * - Never reads wp-config.php or wp_options secrets.
 * - Sanitizes all imported HTML with a strict allowlist before writing output JSON.
 * - Copies only image assets referenced by recovered posts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const APP_ROOT = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const args = {
    sql: '',
    uploads: '',
    prefix: '',
    inspect: false,
    regenSeo: false,
    includeDrafts: false,
    siteUrl: 'https://blogs.mbwriterzzz.com',
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--sql' && argv[i + 1]) args.sql = argv[++i];
    else if (a === '--uploads' && argv[i + 1]) args.uploads = argv[++i];
    else if (a === '--prefix' && argv[i + 1]) args.prefix = argv[++i];
    else if (a === '--site-url' && argv[i + 1]) args.siteUrl = argv[++i].replace(/\/+$/, '');
    else if (a === '--inspect') args.inspect = true;
    else if (a === '--regen-seo') args.regenSeo = true;
    else if (a === '--include-drafts') args.includeDrafts = true;
  }
  return args;
}

/**
 * Parse a MySQL VALUES tuple stream starting at the first '('.
 * Returns array of row arrays containing decoded strings or null.
 */
function parseSqlValues(valuesStr) {
  const rows = [];
  const len = valuesStr.length;
  let i = 0;

  while (i < len) {
    // Advance to next '('
    while (i < len && valuesStr[i] !== '(') i++;
    if (i >= len) break;
    i++; // skip '('

    const row = [];
    while (i < len) {
      while (i < len && /\s/.test(valuesStr[i])) i++;
      if (i >= len) break;

      if (valuesStr[i] === ')') {
        i++;
        break;
      }

      if (valuesStr[i] === "'" || valuesStr[i] === '"') {
        const quote = valuesStr[i++];
        let val = '';
        while (i < len) {
          const ch = valuesStr[i++];
          if (ch === '\\') {
            if (i >= len) break;
            const next = valuesStr[i++];
            if (next === 'n') val += '\n';
            else if (next === 'r') val += '\r';
            else if (next === 't') val += '\t';
            else if (next === '0') val += '\0';
            else if (next === 'b') val += '\b';
            else if (next === 'Z') val += '\x1a';
            else val += next;
          } else if (ch === quote) {
            if (valuesStr[i] === quote) {
              val += quote;
              i++;
            } else {
              break;
            }
          } else {
            val += ch;
          }
        }
        row.push(val);
      } else {
        const start = i;
        while (i < len && valuesStr[i] !== ',' && valuesStr[i] !== ')') i++;
        const raw = valuesStr.slice(start, i).trim();
        row.push(raw.toUpperCase() === 'NULL' ? null : raw);
      }

      while (i < len && /\s/.test(valuesStr[i])) i++;
      if (valuesStr[i] === ',') {
        i++;
      } else if (valuesStr[i] === ')') {
        i++;
        break;
      }
    }

    if (row.length > 0) rows.push(row);
  }
  return rows;
}

/**
 * Extract table rows for a target set of table names from a mysqldump SQL string.
 * Handles both `INSERT INTO \`t\` VALUES ...;` and `INSERT INTO \`t\` (\`c1\`, ...) VALUES ...;`
 */
function extractTables(sql, targetTables) {
  const data = {};
  for (const t of targetTables) data[t] = { columns: [], rows: [] };

  // Find column lists from CREATE TABLE definitions as fallback
  for (const t of targetTables) {
    const createRegex = new RegExp(
      `CREATE TABLE\\s+(?:IF NOT EXISTS\\s+)?\`${t}\`\\s*\\(([\\s\\S]*?)\\)\\s*(?:ENGINE|DEFAULT|;|\\n\\))`,
      'i'
    );
    const cm = sql.match(createRegex);
    if (cm) {
      const cols = [];
      for (const line of cm[1].split('\n')) {
        const m = line.match(/^\s*`([^`]+)`\s+/);
        if (m) cols.push(m[1]);
      }
      data[t].columns = cols;
    }
  }

  // Scan INSERT statements safely respecting quoted strings & semicolons
  const targetSet = new Set(targetTables);
  const len = sql.length;
  let pos = 0;

  while (pos < len) {
    const idx = sql.indexOf('INSERT INTO `', pos);
    if (idx === -1) break;
    const nameStart = idx + 'INSERT INTO `'.length;
    const nameEnd = sql.indexOf('`', nameStart);
    if (nameEnd === -1) break;
    const tableName = sql.slice(nameStart, nameEnd);
    pos = nameEnd + 1;

    if (!targetSet.has(tableName)) continue;

    // Optional column list
    let afterHeader = pos;
    while (afterHeader < len && /\s/.test(sql[afterHeader])) afterHeader++;
    let cols = data[tableName].columns;
    if (sql[afterHeader] === '(') {
      const colEnd = sql.indexOf(')', afterHeader);
      if (colEnd !== -1) {
        cols = [...sql.slice(afterHeader + 1, colEnd).matchAll(/`([^`]+)`/g)].map((m) => m[1]);
        afterHeader = colEnd + 1;
      }
    }

    const valuesIdx = sql.indexOf('VALUES', afterHeader);
    if (valuesIdx === -1) continue;
    let cur = valuesIdx + 'VALUES'.length;

    // Walk to unquoted ';'
    let inQuote = null;
    while (cur < len) {
      const ch = sql[cur];
      if (inQuote) {
        if (ch === '\\') {
          cur += 2;
          continue;
        }
        if (ch === inQuote) {
          if (sql[cur + 1] === inQuote) {
            cur += 2;
            continue;
          }
          inQuote = null;
        }
      } else {
        if (ch === "'" || ch === '"') inQuote = ch;
        else if (ch === ';') break;
      }
      cur++;
    }

    const valuesStr = sql.slice(valuesIdx + 'VALUES'.length, cur);
    const parsedRows = parseSqlValues(valuesStr);
    if (cols.length > 0) data[tableName].columns = cols;
    for (const r of parsedRows) {
      const obj = {};
      for (let c = 0; c < cols.length; c++) {
        obj[cols[c]] = r[c] ?? null;
      }
      data[tableName].rows.push(obj);
    }
    pos = cur + 1;
  }

  return data;
}

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&rsquo;/g, '’')
    .replace(/&lsquo;/g, '‘')
    .replace(/&rdquo;/g, '”')
    .replace(/&ldquo;/g, '“');
}

function stripTags(html) {
  return decodeHtmlEntities(
    String(html || '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const ALLOWED_TAGS = new Set([
  'p', 'br', 'hr',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'u', 's', 'del', 'mark', 'small', 'sub', 'sup',
  'blockquote', 'q', 'cite',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'a', 'img', 'figure', 'figcaption', 'picture', 'source',
  'pre', 'code', 'kbd', 'samp',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption',
  'div', 'span', 'section', 'details', 'summary',
]);

const ALLOWED_ATTRS = new Set([
  'href', 'src', 'alt', 'title', 'id', 'class', 'loading', 'decoding',
  'width', 'height', 'colspan', 'rowspan', 'scope', 'target', 'rel',
  'start', 'type', 'srcset', 'sizes',
]);

function isSafeUrl(url) {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('#') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

/**
 * Strict deterministic allowlist HTML sanitizer + WordPress Gutenberg comment stripper.
 */
function sanitizeWpHtml(rawHtml) {
  let html = String(rawHtml || '');
  // Strip Gutenberg block comments & dangerous containers
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|button|select|textarea|meta|link|base)[\s\S]*?<\/\1>/gi, '');
  html = html.replace(/<(script|style|iframe|object|embed|form|input|button|select|textarea|meta|link|base)\b[^>]*\/?>/gi, '');
  // Strip WordPress shortcodes like [caption]...[/caption] -> keep inner text; remove stray empty [toc]
  html = html.replace(/\[\/?caption[^\]]*\]/gi, '');
  html = html.replace(/\[(ez-toc|toc|lwptoc|rank_math_rich_snippet|contact-form-7)[^\]]*\]/gi, '');

  // Sanitize remaining tags and attributes
  html = html.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (full, tagRaw, attrsRaw) => {
    const tag = tagRaw.toLowerCase();
    const isClosing = full.startsWith('</');
    if (!ALLOWED_TAGS.has(tag)) return '';
    if (isClosing) return `</${tag}>`;

    const isSelfClosing = full.endsWith('/>') || tag === 'br' || tag === 'hr' || tag === 'img' || tag === 'source';
    const cleanAttrs = [];
    const attrRegex = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let m;
    let hasTargetBlank = false;
    while ((m = attrRegex.exec(attrsRaw)) !== null) {
      const attr = m[1].toLowerCase();
      if (attr.startsWith('on') || attr === 'style') continue;
      if (!ALLOWED_ATTRS.has(attr)) continue;
      const val = m[2] ?? m[3] ?? m[4] ?? '';
      if ((attr === 'href' || attr === 'src') && !isSafeUrl(val)) continue;
      if (attr === 'target' && val === '_blank') hasTargetBlank = true;
      const escaped = val.replace(/"/g, '&quot;');
      cleanAttrs.push(`${attr}="${escaped}"`);
    }
    if (tag === 'img') {
      if (!cleanAttrs.some((a) => a.startsWith('loading='))) cleanAttrs.push('loading="lazy"');
      if (!cleanAttrs.some((a) => a.startsWith('decoding='))) cleanAttrs.push('decoding="async"');
    }
    if (tag === 'a' && hasTargetBlank && !cleanAttrs.some((a) => a.startsWith('rel='))) {
      cleanAttrs.push('rel="noopener noreferrer"');
    }
    return `<${tag}${cleanAttrs.length ? ' ' + cleanAttrs.join(' ') : ''}${isSelfClosing ? ' /' : ''}>`;
  });

  return html.trim();
}

function normalizeWpDate(dateStr) {
  if (!dateStr || dateStr.startsWith('0000-00-00')) return null;
  const iso = dateStr.trim().replace(' ', 'T');
  const parsed = new Date(iso.endsWith('Z') ? iso : iso + 'Z');
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

function extractHeadingsAndAddIds(html) {
  const headings = [];
  const usedIds = new Set();
  const updatedHtml = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (full, tagRaw, attrs, inner) => {
    const level = Number(tagRaw[1]);
    const text = stripTags(inner);
    if (!text) return full;
    const existingIdMatch = attrs.match(/\bid="([^"]+)"/i);
    let id = existingIdMatch ? existingIdMatch[1] : slugify(text) || `section-${headings.length + 1}`;
    let counter = 2;
    const baseId = id;
    while (usedIds.has(id)) {
      id = `${baseId}-${counter++}`;
    }
    usedIds.add(id);
    headings.push({ id, text, level });
    const nextAttrs = existingIdMatch ? attrs : `${attrs} id="${id}"`;
    return `<${tagRaw.toLowerCase()}${nextAttrs}>${inner}</${tagRaw.toLowerCase()}>`;
  });
  return { html: updatedHtml, headings };
}

function resolveUploadFile(uploadsDir, relPath) {
  if (!uploadsDir || !relPath) return null;
  const normalized = relPath.replace(/^\/+/, '').replace(/\//g, path.sep);
  const direct = path.join(uploadsDir, normalized);
  // Prefer .webp companion if smaller/present and direct exists or only .webp exists
  const candidates = [direct + '.webp', direct];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function copyMediaAsset(uploadsDir, mediaOutDir, relUrlOrPath, copiedCache, missingSet) {
  if (!relUrlOrPath || !uploadsDir) return null;
  let rel = relUrlOrPath
    .replace(/^https?:\/\/[^/]+\/wp-content\/uploads\//i, '')
    .replace(/^\/?wp-content\/uploads\//i, '')
    .split('?')[0]
    .split('#')[0];
  try {
    rel = decodeURIComponent(rel);
  } catch {}
  if (copiedCache.has(rel)) return copiedCache.get(rel);

  const srcFile = resolveUploadFile(uploadsDir, rel);
  if (!srcFile) {
    missingSet.add(rel);
    return null;
  }
  const destRel = srcFile.slice(uploadsDir.length).replace(/^[\\/]+/, '').replace(/\\/g, '/');
  const destFile = path.join(mediaOutDir, destRel);
  fs.mkdirSync(path.dirname(destFile), { recursive: true });
  fs.copyFileSync(srcFile, destFile);
  const publicUrl = `/media/${destRel}`;
  copiedCache.set(rel, publicUrl);
  return publicUrl;
}

function writeSeoFiles(siteUrl, articles, categories, tags) {
  const publicDir = path.join(APP_ROOT, 'public');
  fs.mkdirSync(publicDir, { recursive: true });

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${siteUrl}/`, lastmod: today, priority: '1.0', changefreq: 'weekly' },
    { loc: `${siteUrl}/articles`, lastmod: today, priority: '0.9', changefreq: 'weekly' },
    { loc: `${siteUrl}/categories`, lastmod: today, priority: '0.7', changefreq: 'weekly' },
    { loc: `${siteUrl}/tags`, lastmod: today, priority: '0.6', changefreq: 'weekly' },
    { loc: `${siteUrl}/author`, lastmod: today, priority: '0.6', changefreq: 'monthly' },
    { loc: `${siteUrl}/search`, lastmod: today, priority: '0.5', changefreq: 'monthly' },
  ];

  for (const a of articles) {
    urls.push({
      loc: `${siteUrl}/article/${encodeURIComponent(a.slug)}`,
      lastmod: (a.updatedAt || a.publishedAt || today).slice(0, 10),
      priority: '0.8',
      changefreq: 'monthly',
    });
  }
  for (const c of categories) {
    urls.push({
      loc: `${siteUrl}/category/${encodeURIComponent(c.slug)}`,
      lastmod: today,
      priority: '0.7',
      changefreq: 'weekly',
    });
  }
  for (const t of tags) {
    urls.push({
      loc: `${siteUrl}/tag/${encodeURIComponent(t.slug)}`,
      lastmod: today,
      priority: '0.5',
      changefreq: 'monthly',
    });
  }

  const escapeXml = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;

  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robots, 'utf8');
  return urls.length;
}

function main() {
  const args = parseArgs(process.argv);

  if (args.regenSeo) {
    const indexPath = path.join(APP_ROOT, 'src', 'data', 'articles.index.json');
    const metaPath = path.join(APP_ROOT, 'src', 'data', 'site-meta.generated.json');
    const articles = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : [];
    const meta = fs.existsSync(metaPath)
      ? JSON.parse(fs.readFileSync(metaPath, 'utf8'))
      : { categories: [], tags: [] };
    const count = writeSeoFiles(args.siteUrl, articles, meta.categories || [], meta.tags || []);
    console.log(`Regenerated sitemap.xml (${count} URLs) and robots.txt for ${args.siteUrl}`);
    return;
  }

  if (!args.sql || !fs.existsSync(args.sql)) {
    console.error('Error: Please provide a valid --sql "<path-to-wordpress.sql>" file.');
    process.exit(1);
  }

  const sql = fs.readFileSync(args.sql, 'utf8');
  const candidatePrefixes = [
    ...new Set(
      [...sql.matchAll(/CREATE TABLE\s+(?:IF NOT EXISTS\s+)?`([a-zA-Z0-9_]+_)posts`/gi)].map(
        (m) => m[1]
      )
    ),
  ];
  if (candidatePrefixes.length === 0) {
    console.error('Error: Could not detect WordPress *_posts table in SQL dump.');
    process.exit(1);
  }

  let prefix = args.prefix;
  let tables;
  if (!prefix) {
    let bestPrefix = candidatePrefixes[0];
    let bestTables = null;
    let bestScore = -1;
    for (const pfx of candidatePrefixes) {
      const tNames = [
        `${pfx}posts`,
        `${pfx}postmeta`,
        `${pfx}terms`,
        `${pfx}term_taxonomy`,
        `${pfx}term_relationships`,
        `${pfx}users`,
        `${pfx}usermeta`,
      ];
      const extracted = extractTables(sql, tNames);
      const score =
        extracted[`${pfx}posts`].rows.filter((r) => r.post_type === 'post').length * 10 +
        extracted[`${pfx}posts`].rows.length;
      if (score > bestScore) {
        bestScore = score;
        bestPrefix = pfx;
        bestTables = extracted;
      }
    }
    prefix = bestPrefix;
    tables = bestTables;
  } else {
    const tableNames = [
      `${prefix}posts`,
      `${prefix}postmeta`,
      `${prefix}terms`,
      `${prefix}term_taxonomy`,
      `${prefix}term_relationships`,
      `${prefix}users`,
      `${prefix}usermeta`,
    ];
    tables = extractTables(sql, tableNames);
  }
  const posts = tables[`${prefix}posts`].rows;
  const postmeta = tables[`${prefix}postmeta`].rows;
  const terms = tables[`${prefix}terms`].rows;
  const termTaxonomy = tables[`${prefix}term_taxonomy`].rows;
  const termRelationships = tables[`${prefix}term_relationships`].rows;
  const users = tables[`${prefix}users`].rows;
  const usermeta = tables[`${prefix}usermeta`].rows;

  // Summarize post_type / post_status
  const typeStatusCounts = {};
  for (const p of posts) {
    const k = `${p.post_type}:${p.post_status}`;
    typeStatusCounts[k] = (typeStatusCounts[k] || 0) + 1;
  }

  const taxCounts = {};
  for (const tx of termTaxonomy) {
    taxCounts[tx.taxonomy] = (taxCounts[tx.taxonomy] || 0) + 1;
  }

  if (args.inspect) {
    console.log(JSON.stringify({
      sqlFile: path.basename(args.sql),
      detectedPrefixes: candidatePrefixes,
      selectedPrefix: prefix,
      rowCounts: {
        posts: posts.length,
        postmeta: postmeta.length,
        terms: terms.length,
        term_taxonomy: termTaxonomy.length,
        term_relationships: termRelationships.length,
        users: users.length,
      },
      postTypes: typeStatusCounts,
      taxonomies: taxCounts,
      publishedPosts: posts
        .filter((p) => p.post_type === 'post' && p.post_status === 'publish')
        .map((p) => ({
          id: p.ID,
          slug: p.post_name,
          title: p.post_title,
          date: p.post_date_gmt || p.post_date,
          modified: p.post_modified_gmt || p.post_modified,
          contentLen: (p.post_content || '').length,
        })),
      draftPostsCount: posts.filter((p) => p.post_type === 'post' && p.post_status === 'draft').length,
      authors: users.map((u) => ({ id: u.ID, displayName: u.display_name || u.user_nicename })),
    }, null, 2));
    return;
  }

  // Build lookups
  const metaByPost = new Map();
  for (const pm of postmeta) {
    if (!metaByPost.has(pm.post_id)) metaByPost.set(pm.post_id, {});
    metaByPost.get(pm.post_id)[pm.meta_key] = pm.meta_value;
  }

  const attachmentById = new Map();
  for (const p of posts) {
    if (p.post_type === 'attachment') {
      const m = metaByPost.get(p.ID) || {};
      attachmentById.set(p.ID, {
        file: m._wp_attached_file || '',
        alt: m._wp_attachment_image_alt || '',
        caption: stripTags(p.post_excerpt || ''),
        title: stripTags(p.post_title || ''),
        guid: p.guid || '',
      });
    }
  }

  const termById = new Map(terms.map((t) => [t.term_id, t]));
  const taxById = new Map();
  for (const tx of termTaxonomy) {
    const term = termById.get(tx.term_id);
    if (term) {
      taxById.set(tx.term_taxonomy_id, {
        taxonomy: tx.taxonomy,
        name: decodeHtmlEntities(term.name),
        slug: term.slug || slugify(term.name),
        description: stripTags(tx.description || ''),
      });
    }
  }

  const termsByPost = new Map();
  for (const rel of termRelationships) {
    const tx = taxById.get(rel.term_taxonomy_id);
    if (!tx) continue;
    if (!termsByPost.has(rel.object_id)) termsByPost.set(rel.object_id, { categories: [], tags: [] });
    if (tx.taxonomy === 'category') termsByPost.get(rel.object_id).categories.push(tx);
    else if (tx.taxonomy === 'post_tag') termsByPost.get(rel.object_id).tags.push(tx);
  }

  // Safe public author profiles (NO emails, NO hashes, NO login tokens)
  const bioByUser = new Map();
  for (const um of usermeta) {
    if (um.meta_key === 'description' && um.meta_value) {
      bioByUser.set(um.user_id, stripTags(um.meta_value));
    }
  }
  const authorById = new Map();
  for (const u of users) {
    const displayName = stripTags(
      u.display_name && !/@/.test(u.display_name)
        ? u.display_name
        : u.user_nicename && !/@/.test(u.user_nicename)
          ? u.user_nicename
          : 'Madhav Bhamardiwala'
    );
    authorById.set(u.ID, {
      id: u.ID,
      name: displayName,
      slug: slugify(displayName) || 'author',
      bio: bioByUser.get(u.ID) || '',
    });
  }

  const eligiblePosts = posts.filter((p) => {
    if (p.post_type !== 'post') return false;
    if (p.post_status === 'publish') return true;
    if (args.includeDrafts && p.post_status === 'draft') return true;
    return false;
  });

  const publishedSlugSet = new Set(eligiblePosts.map((p) => p.post_name).filter(Boolean));
  const mediaOutDir = path.join(APP_ROOT, 'public', 'media');
  const contentOutDir = path.join(APP_ROOT, 'public', 'content');
  fs.mkdirSync(contentOutDir, { recursive: true });
  if (args.uploads) fs.mkdirSync(mediaOutDir, { recursive: true });

  const copiedCache = new Map();
  const missingMedia = new Set();
  const internalLinksRewritten = { count: 0 };

  const categoryMap = new Map();
  const tagMap = new Map();
  const articlesIndex = [];

  for (const p of eligiblePosts) {
    const slug = p.post_name || slugify(p.post_title) || `post-${p.ID}`;
    const title = decodeHtmlEntities(p.post_title || 'Untitled').trim();
    const pm = metaByPost.get(p.ID) || {};
    const postTerms = termsByPost.get(p.ID) || { categories: [], tags: [] };

    const cats = postTerms.categories.filter((c) => c.slug !== 'uncategorized');
    const finalCats = cats.length > 0 ? cats : postTerms.categories;
    const finalTags = postTerms.tags;

    // Featured image
    let featuredImage = null;
    const thumbId = pm._thumbnail_id;
    if (thumbId && attachmentById.has(thumbId)) {
      const att = attachmentById.get(thumbId);
      const localUrl = args.uploads
        ? copyMediaAsset(args.uploads, mediaOutDir, att.file, copiedCache, missingMedia)
        : null;
      if (localUrl) {
        featuredImage = {
          src: localUrl,
          alt: att.alt || title,
          caption: att.caption || '',
        };
      }
    }

    // Sanitize & rewrite inline media + internal links
    let html = sanitizeWpHtml(p.post_content || '');

    // Downgrade any embedded <h1> inside post body to <h2> so each page has strictly one <h1>
    html = html.replace(/<h1(\b[^>]*)>/gi, '<h2$1>').replace(/<\/h1>/gi, '</h2>');

    // Rewrite wp-content/uploads image src -> local /media/...
    html = html.replace(/(<img\b[^>]*?\bsrc=")([^"]+)(")/gi, (full, pre, src, post) => {
      if (/\/wp-content\/uploads\//i.test(src)) {
        const localUrl = args.uploads
          ? copyMediaAsset(args.uploads, mediaOutDir, src, copiedCache, missingMedia)
          : null;
        if (localUrl) return `${pre}${localUrl}${post}`;
      }
      return full;
    });

    // If WordPress post lacked _thumbnail_id, fall back to its first genuine local inline /media/ image
    if (!featuredImage) {
      const firstImg = html.match(/<img\b[^>]*?\bsrc="(\/media\/[^"]+)"[^>]*>/i);
      if (firstImg) {
        const altMatch = firstImg[0].match(/\balt="([^"]*)"/i);
        featuredImage = {
          src: firstImg[1],
          alt: altMatch?.[1] || title,
          caption: '',
        };
      }
    }

    // Drop srcset attributes pointing at remote mbwriterzzz.com wp-content sizes that aren't copied
    html = html.replace(/\s+srcset="[^"]*wp-content\/uploads[^"]*"/gi, '');
    html = html.replace(/\s+sizes="[^"]*"/gi, '');

    // Rewrite internal mbwriterzzz.com article links to /article/:slug when slug exists
    html = html.replace(/(<a\b[^>]*?\bhref=")https?:\/\/(?:www\.)?mbwriterzzz\.com\/([^/"#?]+)\/?([^"]*)(")/gi, (full, pre, seg, rest, post) => {
      if (publishedSlugSet.has(seg)) {
        internalLinksRewritten.count++;
        return `${pre}/article/${seg}${rest.startsWith('#') ? rest : ''}${post}`;
      }
      return full;
    });

    const { html: htmlWithIds, headings } = extractHeadingsAndAddIds(html);
    const plainText = stripTags(htmlWithIds);
    const words = plainText ? plainText.split(/\s+/).length : 0;
    const readingTimeMinutes = Math.max(1, Math.round(words / 220));

    const excerptSource = stripTags(p.post_excerpt || '') || plainText;
    const excerpt =
      excerptSource.length > 180
        ? excerptSource.slice(0, 177).replace(/\s+\S*$/, '') + '…'
        : excerptSource;

    const seoTitleRaw = pm.rank_math_title || pm._yoast_wpseo_title || '';
    const seoDescRaw = pm.rank_math_description || pm._yoast_wpseo_metadesc || '';
    const canonicalRaw = pm.rank_math_canonical_url || pm._yoast_wpseo_canonical || '';

    const seoTitle = seoTitleRaw && !/%/.test(seoTitleRaw) ? stripTags(seoTitleRaw) : title;
    const seoDescription = seoDescRaw ? stripTags(seoDescRaw) : excerpt;
    const canonicalUrl =
      canonicalRaw && isSafeUrl(canonicalRaw) && !canonicalRaw.includes('mbwriterzzz.com/')
        ? canonicalRaw
        : `${args.siteUrl}/article/${slug}`;

    const publishedAt = normalizeWpDate(p.post_date_gmt) || normalizeWpDate(p.post_date);
    const updatedAt = normalizeWpDate(p.post_modified_gmt) || normalizeWpDate(p.post_modified);
    const author = authorById.get(p.post_author) || { id: '0', name: 'Madhav Bhamardiwala', slug: 'madhav-bhamardiwala', bio: '' };

    for (const c of finalCats) {
      const existing = categoryMap.get(c.slug) || { name: c.name, slug: c.slug, description: c.description, count: 0 };
      existing.count++;
      categoryMap.set(c.slug, existing);
    }
    for (const t of finalTags) {
      const existing = tagMap.get(t.slug) || { name: t.name, slug: t.slug, description: t.description, count: 0 };
      existing.count++;
      tagMap.set(t.slug, existing);
    }

    const articleMeta = {
      id: String(p.ID),
      slug,
      title,
      excerpt,
      publishedAt,
      updatedAt: updatedAt && publishedAt && updatedAt !== publishedAt ? updatedAt : null,
      authorName: author.name,
      authorSlug: author.slug,
      categories: finalCats.map((c) => ({ name: c.name, slug: c.slug })),
      tags: finalTags.map((t) => ({ name: t.name, slug: t.slug })),
      featuredImage,
      readingTimeMinutes,
      wordCount: words,
      seo: {
        title: seoTitle,
        description: seoDescription,
        canonicalUrl,
      },
      source: 'wordpress-backup',
      originalStatus: p.post_status,
      // Compact lowercase search text (capped cleanly for fast local search)
      searchText: plainText.slice(0, 2400),
    };

    articlesIndex.push(articleMeta);

    fs.writeFileSync(
      path.join(contentOutDir, `${slug}.json`),
      JSON.stringify({
        id: articleMeta.id,
        slug,
        title,
        excerpt,
        publishedAt: articleMeta.publishedAt,
        updatedAt: articleMeta.updatedAt,
        authorName: articleMeta.authorName,
        categories: articleMeta.categories,
        tags: articleMeta.tags,
        featuredImage: articleMeta.featuredImage,
        readingTimeMinutes,
        wordCount: words,
        seo: articleMeta.seo,
        headings,
        contentHtml: htmlWithIds,
      }),
      'utf8'
    );
  }

  // Sort newest first (verified dates only; undated last)
  articlesIndex.sort((a, b) => {
    const at = a.publishedAt ? Date.parse(a.publishedAt) : 0;
    const bt = b.publishedAt ? Date.parse(b.publishedAt) : 0;
    return bt - at;
  });

  const categoriesList = [...categoryMap.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const tagsList = [...tagMap.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const dataDir = path.join(APP_ROOT, 'src', 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'articles.index.json'), JSON.stringify(articlesIndex, null, 2), 'utf8');
  fs.writeFileSync(
    path.join(dataDir, 'site-meta.generated.json'),
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      sourceSql: path.basename(args.sql),
      categories: categoriesList,
      tags: tagsList,
      authors: [...authorById.values()].filter((a) => articlesIndex.some((p) => p.authorSlug === a.slug)),
    }, null, 2),
    'utf8'
  );

  const report = {
    generatedAt: new Date().toISOString(),
    sourceSql: path.basename(args.sql),
    tablePrefix: prefix,
    recoveredPosts: articlesIndex.length,
    categoriesCount: categoriesList.length,
    tagsCount: tagsList.length,
    copiedMediaAssets: copiedCache.size,
    missingMediaAssets: [...missingMedia],
    internalLinksRewritten: internalLinksRewritten.count,
    skippedPostTypes: typeStatusCounts,
  };
  fs.writeFileSync(path.join(dataDir, 'import-report.json'), JSON.stringify(report, null, 2), 'utf8');

  const sitemapUrls = writeSeoFiles(args.siteUrl, articlesIndex, categoriesList, tagsList);

  const publishedWithThumb = eligiblePosts.filter((p) => Boolean((metaByPost.get(p.ID) || {})._thumbnail_id)).length;
  const publishedWithFeatured = articlesIndex.filter((a) => Boolean(a.featuredImage)).length;
  console.log(JSON.stringify({
    status: 'ok',
    recoveredPosts: articlesIndex.length,
    publishedWithWpThumbnailId: publishedWithThumb,
    publishedWithFeaturedImage: publishedWithFeatured,
    categories: categoriesList.length,
    tags: tagsList.length,
    copiedMediaAssets: copiedCache.size,
    missingMediaCount: missingMedia.size,
    internalLinksRewritten: internalLinksRewritten.count,
    sitemapUrls,
  }, null, 2));
}

main();
