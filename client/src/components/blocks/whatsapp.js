export const whatsappLink = (service) => {
  const about = service ? ` for ${service}` : ''
  const text = `Hello SAN Planners, I want a plan check${about}.\nLocation:\nPlot size:`
  return `https://wa.me/917305469679?text=${encodeURIComponent(text)}`
}
