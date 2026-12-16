import { execFile } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { marked } from 'marked'

const execFileAsync = promisify(execFile)

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const proposalPath = path.join(root, 'proposal.md')
const outDir = path.join(root, 'src', 'generated')
const outFile = path.join(outDir, 'brief.ts')

const SECTION_IDS = {
  'How We Pay for Both Without Raising Taxes': 'executive-summary',
  'Fully Funding 22 Miles of Beltline Light Rail': 'beltline-rail',
  'Unlocking APS Universal Pre-K via TAD Expirations': 'universal-prek',
}

marked.setOptions({ gfm: true, breaks: false })

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function sectionId(title) {
  return SECTION_IDS[title] ?? slugify(title)
}

function hostFromUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

function labelFromUrl(url) {
  try {
    const host = hostFromUrl(url) ?? url
    const leaf = new URL(url).pathname.split('/').filter(Boolean).at(-1) ?? ''
    const nice = decodeURIComponent(leaf)
      .replace(/[-_]+/g, ' ')
      .replace(/\.[a-z0-9]+$/i, '')
      .trim()
    return nice ? `${host} — ${nice}` : host
  } catch {
    return url
  }
}

function labelWithHost(url, title) {
  const host = hostFromUrl(url)
  if (!host || !title) return title ?? labelFromUrl(url)
  if (title === host || title.startsWith(`${host} — `)) return title
  return `${host} — ${title}`
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
}

function cleanPageTitle(title, url) {
  let cleaned = decodeHtmlEntities(title).replace(/\s+/g, ' ').trim()
  cleaned = cleaned
    .replace(/\s*[-|–—]\s*YouTube$/i, '')
    .replace(/^Microsoft Word\s*[-–—]\s*/i, '')
    .trim()

  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    if (host.includes('youtube.com') || host === 'youtu.be') {
      cleaned = cleaned.replace(/\s*[-|–—]\s*YouTube$/i, '').trim()
    }
  } catch {
    // ignore invalid URLs
  }

  return cleaned || null
}

