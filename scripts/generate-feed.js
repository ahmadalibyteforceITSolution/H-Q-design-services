import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { allBlogs, architectureImages, getCategoryForKeyword } from '../src/data/blogData.js'
import { allFlatKeywords, slugifyKeyword } from '../src/data/keywordsData.js'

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
const feedBlogs = allBlogs.slice(0, 500)
const feedKeywords = allFlatKeywords.slice(0, 200)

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
  <title>${escapeXml('H&Q Design Services | Architecture & Interior Design Studio Lahore')}</title>
  <link>${baseUrl}</link>
  <description>${escapeXml("Pakistan's premier architecture & interior design studio in Lahore. 3,000+ architectural guides, 3D elevation renders, and floor plans in DHA, Gulberg, & Bahria Town.")}</description>
  <language>en</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
  <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
`

const addedFeedUrls = new Set()

feedBlogs.forEach(b => {
  const itemLink = `${baseUrl}/blog/${b.slug}`
  if (addedFeedUrls.has(itemLink)) return
  addedFeedUrls.add(itemLink)
  const pubDate = formatRfc822(b.date)
  const imgUrl = b.image || `${baseUrl}/logo.png`
  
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
  const itemLink = `${baseUrl}/keywords/${slug}`
  if (addedFeedUrls.has(itemLink)) return
  addedFeedUrls.add(itemLink)
  const cat = getCategoryForKeyword(kw)
  const imgUrl = architectureImages[idx % architectureImages.length]
  
  xml += `  <item>
    <title>${escapeXml(kw + ' - 2026 Architectural Plan & Cost Matrix')}</title>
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
