export const whatsappText = (text) => `https://wa.me/917305469679?text=${encodeURIComponent(text)}`

export const whatsappLink = (service) => {
  const about = service ? ` for ${service}` : ''
  return whatsappText(`Hello SAN Planners & Building Designs, I want a plan check${about}.\nLocation:\nPlot size:`)
}