function extractTitleFromHtml(html) {
  const og =
    html.match(
      /<meta[^>]+property=["']og:title["'][^>]*content=["']([^"']+)["'][^>]*>/i,
    )?.[1] ??
    html.match(
      /<meta[^>]+content=["']([^"']+)["'][^>]*property=["']og:title["'][^>]*>/i,
    )?.[1]
  if (og) return og

  const twitter =
    html.match(
      /<meta[^>]+name=["']twitter:title["'][^>]*content=["']([^"']+)["'][^>]*>/i,
    )?.[1] ??
    html.match(
      /<meta[^>]+content=["']([^"']+)["'][^>]*name=["']twitter:title["'][^>]*>/i,
    )?.[1]
  if (twitter) return twitter

  return html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? null
}

function extractTitleFromPdf(bytes) {
  const text = Buffer.from(bytes).toString('latin1')
  const match = text.match(/\/Title\s*\((?:\\.|[^\\)])*\)/)
  if (!match) return null

  const raw = match[0].slice(match[0].indexOf('(') + 1, -1)
  const decoded = raw
    .replace(/\\([nrtbf()\\])/g, (_, ch) => {
      const map = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\' }
      return map[ch] ?? ch
    })
    .replace(/\\(\d{1,3})/g, (_, oct) => String.fromCharCode(Number.parseInt(oct, 8)))

  return decoded.trim() || null
}

// Prefer these titles when present so builds stay offline-friendly and stable.
// New [[source](...)] URLs without an entry are resolved from the live page title.
const SOURCE_TITLE_OVERRIDES = {
  'https://beltline.org/blog/a-recap-on-the-beltline-transit-study/':
    'A Recap of the Atlanta Beltline Transit Study | Beltline',
  'https://atlanta.urbanize.city/post/underground-development-pause-marta-infill-stations-4m-penthouse':
    'Underground development pause; MARTA infill stations; $4M penthouse',
  'https://www.atlaudit.org/uploads/3/9/5/8/39584481/26.06_moving_atlanta_forward_2026_annual_review_-_final_8.6.26.pdf':
    'Moving Atlanta Forward 2026 Annual Review',
  'https://www.youtube.com/watch?v=VpQDBgVBQto':
    'November Board Meeting - November 2, 2026',
  'https://www.atlantapublicschools.us/about/strategic-plan':
    'Strategic Plan - Atlanta Public Schools',
  'https://www.atlantapublicschools.us/boe/tax-allocation-districts':
    'Tax Allocation Districts - Atlanta Public Schools',
  'https://www.investatlanta.com/about-us/statements-records':
    'Annual Reports, Statements & Records',
  'https://www.investatlanta.com/assets/bl_tad_fs_2025-06-30_final-audited_ZW1WKyP.pdf':
    'Beltline Tax Allocation District Fund Financial Statements (June 30, 2025)',
}

const CURL_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'

async function curlBuffer(url, extraArgs = []) {
  const { stdout } = await execFileAsync(
    'curl',
    ['-fsSL', '-A', CURL_UA, '--max-time', '25', '-L', ...extraArgs, url],
    { encoding: 'buffer', maxBuffer: 12 * 1024 * 1024 },
  )
  return stdout
}

async function fetchPdfTitle(url) {
  try {
    // Prefer the trailer/info dict near the end of the file.
    const tail = await curlBuffer(url, ['--range', '-262144'])
    const fromTail = extractTitleFromPdf(tail)
    if (fromTail) return cleanPageTitle(fromTail, url)

    const full = await curlBuffer(url)
    const fromFull = extractTitleFromPdf(full)
    return fromFull ? cleanPageTitle(fromFull, url) : null
  } catch {
    return null
  }
}

async function fetchSourceTitle(url) {
  if (SOURCE_TITLE_OVERRIDES[url]) {
    return SOURCE_TITLE_OVERRIDES[url]
  }

  try {
    if (/\.pdf(?:$|\?)/i.test(url)) {
      return await fetchPdfTitle(url)
    }

    const html = (await curlBuffer(url)).toString('utf8')
    // Cloudflare interstitial pages are not usable titles.
    if (/just a moment/i.test(html) && html.length < 20_000) return null
    const title = extractTitleFromHtml(html)
    return title ? cleanPageTitle(title, url) : null
  } catch (err) {
    console.warn(`Could not resolve title for ${url}: ${err.message}`)
    return null
  }
}

async function resolveSourceLabels(sources) {
  const uniqueHrefs = [...new Set(sources.map((s) => s.href))]
  const titles = new Map()

  await Promise.all(
    uniqueHrefs.map(async (href) => {
      const title = await fetchSourceTitle(href)
      titles.set(href, title ? labelWithHost(href, title) : labelFromUrl(href))
    }),
  )

  for (const source of sources) {
    source.label = titles.get(source.href) ?? labelFromUrl(source.href)
  }
}

function normalizeMarkdown(md) {
  return md
    .replace(/\\\$/g, '$')
    .replace(/\\~/g, '~')
    .replace(/\\&/g, '&')
    .replace(/\\\./g, '.')
    .replace(/\r\n/g, '\n')
}

function extractSources(md) {
  const sources = []
  const sourcePattern = /\s*\\?\[\[source]\((https?:[^)\s]+)\)\\?\]/g

  const withFootnotes = md.replace(sourcePattern, (_, href) => {
    const existing = sources.find((s) => s.href === href)
    if (existing) return `^^${existing.id}^^`

    const id = sources.length + 1
    sources.push({ id, href, label: labelFromUrl(href) })
    return `^^${id}^^`
  })

  return { markdown: withFootnotes, sources }
}

function splitSections(md) {
  const lines = md.split('\n')
  const blocks = []
  let current = { title: null, lines: [] }

  for (const line of lines) {
    if (line.startsWith('## ')) {
      if (current.title !== null || current.lines.some((l) => l.trim())) {
        blocks.push(current)
      }
      current = { title: line.slice(3).trim(), lines: [] }
      continue
    }
    current.lines.push(line)
  }
  blocks.push(current)
  return blocks
}

function parseFront(blockLines) {
  const text = blockLines.join('\n').trim()
  const titleMatch = text.match(/^#\s+(.+)$/m)
  const ledeMatch = text.match(/^###\s+(.+)$/m)
  const title = titleMatch?.[1]?.trim() ?? "Building Atlanta's Future"
  const lede = ledeMatch?.[1]?.trim() ?? ''

  let body = text
    .replace(/^#\s+.+$/m, '')
    .replace(/^###\s+.+$/m, '')
    .trim()

  const keyFigures = []
  const keyStart = body.search(/\*\*Key figures\*\*/i)
  if (keyStart !== -1) {
    const after = body.slice(keyStart)
    const endMatch = after.search(/\n---|\n##\s/)
    const block = endMatch === -1 ? after : after.slice(0, endMatch)
    const itemLines = []
    for (const line of block.split('\n').slice(1)) {
      if (/^\s*-\s+/.test(line)) {
        itemLines.push(line.replace(/^\s*-\s+/, '').trim())
      } else if (itemLines.length && line.trim()) {
        itemLines[itemLines.length - 1] += ` ${line.trim()}`
      }
    }
    for (const raw of itemLines) {
      const valueMatch = raw.match(/^\*\*([^*]+)\*\*\s*(.*)$/s)
      if (valueMatch) {
        keyFigures.push({
          value: valueMatch[1].trim(),
          label: valueMatch[2].replace(/\s+/g, ' ').trim(),
        })
      }
    }
    body = `${body.slice(0, keyStart)}${body.slice(keyStart + block.length)}`.trim()
  }

  body = body.replace(/^---\s*/gm, '').trim()
  return { title, lede, intro: body, keyFigures }
}

function footnotesToHtml(html) {
  return html.replace(
    /\^\^(\d+)\^\^/g,
    '<sup class="footnote"><a href="#fn-$1" aria-label="Source $1">$1</a></sup>',
  )
}

function enhanceLists(html) {
  // Top-level funding lists whose items begin with a bold label
  return html.replace(/<ul>([\s\S]*?)<\/ul>/g, (full, inner) => {
    if (inner.includes('<ul>')) {
      // Only mark the outer list when nested (More MARTA case)
      const openCount = (full.match(/<ul>/g) ?? []).length
      if (openCount > 1) {
        return full.replace('<ul>', '<ul class="source-list">')
      }
    }
    if (/<li>\s*(?:<p>)?<strong>[^<]+<\/strong>:/.test(inner)) {
      return `<ul class="source-list">${inner}</ul>`
    }
    return full
  })
}

function renderMarkdown(md) {
  let html = marked.parse(md, { async: false })
  html = footnotesToHtml(html)
  html = enhanceLists(html)
  return html.trim()
}

function renderKeyFigures(figures) {
  if (!figures.length) return ''
  const items = figures
    .map((fig) => {
      const label = footnotesToHtml(renderMarkdown(fig.label))
        .replace(/^<p>|<\/p>$/g, '')
      return `<div class="pull-stat__item"><div class="pull-stat__value">${escapeHtml(fig.value)}</div><div class="pull-stat__label">${label}</div></div>`
    })
    .join('')
  return `<div class="pull-stat">${items}</div>`
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderSources(sources) {
  if (!sources.length) return ''
  const items = sources
    .map(
      (s) =>
        `<li id="fn-${s.id}"><a href="${escapeHtml(s.href)}" target="_blank" rel="noreferrer">${escapeHtml(s.label)}</a></li>`,
    )
    .join('\n')
  return `<section class="sources" aria-labelledby="sources-heading">
  <div class="scroll-anchor" id="sources" aria-hidden="true"></div>
  <h2 id="sources-heading" class="section-banner">Sources</h2>
  <ol class="sources__list">
    ${items}
  </ol>
</section>`
}

function toTsString(value) {
  return JSON.stringify(value)
}

const raw = await readFile(proposalPath, 'utf8')
const normalized = normalizeMarkdown(raw)
const { markdown, sources } = extractSources(normalized)
await resolveSourceLabels(sources)
const blocks = splitSections(markdown)

const preamble = blocks[0]
const { title, lede, intro, keyFigures } = parseFront(preamble.lines)

let takeAction = ''
const contentSections = []

for (const block of blocks.slice(1)) {
  if (!block.title) continue
  if (block.title === 'Take Action') {
    takeAction = block.lines.join('\n').replace(/^---\s*/gm, '').trim()
    continue
  }

  const id = sectionId(block.title)
  const bodyMd = block.lines.join('\n').replace(/^---\s*/gm, '').trim()
  const bodyHtml = renderMarkdown(bodyMd)
  contentSections.push({
    id,
    title: block.title,
    html: `<section aria-labelledby="${id}-heading">
  <div class="scroll-anchor" id="${id}" aria-hidden="true"></div>
  <h2 id="${id}-heading" class="section-banner">${escapeHtml(block.title)}</h2>
  ${bodyHtml}
</section>`,
  })
}

const introHtml = [
  renderMarkdown(intro),
  renderKeyFigures(keyFigures),
]
  .filter(Boolean)
  .join('\n')

const briefHtml = [
  introHtml,
  ...contentSections.map((s) => s.html),
  renderSources(sources),
]
  .filter(Boolean)
  .join('\n\n')

const toc = contentSections.map((s) => ({ id: s.id, title: s.title }))
const takeActionHtml = takeAction
  ? footnotesToHtml(renderMarkdown(takeAction)).replace(/^<p>|<\/p>$/g, '')
  : ''

await mkdir(outDir, { recursive: true })

const file = `/* eslint-disable */
/* Auto-generated from proposal.md by scripts/generate-html.mjs — do not edit. */

export const meta = {
  title: ${toTsString(title)},
  lede: ${toTsString(lede)},
  takeActionHtml: ${toTsString(takeActionHtml)},
  toc: ${toTsString(toc)},
} as const

export const briefHtml = ${toTsString(briefHtml)}
`

await writeFile(outFile, file, 'utf8')
console.log(`Wrote ${path.relative(root, outFile)}`)
console.log(`Sections: ${contentSections.map((s) => s.id).join(', ')}`)
console.log(`Sources: ${sources.length}`)
