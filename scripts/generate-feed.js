import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { allBlogs, architectureImages, getCategoryForKeyword } from '../src/data/blogData.js'
import { allFlatKeywords, slugifyKeyword } from '../src/data/keywordsData.js'
import { toPinterestVerticalImage, buildPinterestPinDescription, getPinterestBoardForPost } from '../src/utils/pinterest.js'

// Setup path equivalents in ES Modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.join(__dirname, '..')

const getBaseUrl = () => {
  if (process.env.SITE_URL && !process.env.SITE_URL.includes('vercel.app')) {
    return process.env.SITE_URL.replace(/\/$/, '')
  }
  return 'https://www.hqdesignservices.com'
}

const baseUrl = getBaseUrl()
const feedBlogs = allBlogs.slice(0, 50)
const feedKeywords = []

const escapeXml = (unsafe) => {
  if (!unsafe) return ''
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  })
}

const formatRfc822 = (dateStr) => {
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) {
      return new Date().toUTCString()
    }
    return d.toUTCString()
  } catch (error) {
    return new Date().toUTCString()
  }
}

let xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
  <title>${escapeXml('Architecture & Interior Design Guides in Lahore')}</title>
  <link>${baseUrl}</link>
  <description>${escapeXml("Pakistan's premier architecture & interior design studio in Lahore. Original architectural guides, 3D elevation renders, building bylaws, and floor plans in DHA, Gulberg, & Bahria Town.")}</description>
  <language>en</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
`

const toAbsoluteImg = (img) => {
  if (!img) return `${baseUrl}/logo.png`
  return img.startsWith('/') ? `${baseUrl}${img}` : img
}

const addedFeedUrls = new Set()

feedBlogs.forEach(b => {
  const itemLink = `${baseUrl}/${b.slug}`
  if (addedFeedUrls.has(itemLink)) return
  addedFeedUrls.add(itemLink)
  const pubDate = formatRfc822(b.date)
  const imgUrl = toAbsoluteImg(b.image)
  
  xml += `  <item>
    <title>${escapeXml(b.title)}</title>
    <link>${itemLink}</link>
    <guid isPermaLink="true">${itemLink}</guid>
    <pubDate>${pubDate}</pubDate>
    <category>${escapeXml(b.category)}</category>
    <description>${escapeXml(b.excerpt)}</description>
    <enclosure url="${escapeXml(imgUrl)}" type="image/jpeg" length="0" />
    <media:content url="${escapeXml(imgUrl)}" medium="image" type="image/jpeg" width="1200" height="800" />
  </item>
`
})

const todayRfc = new Date().toUTCString()
feedKeywords.forEach((kw, idx) => {
  const slug = slugifyKeyword(kw)
  const itemLink = `${baseUrl}/${slug}`
  if (addedFeedUrls.has(itemLink)) return
  addedFeedUrls.add(itemLink)
  const cat = getCategoryForKeyword(kw)
  const imgUrl = toAbsoluteImg(architectureImages[idx % architectureImages.length])
  
  xml += `  <item>
    <title>${escapeXml(kw + ': 2026 Architectural Plan & Cost Matrix')}</title>
    <link>${itemLink}</link>
    <guid isPermaLink="true">${itemLink}</guid>
    <pubDate>${todayRfc}</pubDate>
    <category>${escapeXml(cat)}</category>
    <description>${escapeXml('Comprehensive 2026 architectural designs, 3D elevations, floor plans, and construction cost estimates for ' + kw + ' in Pakistan.')}</description>
    <enclosure url="${escapeXml(imgUrl)}" type="image/jpeg" length="0" />
    <media:content url="${escapeXml(imgUrl)}" medium="image" type="image/jpeg" width="1200" height="800" />
  </item>
`
})

xml += `</channel>
</rss>
`

const outputPath = path.join(projectRoot, 'public/feed.xml')
fs.writeFileSync(outputPath, xml, 'utf8')

const distDir = path.join(projectRoot, 'dist')
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'feed.xml'), xml, 'utf8')
}
console.log(`Successfully generated RSS feed with ${addedFeedUrls.size} unique items in public/feed.xml.`)

// Generate dedicated Pinterest RSS Auto-Publish feed (2:3 vertical 1000x1500 images + board categories)
let pinXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
<channel>
  <title>${escapeXml('3D Elevations, House Plans & Luxury Interiors in Lahore')}</title>
  <link>${baseUrl}/interior-design-blog-lahore</link>
  <description>${escapeXml('Daily 3D front elevations, 5 Marla, 10 Marla & 1 Kanal house plans, and luxury interior architecture by H&Q Design Services Lahore (0341-6887454).')}</description>
  <language>en</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${baseUrl}/pinterest-feed.xml" rel="self" type="application/rss+xml" />
`

const addedPinUrls = new Set()
allBlogs.slice(0, 500).forEach(b => {
  const itemLink = `${baseUrl}/${b.slug}`
  if (addedPinUrls.has(itemLink)) return
  addedPinUrls.add(itemLink)

  const pubDate = formatRfc822(b.date)
  const pinImg = toPinterestVerticalImage(b.image || `${baseUrl}/logo.png`)
  const pinDesc = buildPinterestPinDescription(b)
  const boardCat = getPinterestBoardForPost(b)

  pinXml += `  <item>
    <title>${escapeXml(b.title.slice(0, 100))}</title>
    <link>${itemLink}</link>
    <guid isPermaLink="true">${itemLink}</guid>
    <pubDate>${pubDate}</pubDate>
    <category>${escapeXml(boardCat)}</category>
    <description>${escapeXml(pinDesc)}</description>
    <enclosure url="${escapeXml(pinImg)}" type="image/jpeg" length="0" />
    <media:content url="${escapeXml(pinImg)}" medium="image" type="image/jpeg" width="1000" height="1500" />
  </item>
`
})

pinXml += `</channel>
</rss>
`

fs.writeFileSync(path.join(projectRoot, 'public/pinterest-feed.xml'), pinXml, 'utf8')
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'pinterest-feed.xml'), pinXml, 'utf8')
}
console.log(`Successfully generated Pinterest RSS feed with ${addedPinUrls.size} vertical-image pins in public/pinterest-feed.xml.`)
