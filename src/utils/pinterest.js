/**
 * Pinterest optimization helpers shared across Vue views and Node publishing/RSS scripts.
 */

export const toPinterestVerticalImage = (url) => {
  if (!url) return 'https://www.hqdesignservices.com/logo.png'
  if (url.startsWith('/')) {
    return `https://www.hqdesignservices.com${url}`
  }
  if (url.includes('images.unsplash.com')) {
    const base = url.split('?')[0]
    return `${base}?auto=format&fit=crop&w=1000&h=1500&q=85`
  }
  return url
}

export const getPinterestBoardForPost = (post, overrideBoard = '') => {
  if (overrideBoard) return overrideBoard
  const text = `${post?.title || ''} ${post?.keyword || ''} ${post?.category || ''}`.toLowerCase()
  if (text.includes('bath') || text.includes('washroom') || text.includes('powder room') || text.includes('vanity') || text.includes('sanitary')) {
    return 'Bath Setup'
  }
  if (text.includes('interior') || text.includes('kitchen') || text.includes('bedroom') || text.includes('living') || text.includes('decor') || text.includes('furniture') || text.includes('ceiling') || text.includes('dining') || text.includes('marble')) {
    return 'Home Decor'
  }
  return 'Modern Elevation'
}

export const buildPinterestHashtags = (post) => {
  const text = `${post?.keyword || ''} ${post?.title || ''}`.toLowerCase()
  const tags = [
    '#HQDesignServices',
    '#ArchitectsInLahore',
    '#HouseDesignPakistan',
    '#3DElevation',
    '#ModernArchitecture',
    '#DHALahore'
  ]
  if (text.includes('5 marla')) tags.push('#5MarlaHouseDesign')
  if (text.includes('10 marla')) tags.push('#10MarlaHouseDesign')
  if (text.includes('1 kanal')) tags.push('#1KanalHousePlan')
  if (text.includes('spanish')) tags.push('#SpanishVilla')
  if (text.includes('interior') || text.includes('decor')) tags.push('#LuxuryInteriorDesign')
  if (text.includes('bath') || text.includes('washroom')) tags.push('#BathroomDesign')
  if (text.includes('commercial')) tags.push('#CommercialArchitecture')
  return tags.join(' ')
}

export const buildPinterestPinDescription = (post) => {
  const hashtags = buildPinterestHashtags(post)
  const raw = `${post?.excerpt || post?.title || ''} | Book 2D Floor Plans, 4K 3D Elevations & Turnkey Estimates: Call/WhatsApp +92 341 688 7454 ${hashtags}`
  return raw.slice(0, 500)
}

export const buildPinterestShareUrl = (post, pageUrl) => {
  const media = toPinterestVerticalImage(post?.image)
  const desc = buildPinterestPinDescription(post)
  return `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(pageUrl)}&media=${encodeURIComponent(media)}&description=${encodeURIComponent(desc)}`
}
