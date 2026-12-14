import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SITE_URL = 'https://missbytes.com';
const BLOG_ROOT = path.resolve('src/content/blog');
const DEFAULT_DEVTO_ORG_ID = 11939; // Google Developer Experts (https://dev.to/gde)
const MAX_AUTO_PUBLISH_AGE_DAYS = 30;

const DEVTO_TAG_MAP = {
  postgresql: 'postgres',
  'google-cloud': 'googlecloud',
  gcp: 'googlecloud',
  'cloud-run': 'cloudrun',
  nodejs: 'node',
  'node-js': 'node',
  'generative-ai': 'ai',
  'artificial-intelligence': 'ai',
  'machine-learning': 'machinelearning',
  'ci-cd': 'cicd',
  'github-actions': 'githubactions',
};

function loadEnvFiles() {
  const candidates = [path.resolve('.env'), path.join(os.homedir(), '.env')];
  for (const filePath of candidates) {
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === undefined && val !== '') {
        process.env[key] = val;
      }
    }
  }
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    throw new Error('Could not parse YAML frontmatter.');
  }
  const [, yamlBlock, body] = match;
  const meta = {};

  for (const line of yamlBlock.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawVal] = kv;
    const val = rawVal.trim();

    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else if (val === 'true' || val === 'false') {
      meta[key] = val === 'true';
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }

  return { meta, body };
}

function discoverPostFolders() {
  const folders = [];
  if (!fs.existsSync(BLOG_ROOT)) return folders;

  for (const year of fs.readdirSync(BLOG_ROOT).sort()) {
    const yearDir = path.join(BLOG_ROOT, year);
    if (!fs.statSync(yearDir).isDirectory()) continue;
    for (const entry of fs.readdirSync(yearDir).sort()) {
      const postDir = path.join(yearDir, entry);
      if (fs.statSync(postDir).isDirectory()) {
        folders.push({ year, folder: entry, fullPath: postDir });
      }
    }
  }
  return folders.sort((a, b) => a.folder.localeCompare(b.folder));
}

function truncateAtWord(text, maxLen) {
  if (!text || text.length <= maxLen) return text || '';
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function normalizeUrlForCompare(url) {
  return String(url || '')
    .trim()
    .toLowerCase()
    .replace(/\/+$/, '');
}

function normalizeDevtoTags(tags = []) {
  const normalized = [];
  for (const raw of tags) {
    const key = String(raw).trim().toLowerCase();
    const mapped = DEVTO_TAG_MAP[key] || key.replace(/[^a-z0-9]/g, '');
    const clean = mapped.slice(0, 30);
    if (clean && !normalized.includes(clean)) {
      normalized.push(clean);
    }
    if (normalized.length === 4) break;
  }
  return normalized;
}

function toAbsoluteUrl(url) {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

function transformMarkdownForSyndication(markdown, { canonicalUrl, lang }) {
  let out = markdown.trim();

  // 1. Convert <figure class="prose-media">...<video>...<img src="...gif" alt="...">...</figure>
  //    into an animated GIF image + link to the high-res video in the canonical post.
  out = out.replace(
    /<figure[^>]*>[\s\S]*?<video[\s\S]*?<\/video>[\s\S]*?<\/figure>/gi,
    (block) => {
      const fallbackImg = block.match(/<img\b([\s\S]*?)\/?>/i);
      const posterMatch = block.match(/\bposter=["']([^"']+)["']/i);
      const ariaMatch = block.match(/\baria-label=["']([^"']+)["']/i);

      let imgSrc = posterMatch ? posterMatch[1] : '';
      let altText = ariaMatch ? ariaMatch[1] : 'Demo preview';

      if (fallbackImg) {
        const srcAttr = fallbackImg[1].match(/\bsrc=["']([^"']+)["']/i);
        const altAttr = fallbackImg[1].match(/\balt=["']([^"']*)["']/i);
        if (srcAttr) imgSrc = srcAttr[1];
        if (altAttr && altAttr[1]) altText = altAttr[1];
      }

      const absImg = toAbsoluteUrl(imgSrc);
      const caption =
        lang === 'es'
          ? `*▶ [Ver vídeo en alta resolución con controles en missbytes.com](${canonicalUrl})*`
          : `*▶ [Watch full high-resolution video with controls on missbytes.com](${canonicalUrl})*`;

      return imgSrc ? `![${altText}](${absImg})\n${caption}` : caption;
    }
  );

  // 2. Convert standalone HTML <img ... /> tags (single-line or multi-line) to Markdown images.
  out = out.replace(/<img\b([\s\S]*?)\/?>/gi, (_, attrs) => {
    const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
    if (!srcMatch) return '';
    const altMatch = attrs.match(/\balt=["']([^"']*)["']/i);
    const alt = altMatch ? altMatch[1] : '';
    return `![${alt}](${toAbsoluteUrl(srcMatch[1])})`;
  });

  // 3. Convert root-relative Markdown links and images ](/...) to https://missbytes.com/...
  out = out.replace(/\]\(\/(?!\/)([^)\s]+)\)/g, (_, relPath) => {
    return `](${SITE_URL}/${relPath})`;
  });

  // 4. Append comment prompt (for Dev.to / Hashnode) + canonical attribution footer.
  const footer =
    lang === 'es'
      ? `\n\n---\n\n*¿Tienes alguna duda o comentario? ¡Déjalo abajo! Publicado originalmente en [missbytes.com](${canonicalUrl}).*\n`
      : `\n\n---\n\n*Have questions or thoughts? Feel free to leave a comment below! Originally published at [missbytes.com](${canonicalUrl}).*\n`;

  if (!/Originally published at|Publicado originalmente en/i.test(out)) {
    out += footer;
  }

  return out;
}

