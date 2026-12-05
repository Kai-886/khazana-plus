import { MessageCircle } from 'lucide-react'
import { store } from '../data/catalog.js'
import { variantLabel, whatsappLink } from '../lib/format.js'

export const generalEnquiry = () =>
  `Hello ${store.name}! I would like to know more about the showroom and the phones you have available.`

export const productEnquiry = (product, variant) =>
  `Hello ${store.name}! I am interested in the ${product.name}${
    variant ? ` — ${variantLabel(variant)}` : ''
  }. Please share the current price, availability and any applicable offers.`

export const offerEnquiry = (offer) =>
  `Hello ${store.name}! I would like to know more about the "${offer.title}" offer. Please share the details and eligibility.`

export default function WhatsAppButton({
  message,
  children = 'Enquire on WhatsApp',
  className = 'btn btn-whatsapp',
  iconOnly = false,
  iconClassName = 'h-4 w-4',
  label,
  ...rest
}) {
  const href = whatsappLink(store.whatsappNumber, message)

  if (!href) {
    return (
      <a href={`tel:${store.phone.replace(/\s/g, '')}`} className={className} {...rest}>
        <MessageCircle className={iconClassName} aria-hidden="true" />
        {!iconOnly && (children || 'Call the showroom')}
        <span className="sr-only">{label}</span>
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={iconOnly ? label || 'Enquire on WhatsApp' : undefined}
      {...rest}
    >
      <MessageCircle className={iconClassName} aria-hidden="true" />
      {!iconOnly && children}
    </a>
  )
}
