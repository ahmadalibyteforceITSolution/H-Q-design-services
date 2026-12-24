import SocialPostLog from './models/SocialPostLog.js';
import { allBlogs } from '../src/data/blogData.js';
import { toPinterestVerticalImage, buildPinterestPinDescription } from '../src/utils/pinterest.js';

const cleanToken = (val) => String(val || '').trim().replace(/^["']|["']$/g, '');
const SITE_URL = (process.env.SITE_URL || 'https://www.hqdesignservices.com').replace(/\/$/, '');
const FB_PAGE_ID = cleanToken(process.env.FB_PAGE_ID) || '473657479322224';
const FB_PAGE_ACCESS_TOKEN = cleanToken(process.env.FB_PAGE_ACCESS_TOKEN);
const PINTEREST_ACCESS_TOKEN = cleanToken(process.env.PINTEREST_ACCESS_TOKEN);
const PINTEREST_BOARD_ID = cleanToken(process.env.PINTEREST_BOARD_ID);
const CRON_SECRET = cleanToken(process.env.CRON_SECRET);

const buildHashtags = (post) => {
  const kw = (post.keyword || '').toLowerCase();
  const tags = [
    '#HQDesignServices',
    '#ArchitectsInLahore',
    '#HouseDesignPakistan',
    '#3DElevation',
    '#InteriorDesignLahore',
    '#DHALahore',
  ];
  if (kw.includes('5 marla')) tags.push('#5MarlaHouseDesign');
  if (kw.includes('10 marla')) tags.push('#10MarlaHouseDesign');
  if (kw.includes('1 kanal')) tags.push('#1KanalHousePlan');
  if (kw.includes('spanish')) tags.push('#SpanishVilla');
  if (kw.includes('commercial')) tags.push('#CommercialArchitecture');
  if (kw.includes('cost')) tags.push('#ConstructionCostPakistan');
  return tags.join(' ');
};

let resolvedFbPageToken = null;
const getFacebookPageToken = async () => {
  if (resolvedFbPageToken) return resolvedFbPageToken;
  if (!FB_PAGE_ACCESS_TOKEN) return '';
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}?fields=access_token&access_token=${encodeURIComponent(FB_PAGE_ACCESS_TOKEN)}`);
    const data = await res.json();
    if (res.ok && data?.access_token) {
      resolvedFbPageToken = data.access_token;
      return resolvedFbPageToken;
    }
  } catch {
    // Fall back to using the provided token directly (already a Page token)
  }
  resolvedFbPageToken = FB_PAGE_ACCESS_TOKEN;
  return resolvedFbPageToken;
};

const buildWhatsAppLink = (post) => {
  const msg = encodeURIComponent(`Assalam-o-Alaikum H&Q Design Services! I want a consultation regarding: ${post.title}`);
  return `https://wa.me/923416887454?text=${msg}`;
};

const buildFirstComment = (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const waUrl = buildWhatsAppLink(post);
  return `Looking for ${post.keyword || post.title} floor plans, 4K 3D front elevations, or 2026 turnkey construction rates?\n\n• Read Full Guide: ${url}\n• 2026 Cost Calculator: ${SITE_URL}/tools?tab=cost-calc\n• 3D Portfolio: ${SITE_URL}/design-services-portfolio\n• WhatsApp Direct Consultation: ${waUrl}\n• Call Studio Lahore (DHA & Park View City): 0341-6887454`;
};

const publishFacebookComment = async (postId, post, pageToken) => {
  const res = await fetch(`https://graph.facebook.com/v21.0/${postId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: buildFirstComment(post),
      access_token: pageToken,
    }),
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Comment HTTP ${res.status}`);
  }
  return data.id;
};