async function fetchMyDevtoArticles(apiKey) {
  const articles = [];
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(
      `https://dev.to/api/articles/me/all?per_page=200&page=${page}`,
      {
        headers: {
          Accept: 'application/vnd.forem.api-v1+json',
          'api-key': apiKey,
          'User-Agent': 'missbytes-syndicator/1.0',
        },
      }
    );
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Dev.to GET /articles/me/all HTTP ${res.status}: ${text}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    articles.push(...batch);
    if (batch.length < 200) break;
  }
  return articles;
}

async function waitForLiveAsset(url, maxAttempts = 6, delayMs = 3000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (res.ok) return true;
    } catch {
      // ignore transient network errors during CDN propagation
    }
    if (attempt < maxAttempts) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
}

async function syndicateToDevto(payload, { apiKey, updateId }, maxAttempts = 4) {
  const endpoint = updateId
    ? `https://dev.to/api/articles/${updateId}`
    : 'https://dev.to/api/articles';
  const method = updateId ? 'PUT' : 'POST';

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/vnd.forem.api-v1+json',
        'api-key': apiKey,
        'User-Agent': 'missbytes-syndicator/1.0',
      },
      body: JSON.stringify({ article: payload }),
    });

    if (res.status === 429 && attempt < maxAttempts) {
      const retryHeader = Number(res.headers.get('retry-after'));
      const waitSec =
        Number.isFinite(retryHeader) && retryHeader > 0 ? retryHeader + 2 : 32;
      console.log(
        `⏳ Dev.to rate limit (HTTP 429) — waiting ${waitSec}s before retry ${attempt}/${maxAttempts - 1}...`
      );
      await new Promise((r) => setTimeout(r, waitSec * 1000));
      continue;
    }

    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Dev.to API HTTP ${res.status}: ${text}`);
    }
    return JSON.parse(text);
  }
}

async function syndicateToHashnode(
  { title, description, bodyMarkdown, canonicalUrl, mainImage, tags, publish },
  { pat, publicationId }
) {
  const hashnodeTags = (tags || []).slice(0, 5).map((t) => {
    const slug = String(t)
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '')
      .replace(/^-+|-+$/g, '');
    return { name: String(t), slug: slug || 'cloud' };
  });

  const query = publish
    ? `mutation PublishPost($input: PublishPostInput!) {
        publishPost(input: $input) {
          post { id title url }
        }
      }`
    : `mutation CreateDraft($input: CreateDraftInput!) {
        createDraft(input: $input) {
          draft { id title slug }
        }
      }`;

  const input = {
    publicationId,
    title,
    subtitle: truncateAtWord(description, 150),
    contentMarkdown: bodyMarkdown,
    originalArticleURL: canonicalUrl,
    coverImageOptions: { coverImageURL: mainImage },
    tags: hashnodeTags,
  };

  const res = await fetch('https://gql.hashnode.com', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: pat,
    },
    body: JSON.stringify({ query, variables: { input } }),
  });

  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(
      `Hashnode GraphQL error: ${JSON.stringify(json.errors || json)}`
    );
  }
  return publish ? json.data.publishPost.post : json.data.createDraft.draft;
}

function buildPreparedPost(mdPath, lang, defaultOrgId) {
  const { meta, body } = parseFrontmatter(fs.readFileSync(mdPath, 'utf8'));
  const urlSlug = meta.urlSlug;
  if (!urlSlug) {
    throw new Error(`Missing urlSlug in ${mdPath}`);
  }

  const canonicalUrl =
    lang === 'en'
      ? `${SITE_URL}/en/blog/${urlSlug}/`
      : `${SITE_URL}/blog/${urlSlug}/`;
  const mainImage = `${SITE_URL}/og/${lang}/${urlSlug}.jpg`;
  const devtoTags = normalizeDevtoTags(meta.tags);
  const bodyMarkdown = transformMarkdownForSyndication(body, {
    canonicalUrl,
    lang,
  });
  const devtoOrgId = meta.devtoPersonal === true ? undefined : defaultOrgId;

  return {
    meta,
    canonicalUrl,
    mainImage,
    devtoTags,
    bodyMarkdown,
    devtoOrgId,
  };
}

function isRecentPost(pubDateStr, maxDays = MAX_AUTO_PUBLISH_AGE_DAYS) {
  if (!pubDateStr) return false;
  const pubMs = Date.parse(pubDateStr);
  if (Number.isNaN(pubMs)) return false;
  const ageDays = (Date.now() - pubMs) / (1000 * 60 * 60 * 24);
  return ageDays <= maxDays;
}

function detectGitChangedEnglishPosts(beforeSha, afterSha) {
  const isZeroSha = !beforeSha || /^0+$/.test(beforeSha);
  const baseRef = isZeroSha ? `${afterSha || 'HEAD'}~1` : beforeSha;
  const headRef = afterSha || 'HEAD';

  let output = '';
  try {
    output = execFileSync(
      'git',
      ['diff', '-M', '--name-status', baseRef, headRef, '--', 'src/content/blog'],
      { encoding: 'utf8' }
    );
  } catch (err) {
    console.warn(`Could not run git diff ${baseRef}..${headRef}: ${err.message}`);
    return [];
  }

  const changes = [];
  for (const line of output.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const parts = line.split('\t');
    const statusCode = parts[0].trim(); // A, M, R100, D, etc.
    const targetPath = parts[parts.length - 1].trim();
    if (!targetPath.endsWith('/en.md')) continue;
    if (statusCode.startsWith('D')) continue;

    changes.push({
      status: statusCode[0], // 'A' = newly added, 'M' = modified, 'R' = renamed
      filePath: path.resolve(targetPath),
    });
  }
  return changes;
}

async function runCiSync({ defaultOrgId }) {
  const apiKey = process.env.DEVTO_API_KEY;
  if (!apiKey) {
    console.log(
      'ℹ️ DEVTO_API_KEY is not configured in GitHub Secrets yet — skipping automatic Dev.to sync.'
    );
    return;
  }

  const inputPost = (process.env.INPUT_DEVTO_POST || '').trim();
  const inputDraft = process.env.INPUT_DEVTO_DRAFT === 'true';
  const beforeSha = (process.env.BEFORE_SHA || '').trim();
  const afterSha = (process.env.AFTER_SHA || '').trim();

  const existingArticles = await fetchMyDevtoArticles(apiKey);
  const byCanonical = new Map();
  for (const art of existingArticles) {
    if (art.canonical_url) {
      byCanonical.set(normalizeUrlForCompare(art.canonical_url), art);
    }
  }

  // Manual workflow_dispatch sync for a specific post
  if (inputPost) {
    const allFolders = discoverPostFolders();
    const matches = allFolders.filter((f) =>
      f.folder.toLowerCase().includes(inputPost.toLowerCase())
    );
    if (matches.length === 0) {
      throw new Error(`No post folder matched INPUT_DEVTO_POST="${inputPost}".`);
    }
    const selected = matches[matches.length - 1];
    const mdPath = path.join(selected.fullPath, 'en.md');
    const prepared = buildPreparedPost(mdPath, 'en', defaultOrgId);
    const existing = byCanonical.get(
      normalizeUrlForCompare(prepared.canonicalUrl)
    );

    await waitForLiveAsset(prepared.mainImage);

    const publish = existing ? Boolean(existing.published) : !inputDraft;
    const payload = {
      title: prepared.meta.title,
      description: truncateAtWord(prepared.meta.description, 155),
      body_markdown: prepared.bodyMarkdown,
      published: publish,
      main_image: prepared.mainImage,
      canonical_url: prepared.canonicalUrl,
      tags: prepared.devtoTags,
      ...(prepared.devtoOrgId ? { organization_id: prepared.devtoOrgId } : {}),
    };

    const res = await syndicateToDevto(payload, {
      apiKey,
      updateId: existing?.id,
    });
    console.log(
      `✅ Dev.to ${existing ? 'updated' : publish ? 'published' : 'drafted'} (id: ${res.id}): ${res.url || 'https://dev.to/dashboard'}`
    );
    return;
  }

  // Automatic push sync: git diff + self-healing check for any recent (<=7d) post missing on Dev.to
  const changes = detectGitChangedEnglishPosts(beforeSha, afterSha);
  const queuedPaths = new Set(changes.map((c) => c.filePath));

  for (const folder of discoverPostFolders()) {
    const enPath = path.join(folder.fullPath, 'en.md');
    if (!fs.existsSync(enPath) || queuedPaths.has(enPath)) continue;
    const prepared = buildPreparedPost(enPath, 'en', defaultOrgId);
    if (prepared.meta.devto === false) continue;
    if (
      isRecentPost(prepared.meta.pubDate, 7) &&
      !byCanonical.has(normalizeUrlForCompare(prepared.canonicalUrl))
    ) {
      changes.push({ status: 'A', filePath: enPath });
      queuedPaths.add(enPath);
    }
  }

  if (changes.length === 0) {
    console.log('ℹ️ No new or modified English posts to sync to Dev.to.');
    return;
  }

  for (const change of changes) {
    if (!fs.existsSync(change.filePath)) continue;
    const prepared = buildPreparedPost(change.filePath, 'en', defaultOrgId);
    const relPath = path.relative(process.cwd(), change.filePath);

    if (prepared.meta.devto === false) {
      console.log(`⏭️ Skipping ${relPath} (devto: false in frontmatter).`);
      continue;
    }

    const existing = byCanonical.get(
      normalizeUrlForCompare(prepared.canonicalUrl)
    );

    if (existing) {
      await waitForLiveAsset(prepared.mainImage);
      const payload = {
        title: prepared.meta.title,
        description: truncateAtWord(prepared.meta.description, 155),
        body_markdown: prepared.bodyMarkdown,
        published: Boolean(existing.published),
        main_image: prepared.mainImage,
        canonical_url: prepared.canonicalUrl,
        tags: prepared.devtoTags,
        ...(prepared.devtoOrgId ? { organization_id: prepared.devtoOrgId } : {}),
      };
      const res = await syndicateToDevto(payload, {
        apiKey,
        updateId: existing.id,
      });
      console.log(
        `🔄 Updated existing Dev.to article (id: ${res.id}) for ${relPath}: ${res.url || 'https://dev.to/dashboard'}`
      );
    } else if (change.status === 'A' && isRecentPost(prepared.meta.pubDate)) {
      await waitForLiveAsset(prepared.mainImage);
      const payload = {
        title: prepared.meta.title,
        description: truncateAtWord(prepared.meta.description, 155),
        body_markdown: prepared.bodyMarkdown,
        published: true,
        main_image: prepared.mainImage,
        canonical_url: prepared.canonicalUrl,
        tags: prepared.devtoTags,
        ...(prepared.devtoOrgId ? { organization_id: prepared.devtoOrgId } : {}),
      };
      const res = await syndicateToDevto(payload, { apiKey });
      console.log(
        `🚀 Published new Dev.to article (id: ${res.id}) for ${relPath}: ${res.url}`
      );
    } else {
      console.log(
        `⏭️ Skipping ${relPath} (not on Dev.to yet and status="${change.status}", pubDate="${prepared.meta.pubDate}"). Use workflow_dispatch or \`npm run syndicate\` to publish older posts.`
      );
    }
  }
}

