import { copyFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { preview } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const basePath = process.env.BASE_PATH || '/'
const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`
const outFile = path.join(root, 'dist', 'building-atlantas-future.pdf')
const publicFile = path.join(root, 'public', 'building-atlantas-future.pdf')

const previewServer = await preview({
  root,
  preview: {
    port: 4173,
    strictPort: true,
  },
})

const localUrl = previewServer.resolvedUrls?.local?.[0]
if (!localUrl) {
  throw new Error('Vite preview did not return a local URL')
}

const pageUrl = new URL(normalizedBase, localUrl).href

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 900, height: 1400 },
})

try {
  await page.goto(pageUrl, { waitUntil: 'networkidle' })
  await page.emulateMedia({ media: 'screen' })

  await page.addStyleTag({
    content: `
      .site-nav,
      .cta-band,
      .site-footer,
      .brief__download,
      .toc {
        display: none !important;
      }

      body {
        background: #ffffff !important;
        font-size: 10.5pt !important;
      }

      .hero,
      .section-banner,
      th {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      .hero__copy h1 {
        font-size: 22pt !important;
      }

      .hero__lede {
        font-size: 11pt !important;
      }

      .hero__sub,
      .brief__meta,
      .brief p,
      .brief li,
      .source-list,
      .pull-stat__label,
      .note {
        font-size: 10pt !important;
      }

      .section-banner {
        font-size: 14pt !important;
      }

      .brief h3 {
        font-size: 12pt !important;
      }

      .brief h4 {
        font-size: 10.5pt !important;
      }

      .pull-stat__value {
        font-size: 16pt !important;
      }

      .brief section {
        break-before: page;
        page-break-before: always;
      }

      .brief .container {
        width: 100% !important;
        max-width: none !important;
      }

      .table-wrap {
        overflow: visible !important;
        width: 100% !important;
        max-width: 100% !important;
      }

      table {
        width: 100% !important;
        max-width: 100% !important;
        table-layout: auto !important;
        font-size: 8.5pt !important;
      }

      th,
      td {
        padding: 0.35rem 0.4rem !important;
        vertical-align: top !important;
      }

      th {
        white-space: nowrap !important;
        overflow-wrap: normal !important;
        word-break: keep-all !important;
      }

      td {
        white-space: normal !important;
        overflow-wrap: break-word !important;
        word-break: break-word !important;
      }

      td.num {
        white-space: nowrap !important;
        text-align: right !important;
      }

      #beltline-rail table td:first-child {
        white-space: nowrap !important;
        overflow-wrap: normal !important;
        word-break: keep-all !important;
      }
    `,
  })

  await page.evaluate(() => {
    const table = document.querySelector('#beltline-rail table')
    if (!table) return

    table.querySelectorAll('tbody tr td:first-child').forEach((td) => {
      const target = td.querySelector('strong') ?? td
      const text = target.textContent ?? ''
      if (!text.includes(' (')) return
      target.innerHTML = text.replace(' (', '<br>(')
    })
  })

  await new Promise((resolve) => setTimeout(resolve, 250))

  await page.pdf({
    path: outFile,
    format: 'Letter',
    printBackground: true,
    margin: {
      top: '1in',
      right: '1in',
      bottom: '1in',
      left: '1in',
    },
  })

  await mkdir(path.dirname(publicFile), { recursive: true })
  await copyFile(outFile, publicFile)

  console.log(`Wrote ${path.relative(root, outFile)}`)
  console.log(`Copied ${path.relative(root, publicFile)}`)
} finally {
  await browser.close()
  await previewServer.close()
}