const publishFacebook = async (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const hashtags = buildHashtags(post);
  const waUrl = buildWhatsAppLink(post);
  const message = `${post.title}\n\n${post.excerpt}\n\nRead full 2026 floor plans & BOQ:\n${url}\n\nWhatsApp Direct Chat: ${waUrl}\nCall Studio Lahore: 0341-6887454\n\n${hashtags}`;
  const pageToken = await getFacebookPageToken();

  const res = await fetch(`https://graph.facebook.com/v21.0/${FB_PAGE_ID}/feed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      link: url,
      message,
      access_token: pageToken,
    }),
  });
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(data.error?.message || `Facebook HTTP ${res.status}`);
  }

  let commentId = null;
  let commentWarning = null;
  try {
    commentId = await publishFacebookComment(data.id, post, pageToken);
  } catch (err) {
    commentWarning = err.message;
  }

  return { id: data.id, commentId, commentWarning };
};

const publishPinterest = async (post) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const payload = {
    board_id: PINTEREST_BOARD_ID,
    title: post.title.slice(0, 100),
    description: buildPinterestPinDescription(post),
    link: url,
    alt_text: `${post.title} - H&Q Design Services Lahore`,
    media_source: {
      source_type: 'image_url',
      url: toPinterestVerticalImage(post.image),
    },
  };

  const res = await fetch('https://api.pinterest.com/v5/pins', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${PINTEREST_ACCESS_TOKEN}`,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || JSON.stringify(data));
  }
  return data.id;
};

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (CRON_SECRET) {
    const auth = req.headers.authorization || '';
    if (auth !== `Bearer ${CRON_SECRET}`) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
  }

  const doFacebook = Boolean(FB_PAGE_ACCESS_TOKEN);
  const doPinterest = Boolean(PINTEREST_ACCESS_TOKEN && PINTEREST_BOARD_ID);

  if (!doFacebook && !doPinterest) {
    return res.status(200).json({
      success: false,
      configured: false,
      message: 'Set FB_PAGE_ACCESS_TOKEN and/or PINTEREST_ACCESS_TOKEN + PINTEREST_BOARD_ID in Vercel Environment Variables to enable automatic daily blog posting.',
      facebookPageId: FB_PAGE_ID,
      totalBlogsAvailable: allBlogs.length,
    });
  }

  const batchSize = Math.min(parseInt(req.query?.limit || '10', 10) || 10, 25);
  const results = { facebook: [], pinterest: [], errors: [] };

  try {
    let fbPostedSet = new Set();
    let pinPostedSet = new Set();
    let dbReady = false;

    if (process.env.MONGO_URI) {
      const { default: dbConnect } = await import('./dbConnect.js');
      await dbConnect();
      dbReady = true;
      const existingLogs = await SocialPostLog.find({}, 'slug platform').lean();
      existingLogs.forEach((log) => {
        if (log.platform === 'facebook') fbPostedSet.add(log.slug);
        if (log.platform === 'pinterest') pinPostedSet.add(log.slug);
      });
    } else {
      // Deterministic daily rotation offset fallback when MONGO_URI is not configured
      const dayIndex = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
      const startOffset = (dayIndex * batchSize) % allBlogs.length;
      const slice = allBlogs.slice(startOffset, startOffset + batchSize);
      for (const post of slice) {
        if (doFacebook) {
          try {
            const fbOut = await publishFacebook(post);
            results.facebook.push({ slug: post.slug, ...fbOut });
          } catch (err) {
            results.errors.push({ platform: 'facebook', slug: post.slug, error: err.message });
          }
        }
        if (doPinterest) {
          try {
            const id = await publishPinterest(post);
            results.pinterest.push({ slug: post.slug, id });
          } catch (err) {
            results.errors.push({ platform: 'pinterest', slug: post.slug, error: err.message });
          }
        }
      }
      return res.status(200).json({
        success: true,
        mode: 'deterministic-rotation',
        totalBlogs: allBlogs.length,
        results,
      });
    }

    let count = 0;
    for (const post of allBlogs) {
      if (count >= batchSize) break;
      const needFb = doFacebook && !fbPostedSet.has(post.slug);
      const needPin = doPinterest && !pinPostedSet.has(post.slug);
      if (!needFb && !needPin) continue;

      count++;
      if (needFb) {
        try {
          const fbOut = await publishFacebook(post);
          results.facebook.push({ slug: post.slug, ...fbOut });
          if (dbReady) {
            await SocialPostLog.updateOne(
              { slug: post.slug, platform: 'facebook' },
              { $set: { externalPostId: fbOut.id, publishedAt: new Date() } },
              { upsert: true }
            );
          }
        } catch (err) {
          results.errors.push({ platform: 'facebook', slug: post.slug, error: err.message });
        }
      }

      if (needPin) {
        try {
          const id = await publishPinterest(post);
          results.pinterest.push({ slug: post.slug, id });
          if (dbReady) {
            await SocialPostLog.updateOne(
              { slug: post.slug, platform: 'pinterest' },
              { $set: { externalPostId: id, publishedAt: new Date() } },
              { upsert: true }
            );
          }
        } catch (err) {
          results.errors.push({ platform: 'pinterest', slug: post.slug, error: err.message });
        }
      }
    }

    return res.status(200).json({
      success: true,
      mode: 'mongodb-tracked',
      totalBlogs: allBlogs.length,
      facebookPublishedTotal: fbPostedSet.size + results.facebook.length,
      pinterestPublishedTotal: pinPostedSet.size + results.pinterest.length,
      results,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message, results });
  }
}
