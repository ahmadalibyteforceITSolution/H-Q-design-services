/**
 * Centralized inquiry formatting & submission utility
 * Sends clean, structured table emails to Gmail via activated FormSubmit token,
 * logs leads to /api/contact, and builds emoji-free WhatsApp inquiry messages.
 */

export const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/abb04be26f505f986d901f9d1ef4008a'
export const STUDIO_WHATSAPP_NUMBER = '923416887454'
export const STUDIO_PHONE_DISPLAY = '+92 341 688 7454'
export const STUDIO_EMAIL = 'hqdesignservice@gmail.com'

/**
 * Normalize and format phone numbers cleanly for Gmail and WhatsApp display.
 * Handles Pakistani mobile formats (03xx, 923xx, 3xx) and international numbers.
 */
export const formatPhoneNumber = (rawPhone) => {
  if (rawPhone === null || rawPhone === undefined) return 'Not provided'
  const trimmed = String(rawPhone).trim()
  if (!trimmed) return 'Not provided'

  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/[^0-9]/g, '')

  if (!digits) return trimmed

  // Pakistani mobile: 03XXXXXXXXX (11 digits) -> +92 3XX XXX XXXX
  if (digits.length === 11 && digits.startsWith('03')) {
    return `+92 ${digits.slice(1, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`
  }

  // Pakistani mobile with country code: 923XXXXXXXXX (12 digits) -> +92 3XX XXX XXXX
  if (digits.length === 12 && digits.startsWith('923')) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`
  }

  // Pakistani mobile without leading 0: 3XXXXXXXXX (10 digits) -> +92 3XX XXX XXXX
  if (digits.length === 10 && digits.startsWith('3')) {
    return `+92 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }

  // International number with leading +
  if (hasPlus) {
    return `+${digits}`
  }

  return trimmed.replace(/\s+/g, ' ')
}

const getPageContext = () => {
  const pageTitle = typeof document !== 'undefined' && document.title
    ? document.title
    : 'H&Q Design Services'
  const currentUrl = typeof window !== 'undefined' && window.location?.href
    ? window.location.href
    : 'https://www.hqdesignservices.com/'
  return { pageTitle, currentUrl }
}

const cleanValue = (val) => {
  if (val === null || val === undefined) return ''
  return String(val).trim()
}

/**
 * Build a clean, plain-text, emoji-free WhatsApp inquiry message.
 */
export const buildWhatsAppQueryMessage = (payload = {}) => {
  const { pageTitle, currentUrl } = getPageContext()
  const source = cleanValue(payload.source) || 'Website Inquiry'
  const name = cleanValue(payload.name)
  const rawPhone = cleanValue(payload.phone)
  const formattedPhone = rawPhone ? formatPhoneNumber(rawPhone) : ''
  const email = cleanValue(payload.email)
  const service = cleanValue(payload.service)
  const plotSize = cleanValue(payload.plotSize)
  const location = cleanValue(payload.location)
  const preferredTime = cleanValue(payload.preferredTime)
  const budget = cleanValue(payload.budget)
  const notes = cleanValue(payload.notes)

  const lines = [
    '*NEW ARCHITECTURAL INQUIRY - H&Q DESIGN SERVICES*',
    '--------------------------------',
    `*Inquiry Source:* ${source}`
  ]

  if (name) lines.push(`*Client Name:* ${name}`)
  if (formattedPhone && formattedPhone !== 'Not provided') {
    lines.push(`*Phone / WhatsApp:* ${formattedPhone}`)
  }
  if (email) lines.push(`*Email Address:* ${email}`)
  if (service) lines.push(`*Service Required:* ${service}`)
  if (plotSize) lines.push(`*Plot Size / Scale:* ${plotSize}`)
  if (location) lines.push(`*Location / Society:* ${location}`)
  if (preferredTime) lines.push(`*Preferred Contact Time:* ${preferredTime}`)
  if (budget) lines.push(`*Estimated Budget:* ${budget}`)
  if (notes) lines.push(`*Project Details / Notes:* ${notes}`)

  lines.push(
    '--------------------------------',
    `*Source Page:* ${pageTitle}`,
    `*Page URL:* ${currentUrl}`
  )

  return lines.join('\n')
}

/**
 * Send structured inquiry to Gmail via FormSubmit (table template)
 * and log to /api/contact for database persistence.
 */
export const sendInquiryToGmail = (payload = {}) => {
  const { pageTitle, currentUrl } = getPageContext()
  const source = cleanValue(payload.source) || 'Website Inquiry'
  const name = cleanValue(payload.name)
  const formattedPhone = formatPhoneNumber(payload.phone)
  const email = cleanValue(payload.email)
  const service = cleanValue(payload.service) || 'Architectural Consultation'
  const plotSize = cleanValue(payload.plotSize) || 'Not specified'
  const location = cleanValue(payload.location) || 'Not specified'
  const preferredTime = cleanValue(payload.preferredTime)
  const budget = cleanValue(payload.budget)
  const notes = cleanValue(payload.notes) || 'No additional notes'

  const submittedAt = new Date().toLocaleString('en-PK', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })

  const subjectPlot = cleanValue(payload.plotSize) || 'General'
  const subjectService = cleanValue(payload.service) || 'Consultation'

  const formSubmitBody = {
    _template: 'table',
    _captcha: 'false',
    _subject: `New Inquiry [${subjectPlot}] - ${subjectService} | ${formattedPhone}`,
    'Inquiry Source': source,
    'Client Name': name || 'Not provided',
    'Phone / WhatsApp Number': formattedPhone,
    'Email Address': email || 'Not provided',
    'Service Required': service,
    'Plot Size / Scale': plotSize,
    'Location / Society': location,
    ...(preferredTime ? { 'Preferred Contact Time': preferredTime } : {}),
    ...(budget ? { 'Estimated Budget': budget } : {}),
    'Project Details / Notes': notes,
    'Page Title': pageTitle,
    'Page URL': currentUrl,
    'Submitted At': submittedAt
  }

  if (email && email.includes('@')) {
    formSubmitBody._replyto = email
  }

  try {
    fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formSubmitBody)
    }).catch((err) => console.warn('Email dispatch warning:', err))
  } catch (err) {
    console.warn('Email dispatch error:', err)
  }

  const digitsOnly = cleanValue(payload.phone).replace(/[^0-9]/g, '')
  const fallbackEmail = digitsOnly
    ? `${digitsOnly}@lead.hqdesignservices.com`
    : 'lead@hqdesignservices.com'

  try {
    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name || (formattedPhone !== 'Not provided' ? `Website Client (${formattedPhone})` : 'Website Client'),
        email: email || fallbackEmail,
        phone: formattedPhone,
        service: `${service} - ${plotSize}`,
        location,
        message: `Source: ${source} | Plot: ${plotSize} | Service: ${service} | Location: ${location}${budget ? ` | Budget: ${budget}` : ''}${preferredTime ? ` | Preferred Time: ${preferredTime}` : ''} | Notes: ${notes}`
      })
    }).catch((err) => console.warn('Database logging warning:', err))
  } catch (err) {
    console.warn('API logging error:', err)
  }
}
