import { CONTACT } from '../../content/site'

export const whatsappText = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export const whatsappLink = (service) => {
  const about = service ? ` for ${service}` : ''
  return whatsappText(`Hello SAN Planners & Building Designs, I want a plan check${about}.\nLocation:\nPlot size:`)
}
