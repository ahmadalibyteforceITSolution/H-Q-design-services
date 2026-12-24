import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { allBlogs } from '../src/data/blogData.js'
import { toPinterestVerticalImage, getPinterestBoardForPost, buildPinterestPinDescription } from '../src/utils/pinterest.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.join(__dirname, '..')

const cleanEnv = (val) => String(val || '').trim().replace(/^["']|["']$/g, '')
const SITE_URL = (process.env.SITE_URL || 'https://www.hqdesignservices.com').replace(/\/$/, '')
const FB_PAGE_ID = cleanEnv(process.env.FB_PAGE_ID) || '473657479322224'
const FB_PAGE_ACCESS_TOKEN = cleanEnv(process.env.FB_PAGE_ACCESS_TOKEN)
const PINTEREST_ACCESS_TOKEN = cleanEnv(process.env.PINTEREST_ACCESS_TOKEN)
const PINTEREST_BOARD_ID = cleanEnv(process.env.PINTEREST_BOARD_ID)
const PINTEREST_BOARD_NAME = cleanEnv(process.env.PINTEREST_BOARD_NAME)

const STATE_FILE = path.join(projectRoot, '.social-published.json')
const EXPORT_DIR = path.join(projectRoot, 'social-exports')

const args = process.argv.slice(2)
const getArg = (prefix, fallback = null) => {
  const match = args.find(a => a.startsWith(prefix + '='))
  return match ? match.slice(prefix.length + 1) : fallback
}
const hasFlag = (flag) => args.includes(flag)

const modeExport = hasFlag('--export')
const modeStagger = hasFlag('--stagger')
const modeCommentExisting = hasFlag('--comment-existing')
const dryRun = hasFlag('--dry-run')
const platform = (getArg('--platform', 'all') || 'all').toLowerCase()
const limit = parseInt(getArg('--limit', '20'), 10)
const offset = parseInt(getArg('--offset', '0'), 10)
const delayMs = parseInt(getArg('--delay', '2500'), 10)

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const loadState = () => {
  if (fs.existsSync(STATE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'))
    } catch {
      return { facebook: [], pinterest: [] }
    }
  }
  return { facebook: [], pinterest: [] }
}

const saveState = (state) => {
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8')
}

const buildHashtags = (post) => {
  const kw = (post.keyword || '').toLowerCase()
  const tags = [
    '#HQDesignServices',
    '#ArchitectsInLahore',
    '#HouseDesignPakistan',
    '#3DElevation',
    '#InteriorDesignLahore',
    '#DHALahore'
  ]
  if (kw.includes('5 marla')) tags.push('#5MarlaHouseDesign')
  if (kw.includes('10 marla')) tags.push('#10MarlaHouseDesign')
  if (kw.includes('1 kanal')) tags.push('#1KanalHousePlan')
  if (kw.includes('spanish')) tags.push('#SpanishVilla')
  if (kw.includes('commercial')) tags.push('#CommercialArchitecture')
  if (kw.includes('cost')) tags.push('#ConstructionCostPakistan')
  return tags.join(' ')
}

const buildWhatsAppLink = (post) => {
  const msg = encodeURIComponent(`Assalam-o-Alaikum H&Q Design Services! I want a consultation regarding: ${post.title}`)
  return `https://wa.me/923416887454?text=${msg}`
}

const buildFacebookPayload = (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`
  const hashtags = buildHashtags(post)
  const waUrl = buildWhatsAppLink(post)
  return {
    link: url,
    message: `${post.title}\n\n${post.excerpt}\n\nRead full 2026 floor plans, 3D elevation details & BOQ cost estimates:\n${url}\n\nWhatsApp Direct Chat: ${waUrl}\nCall Studio Lahore: 0341-6887454\n\n${hashtags}`
  }
}

const buildPinterestPayload = (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`
  const title = post.title.slice(0, 100)
  const description = buildPinterestPinDescription(post)
  return {
    board_id: PINTEREST_BOARD_ID,
    title,
    description,
    link: url,
    alt_text: `${post.title} by H&Q Design Services Lahore`,
    media_source: {
      source_type: 'image_url',
      url: toPinterestVerticalImage(post.image)
    }
  }
}

const csvEscape = (value) => {
  const str = String(value ?? '').replace(/\r?\n/g, ' ')
  return `"${str.replace(/"/g, '""')}"`
}

const runExportCsv = () => {
  fs.mkdirSync(EXPORT_DIR, { recursive: true })

  // 1. Pinterest Bulk Create CSVs (200 pins per file per Pinterest Bulk Upload spec + combined file)
  const pinHeader = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords'].join(',')
  const pinRows = []
  const fbHeader = ['Slug', 'Post Title', 'Category', 'Link', 'Image URL', 'Facebook Page ID', 'Scheduled ISO Date', 'Facebook Post Message'].join(',')
  const fbRows = []

  const startDate = new Date()

  allBlogs.forEach((post, idx) => {
    const url = `${SITE_URL}/blog/${post.slug}`
    const hashtags = buildHashtags(post)
    const scheduleDate = new Date(startDate.getTime() + idx * 4 * 60 * 60 * 1000) // staggered every 4 hours
    const isoDate = modeStagger ? scheduleDate.toISOString().slice(0, 16).replace('T', ' ') : ''

    const pinTitle = post.title.slice(0, 100)
    const pinDesc = buildPinterestPinDescription(post)
    const pinBoard = getPinterestBoardForPost(post, PINTEREST_BOARD_NAME)
    const pinImage = toPinterestVerticalImage(post.image)
    const pinKeywords = [post.keyword, post.category, 'Architect in Lahore', 'House Design Pakistan', '3D Front Elevation', 'H&Q Design Services'].filter(Boolean).join(', ')

    pinRows.push([
      csvEscape(pinTitle),
      csvEscape(pinImage),
      csvEscape(pinBoard),
      csvEscape(''),
      csvEscape(pinDesc),
      csvEscape(url),
      csvEscape(isoDate),
      csvEscape(pinKeywords)
    ].join(','))

    const fbMsg = buildFacebookPayload(post).message
    fbRows.push([
      csvEscape(post.slug),
      csvEscape(post.title),
      csvEscape(post.category),
      csvEscape(url),
      csvEscape(post.image),
      csvEscape(FB_PAGE_ID),
      csvEscape(scheduleDate.toISOString()),
      csvEscape(fbMsg)
    ].join(','))
  })

  // Write master files
  fs.writeFileSync(path.join(EXPORT_DIR, 'pinterest-all-blogs.csv'), [pinHeader, ...pinRows].join('\n'), 'utf8')
  fs.writeFileSync(path.join(EXPORT_DIR, 'facebook-all-blogs.csv'), [fbHeader, ...fbRows].join('\n'), 'utf8')

  // Write 200-pin chunks for Pinterest's Bulk Create 200-row upload limit
  const chunkSize = 200
  let batchCount = 0
  for (let i = 0; i < pinRows.length; i += chunkSize) {
    batchCount++
    const chunk = pinRows.slice(i, i + chunkSize)
    fs.writeFileSync(
      path.join(EXPORT_DIR, `pinterest-bulk-batch-${String(batchCount).padStart(2, '0')}.csv`),
      [pinHeader, ...chunk].join('\n'),
      'utf8'
    )
  }

  console.log(`Exported ${allBlogs.length} blogs to ${EXPORT_DIR}:`)
  console.log(`- facebook-all-blogs.csv (${fbRows.length} rows for Facebook Page ID ${FB_PAGE_ID})`)
  console.log(`- pinterest-all-blogs.csv (${pinRows.length} rows) + ${batchCount} x 200-row Pinterest Bulk Upload batches`)
}

let resolvedFbPageToken = null
const getFacebookPageToken = async () => {
  if (resolvedFbPageToken) return resolvedFbPageToken
  if (!FB_PAGE_ACCESS_TOKEN) return ''
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}?fields=access_token&access_token=${encodeURIComponent(FB_PAGE_ACCESS_TOKEN)}`)
    const data = await res.json()
    if (res.ok && data?.access_token) {
      resolvedFbPageToken = data.access_token
      return resolvedFbPageToken
    }
  } catch {
    // Already a Page token
  }
  resolvedFbPageToken = FB_PAGE_ACCESS_TOKEN
  return resolvedFbPageToken
}

const buildFirstComment = (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`
  const waUrl = buildWhatsAppLink(post)
  return `Looking for ${post.keyword || post.title} floor plans, 4K 3D front elevations, or 2026 turnkey construction rates?\n\n• Read Full Guide: ${url}\n• 2026 Cost Calculator: ${SITE_URL}/tools?tab=cost-calc\n• 3D Portfolio: ${SITE_URL}/design-services-portfolio\n• WhatsApp Direct Consultation: ${waUrl}\n• Call Studio Lahore (DHA & Park View City): 0341-6887454`
}

const commentOnFacebookPost = async (postId, post, pageToken) => {
  if (dryRun) {
    console.log(`[DRY-RUN][Facebook Comment on ${postId}]`, buildFirstComment(post).slice(0, 90) + '...')
    return { ok: true, id: 'dry-run-comment' }
  }
  const res = await fetch(`https://graph.facebook.com/v21.0/${postId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: buildFirstComment(post),
      access_token: pageToken
    })
  })
  const data = await res.json()
  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Comment HTTP ${res.status}`)
  }
  return { ok: true, id: data.id }
}

