/**
 * Telegram Link Handler Utility
 * Handles Telegram deep links with intelligent platform detection
 * and fallback to web version if app is not installed
 */

export interface TelegramLinkOptions {
  /** Phone number in international format (e.g., +79525780880) */
  phone?: string
  /** Telegram username (e.g., @agrotehservice) */
  username?: string
  /** Pre-filled message text */
  text?: string
  /** Open in new tab (default: true) */
  newTab?: boolean
}

/**
 * Detects if user is on mobile device
 */
const isMobile = (): boolean => {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
}

/**
 * Builds Telegram deep link URL
 */
const buildTelegramUrl = (options: TelegramLinkOptions): string => {
  const { phone, username, text } = options

  if (username) {
    // Username-based link (e.g., t.me/agrotehservice)
    const baseUrl = `https://t.me/${username.replace('@', '')}`
    return text ? `${baseUrl}?text=${encodeURIComponent(text)}` : baseUrl
  }

  if (phone) {
    // Phone-based link (e.g., t.me/+79525780880)
    const cleanPhone = phone.replace(/\D/g, '') // Remove all non-digits
    const baseUrl = `https://t.me/+${cleanPhone}`
    return text ? `${baseUrl}?text=${encodeURIComponent(text)}` : baseUrl
  }

  throw new Error('Either phone or username must be provided')
}

/**
 * Opens Telegram link with intelligent fallback
 * 
 * @param options - Telegram link configuration
 * @returns Promise that resolves when link is opened
 * 
 * @example
 * ```ts
 * openTelegramLink({ phone: '+79525780880', text: 'Здравствуйте!' })
 * ```
 */
export const openTelegramLink = (options: TelegramLinkOptions): Promise<void> => {
  return new Promise((resolve) => {
    const url = buildTelegramUrl(options)
    const { newTab = true } = options

    // On mobile: Try to open app first, fallback to web after timeout
    if (isMobile()) {
      // Try deep link (app)
      const appUrl = url.replace('https://t.me', 'tg://resolve?domain=')
      const iframe = document.createElement('iframe')
      iframe.style.display = 'none'
      iframe.src = appUrl
      document.body.appendChild(iframe)

      // Fallback to web version after 2 seconds if app didn't open
      setTimeout(() => {
        document.body.removeChild(iframe)
        window.open(url, newTab ? '_blank' : '_self')
        resolve()
      }, 2000)
    } else {
      // On desktop: Open web version directly
      window.open(url, newTab ? '_blank' : '_self')
      resolve()
    }
  })
}

/**
 * Creates a safe event handler for Telegram links
 * Prevents default anchor behavior and hash navigation
 * 
 * @param options - Telegram link configuration
 * @returns Event handler function
 * 
 * @example
 * ```tsx
 * <a href="#" onClick={createTelegramClickHandler({ phone: '+79525780880' })}>
 *   Contact us
 * </a>
 * ```
 */
export const createTelegramClickHandler = (
  options: TelegramLinkOptions
) => {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault() // Prevent hash navigation
    e.stopPropagation() // Prevent event bubbling
    openTelegramLink(options)
  }
}

/**
 * Default Telegram contact for АгроТехСервис
 */
export const AGRO_TELEGRAM_PHONE = '+79525780880'

/**
 * Pre-configured click handler for АгроТехСервис Telegram
 */
export const handleAgroTelegramClick = (text?: string) => {
  return createTelegramClickHandler({
    phone: AGRO_TELEGRAM_PHONE,
    text,
  })
}
