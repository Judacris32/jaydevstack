// Generates the JayDev logo C files and PNG icons from one geometry source.
import sharp from 'sharp'
import { writeFileSync, mkdirSync } from 'node:fs'

const EMBER = '#FF6A00', NIGHT = '#0B0A14', CREAM = '#FFF4EC'
const dot = `<rect x="489" y="292" width="108" height="108" fill="${EMBER}"/>`
const j = (c) => `<path fill="${c}" d="M489 428H597V735A173 173 0 0 1 424 908A176 176 0 0 1 248 732V720H356V732A68 68 0 0 0 424 800A65 65 0 0 0 489 735Z"/>`
const d = (c) => `<path fill="${c}" d="M625 292H725A308 308 0 0 1 725 908H625V800H725A200 200 0 0 0 725 400H625Z"/>`
const code = `<g fill="none" stroke="${EMBER}" stroke-width="20" stroke-linecap="square"><path d="M743 566L711 600L743 634"/><path d="M793 548L773 652"/><path d="M823 566L855 600L823 634"/></g>`
const mark = (c, withCode = true) => dot + j(c) + d(c) + (withCode ? code : '')
const VB = '240 284 802 632'
const svg = (inner, vb = VB) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`

// App icon: mark centred on a night rounded square
const icon = (size, { round = true, pad = 0.2, withCode = true, bg = NIGHT, fg = CREAM } = {}) => {
  const box = 1000
  const inner = box * (1 - pad * 2)
  const scale = inner / 802
  const h = 632 * scale
  const tx = box * pad - 240 * scale
  const ty = (box - h) / 2 - 284 * scale
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}" width="${size}" height="${size}">` +
    `<rect width="${box}" height="${box}" rx="${round ? 220 : 0}" fill="${bg}"/>` +
    `<g transform="translate(${tx} ${ty}) scale(${scale})">${mark(fg, withCode)}</g></svg>`
}

mkdirSync('public/brand', { recursive: true })
writeFileSync('public/brand/jaydev-mark.svg', svg(mark(NIGHT)))
writeFileSync('public/brand/jaydev-mark-light.svg', svg(mark(CREAM)))
writeFileSync('public/brand/jaydev-mark-simple.svg', svg(mark(NIGHT, false)))
writeFileSync('app/icon.svg', icon(32, { pad: 0.16, withCode: false }))

const out = [
  ['public/icons/icon-192.png', icon(192, { pad: 0.15 })],
  ['public/icons/icon-512.png', icon(512, { pad: 0.15 })],
  ['public/icons/maskable-512.png', icon(512, { round: false, pad: 0.26 })],
  ['app/apple-icon.png', icon(180, { round: false, pad: 0.16 })],
  ['public/icons/favicon-32.png', icon(32, { pad: 0.16, withCode: false })],
]
for (const [file, s] of out) await sharp(Buffer.from(s)).png().toFile(file)

// Open Graph base image (1200x630) is composed in app/opengraph-image.tsx instead.
console.log('brand files written')
