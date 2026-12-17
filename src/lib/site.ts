export const studio = {
  name: "Royal Raje Interior",
  shortName: "RR Interior Hub",
  phone: "+91 74278 58138",
  phoneHref: "tel:+917427858138",
  secondPhone: "+91 86965 34480",
  secondPhoneHref: "tel:+918696534480",
  whatsapp: "917427858138",
  address: "Talekar Nagar, Charholi",
  city: "Pune, Maharashtra 412105",
  instagram: "https://www.instagram.com/rr.interiorior/",
  maps: "https://www.google.com/maps/search/?api=1&query=Talekar+Nagar+Charholi+Pune+412105",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#about" },
  { label: "Our Work", href: "#projects" },
  { label: "Expertise", href: "#services" },
  { label: "Our Process", href: "#process" },
];

export const serviceOptions = [
  "Complete Home Interiors",
  "Modular Kitchen",
  "Wardrobes & Furniture",
  "Living & Bedroom Design",
  "Lighting & False Ceilings",
  "Something Else",
];

export function whatsappUrl(
  message = "Hello Royal Raje Interior! I would like to discuss my space and arrange a design consultation.",
) {
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function indianPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const national = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(national) ? national : null;
}