function printUsage(recentFolders) {
  console.log(`Usage:
  npm run syndicate -- <post-folder-or-keyword> [options]
  npm run syndicate -- --latest [options]
  npm run syndicate -- --ci

Options:
  --draft             Create as draft if new (DEFAULT — existing published posts stay published on update)
  --publish           Publish immediately with current timestamp (or publish an existing draft)
  --dry-run           Preview transformed metadata & markdown without calling APIs
  --social            Print ready-to-paste ES + EN links & checklist for Buffer
  --ci                GitHub Actions mode: auto-publishes new en.md posts & auto-updates edited ones
  --lang=en|es        Language version to syndicate (default: en)
  --personal          Post to personal Dev.to profile instead of GDE org (${DEFAULT_DEVTO_ORG_ID})
  --org=<id>          Override Dev.to organization_id (default: ${DEFAULT_DEVTO_ORG_ID})
  --update=<id>       Explicitly update a Dev.to article by numeric ID (auto-detected via canonical_url otherwise)
  --target=all|devto|hashnode   Target platform(s) (default: all configured)

Recent posts:
${recentFolders.map((f) => `  - ${f.folder}`).join('\n')}`);
}

async function main() {
  loadEnvFiles();

  const args = process.argv.slice(2);
  const allFolders = discoverPostFolders();
  const recentFolders = allFolders.slice(-5);

  const isPersonal = args.includes('--personal');
  const orgArg = args.find((a) => a.startsWith('--org='));
  const envOrg = process.env.DEVTO_ORG_ID;
  let defaultOrgId = DEFAULT_DEVTO_ORG_ID;
  if (isPersonal || envOrg === 'none') {
    defaultOrgId = undefined;
  } else if (orgArg) {
    defaultOrgId = Number(orgArg.split('=')[1]);
  } else if (envOrg) {
    defaultOrgId = Number(envOrg);
  }

  if (args.includes('--ci')) {
    await runCiSync({ defaultOrgId });
    return;
  }

  if (args.includes('--help') || args.includes('-h') || args.length === 0) {
    printUsage(recentFolders);
    process.exit(0);
  }

  const publishFlag = args.includes('--publish');
  const dryRun = args.includes('--dry-run');
  const showSocial = args.includes('--social');
  const useLatest = args.includes('--latest');

  const langArg = args.find((a) => a.startsWith('--lang='));
  const lang = langArg ? langArg.split('=')[1] : 'en';

  const targetArg = args.find((a) => a.startsWith('--target='));
  const target = targetArg ? targetArg.split('=')[1] : 'all';

  const updateArg = args.find((a) => a.startsWith('--update='));
  const explicitUpdateId = updateArg ? updateArg.split('=')[1] : undefined;

  const queryArg = args.find((a) => !a.startsWith('--'));
  let selected;
  if (useLatest) {
    selected = allFolders[allFolders.length - 1];
  } else if (queryArg) {
    const matches = allFolders.filter((f) =>
      f.folder.toLowerCase().includes(queryArg.toLowerCase())
    );
    if (matches.length === 0) {
      console.error(`No post folder matched "${queryArg}".`);
      printUsage(recentFolders);
      process.exit(1);
    }
    selected = matches[matches.length - 1];
  } else {
    console.error('Please specify a post keyword/folder or pass --latest.');
    printUsage(recentFolders);
    process.exit(1);
  }

  const mdPath = path.join(selected.fullPath, `${lang}.md`);
  if (!fs.existsSync(mdPath)) {
    console.error(`File not found: ${mdPath}`);
    process.exit(1);
  }

  const prepared = buildPreparedPost(mdPath, lang, defaultOrgId);

  if (showSocial) {
    const esPath = path.join(selected.fullPath, 'es.md');
    const enPath = path.join(selected.fullPath, 'en.md');
    const esMeta = fs.existsSync(esPath)
      ? parseFrontmatter(fs.readFileSync(esPath, 'utf8')).meta
      : null;
    const enMeta = fs.existsSync(enPath)
      ? parseFrontmatter(fs.readFileSync(enPath, 'utf8')).meta
      : null;

    console.log('\n=== Buffer / Social Kit ===');
    if (esMeta) {
      console.log(`ES Title : ${esMeta.title}`);
      console.log(`ES URL   : ${SITE_URL}/blog/${esMeta.urlSlug}/`);
    }
    if (enMeta) {
      console.log(`EN Title : ${enMeta.title}`);
      console.log(`EN URL   : ${SITE_URL}/en/blog/${enMeta.urlSlug}/`);
    }
    if (enMeta && enMeta.devto !== false && !enMeta.devtoPersonal) {
      console.log('GDE Tags : #GDE #GoogleDeveloperExperts');
    }
    if (esMeta && enMeta) {
      console.log('\nLinkedIn First Comment (paste into Buffer "First Comment"):');
      console.log(
        `🇪🇸 Leer en español: ${SITE_URL}/blog/${esMeta.urlSlug}/\n🇬🇧 Read in English: ${SITE_URL}/en/blog/${enMeta.urlSlug}/`
      );
    }
    console.log('===========================\n');
    if (dryRun) return;
  }

  console.log(`Post          : ${selected.folder} (${lang}.md)`);
  console.log(`Title         : ${prepared.meta.title}`);
  console.log(`Canonical URL : ${prepared.canonicalUrl}`);
  console.log(`Cover Image   : ${prepared.mainImage}`);
  console.log(`Dev.to Org ID : ${prepared.devtoOrgId ?? '(personal profile)'}`);
  console.log(`Dev.to Tags   : ${prepared.devtoTags.join(', ')}`);

  if (dryRun) {
    console.log(
      `Mode          : ${publishFlag ? 'PUBLISH LIVE' : 'DRAFT (or keep published if updating)'}`
    );
    console.log('\n--- Dry-run Markdown Preview (first 900 chars) ---');
    console.log(prepared.bodyMarkdown.slice(0, 900));
    console.log('\n--- Dry-run Markdown Tail (last 350 chars) ---');
    console.log(prepared.bodyMarkdown.slice(-350));
    return;
  }

  const wantDevto = target === 'all' || target === 'devto';
  const wantHashnode = target === 'all' || target === 'hashnode';

  if (wantDevto) {
    const apiKey = process.env.DEVTO_API_KEY;
    if (!apiKey) {
      console.error(
        '\nMissing DEVTO_API_KEY in .env. Generate one at https://dev.to/settings/extensions and save it to .env.'
      );
      process.exit(1);
    }

    let updateId = explicitUpdateId;
    let existingArticle = null;
    if (!updateId) {
      const existingList = await fetchMyDevtoArticles(apiKey);
      existingArticle = existingList.find(
        (a) =>
          normalizeUrlForCompare(a.canonical_url) ===
          normalizeUrlForCompare(prepared.canonicalUrl)
      );
      if (existingArticle) {
        updateId = existingArticle.id;
      }
    }

    const shouldPublish = publishFlag
      ? true
      : existingArticle
        ? Boolean(existingArticle.published)
        : false;

    const devtoPayload = {
      title: prepared.meta.title,
      description: truncateAtWord(prepared.meta.description, 155),
      body_markdown: prepared.bodyMarkdown,
      published: shouldPublish,
      main_image: prepared.mainImage,
      canonical_url: prepared.canonicalUrl,
      tags: prepared.devtoTags,
      ...(prepared.devtoOrgId ? { organization_id: prepared.devtoOrgId } : {}),
    };

    const result = await syndicateToDevto(devtoPayload, { apiKey, updateId });
    console.log(
      `\n✅ Dev.to ${updateId ? 'updated' : shouldPublish ? 'published' : 'draft saved'} (id: ${result.id}): ${result.url || 'https://dev.to/dashboard'}`
    );
  }

  if (wantHashnode) {
    const pat = process.env.HASHNODE_PAT;
    const publicationId = process.env.HASHNODE_PUBLICATION_ID;
    if (pat && publicationId) {
      const hnResult = await syndicateToHashnode(
        {
          title: prepared.meta.title,
          description: prepared.meta.description,
          bodyMarkdown: prepared.bodyMarkdown,
          canonicalUrl: prepared.canonicalUrl,
          mainImage: prepared.mainImage,
          tags: prepared.meta.tags,
          publish: publishFlag,
        },
        { pat, publicationId }
      );
      console.log(
        `✅ Hashnode ${publishFlag ? 'published' : 'draft saved'} (id: ${hnResult.id}): ${hnResult.url || 'https://hashnode.com/drafts'}`
      );
    } else if (target === 'hashnode') {
      console.error(
        '\nMissing HASHNODE_PAT or HASHNODE_PUBLICATION_ID in .env.'
      );
      process.exit(1);
    }
  }
}

main().catch((err) => {
  console.error(`\n❌ Syndication failed: ${err.message}`);
  process.exit(1);
});
