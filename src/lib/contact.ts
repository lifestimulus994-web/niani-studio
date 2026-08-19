export const PHONE_DISPLAY = "+995 577 54 58 01";
export const WHATSAPP_NUMBER = "995577545801";
export const WHATSAPP_MESSAGE =
  "გამარჯობა! დავინტერესდი თქვენი ჭადრაკის ნაკრებებით.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const productOrderMessage = (name: string, price: number) =>
  `გამარჯობა! მინდა შევუკვეთო "${name}" ჭადრაკის ნაკრები (${price}₾).`;
