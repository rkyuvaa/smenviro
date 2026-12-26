export const siteConfig = {
  companyName: "SM Enviro Solution",
  tagline: "Industrial Green Sand Reclamation & Foundry Solutions",
  domain: "https://smenvirosolution.com",
  contact: {
    phone: "[phone number]",
    email: "[email address]",
    address: "[plant address]",
    // Replace with international format without + or spaces, e.g. "919876543210"
    whatsappNumber: "",
    whatsappMessage:
      "Hello SM Enviro Solution, I would like to discuss green sand reclamation / request a sample trial for our foundry.",
  },
};

export function getWhatsAppUrl(customMessage?: string): string | null {
  const num = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!num) return null;
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappMessage);
  return `https://wa.me/${num}?text=${text}`;
}
