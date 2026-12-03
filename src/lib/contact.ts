// Ashglow Properties WhatsApp line — the single place the number lives.
// Swap WHATSAPP_NUMBER for the real one: digits only, country code first,
// no "+", spaces or dashes. The floating button and any future link read it from here.
export const WHATSAPP_NUMBER = "2348131039477";
export const WHATSAPP_NUMBER_DISPLAY = "+234 813 103 9477";

export const WHATSAPP_MESSAGE =
  "Hello Ashglow Properties, I'd like to know more about one of your listings.";

export function whatsappUrl(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