const postToFacebook = async (post) => {
  const payload = buildFacebookPayload(post)
  if (dryRun) {
    console.log(`[DRY-RUN][Facebook Page ${FB_PAGE_ID}]`, payload.link)
    await commentOnFacebookPost('dry-run-post', post, 'dry-run')
    return { ok: true, id: 'dry-run', commentId: 'dry-run-comment' }
  }
  const pageToken = await getFacebookPageToken()
  const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}/feed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      access_token: pageToken
    })
  })
  const data = await res.json()
  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `HTTP ${res.status}`)
  }

  let commentId = null
  try {
    const c = await commentOnFacebookPost(data.id, post, pageToken)
    commentId = c.id
  } catch (err) {
    console.warn(`⚠️  Comment skipped for ${data.id}: ${err.message}`)
  }
  return { ok: true, id: data.id, commentId }
}

const postToPinterest = async (post) => {
  const payload = buildPinterestPayload(post)
  if (dryRun) {
    console.log(`[DRY-RUN][Pinterest Board ${PINTEREST_BOARD_ID || 'UNSET'}]`, payload.title, '->', payload.link)
    return { ok: true, id: 'dry-run' }
  }
  const res = await fetch('https://api.pinterest.com/v5/pins', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${PINTEREST_ACCESS_TOKEN}`
    },
    body: JSON.stringify(payload)
  })
  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.message || JSON.stringify(data))
  }
  return { ok: true, id: data.id }
}

const runApiPublish = async () => {
  const wantFacebook = platform === 'all' || platform === 'facebook'
  const wantPinterest = platform === 'all' || platform === 'pinterest'

  const doFacebook = wantFacebook && (dryRun || Boolean(FB_PAGE_ACCESS_TOKEN))
  const doPinterest = wantPinterest && (dryRun || Boolean(PINTEREST_ACCESS_TOKEN && PINTEREST_BOARD_ID))

  if (!dryRun) {
    if (wantFacebook && !FB_PAGE_ACCESS_TOKEN) {
      console.warn('⚠️  Skipping Facebook: FB_PAGE_ACCESS_TOKEN not configured (FB_PAGE_ID=' + FB_PAGE_ID + ').')
    }
    if (wantPinterest && (!PINTEREST_ACCESS_TOKEN || !PINTEREST_BOARD_ID)) {
      console.warn('⚠️  Skipping Pinterest: PINTEREST_ACCESS_TOKEN or PINTEREST_BOARD_ID not configured.')
    }
    if (!doFacebook && !doPinterest) {
      console.log('No social API tokens configured yet. Use --dry-run or --export, or add secrets to .env / GitHub Secrets.')
      return
    }
  }

  const state = loadState()
  const fbDone = new Set(state.facebook || [])
  const pinDone = new Set(state.pinterest || [])

  const candidates = allBlogs.slice(offset)
  let processed = 0

  for (const post of candidates) {
    if (processed >= limit) break

    const needsFb = doFacebook && !fbDone.has(post.slug)
    const needsPin = doPinterest && !pinDone.has(post.slug)
    if (!needsFb && !needsPin) continue

    processed++
    if (needsFb) {
      try {
        const out = await postToFacebook(post)
        console.log(`✅ Facebook published: ${post.slug} (${out.id})`)
        if (!dryRun) {
          fbDone.add(post.slug)
          state.facebook = Array.from(fbDone)
          saveState(state)
        }
      } catch (err) {
        console.error(`❌ Facebook failed (${post.slug}): ${err.message}`)
      }
    }

    if (needsPin) {
      try {
        const out = await postToPinterest(post)
        console.log(`✅ Pinterest pinned: ${post.slug} (${out.id})`)
        if (!dryRun) {
          pinDone.add(post.slug)
          state.pinterest = Array.from(pinDone)
          saveState(state)
        }
      } catch (err) {
        console.error(`❌ Pinterest failed (${post.slug}): ${err.message}`)
      }
    }

    if (!dryRun && processed < limit) {
      await sleep(delayMs)
    }
  }

  console.log(`Done. Processed ${processed} blog posts (mode: ${dryRun ? 'dry-run' : 'live'}).`)
}

const runCommentExisting = async () => {
  if (!FB_PAGE_ACCESS_TOKEN) {
    console.error('Missing FB_PAGE_ACCESS_TOKEN in environment.')
    process.exit(1)
  }
  const pageToken = await getFacebookPageToken()
  const feedRes = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}/feed?fields=id,message,comments.limit(5){from,message}&limit=${Math.min(limit, 50)}&access_token=${encodeURIComponent(pageToken)}`)
  const feedData = await feedRes.json()
  if (!feedRes.ok || feedData.error) {
    throw new Error(feedData.error?.message || `Feed HTTP ${feedRes.status}`)
  }

  let commented = 0
  for (const fbPost of (feedData.data || [])) {
    const existingComments = fbPost.comments?.data || []
    const alreadyCommented = existingComments.some(c => c.from?.id === FB_PAGE_ID)
    if (alreadyCommented) continue

    const matchedBlog = allBlogs.find(b => fbPost.message && fbPost.message.includes(b.slug)) || {
      slug: 'house-construction-cost-in-pakistan',
      keyword: 'H&Q Design Services Architecture',
      title: 'H&Q Design Services Lahore'
    }

    try {
      const c = await commentOnFacebookPost(fbPost.id, matchedBlog, pageToken)
      console.log(`✅ Commented on ${fbPost.id} (${c.id})`)
      commented++
      if (!dryRun) await sleep(delayMs)
    } catch (err) {
      console.error(`❌ Comment failed on ${fbPost.id}: ${err.message}`)
      break
    }
  }
  console.log(`Done commenting on ${commented} existing Facebook Page posts.`)
}

if (modeExport) {
  runExportCsv()
} else if (modeCommentExisting) {
  runCommentExisting()
} else {
  runApiPublish()
}
