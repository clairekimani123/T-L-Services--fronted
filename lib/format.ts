// "+255 763 384 417" -> "+255763384417" (for tel: links)
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

// "+255 763 384 417" -> "https://wa.me/255763384417"
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, '')}`