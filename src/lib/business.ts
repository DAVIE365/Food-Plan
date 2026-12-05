// Business contact settings — replace with the real company details.
export const business = {
  phoneDisplay: "+254 7XX XXX XXX",
  phoneTel: "+254700000000",
  whatsapp: "254700000000",
  email: "hello@foodplan.co.ke",
  hours: "Mon–Sat 7:00am – 8:00pm, Sun 9:00am – 5:00pm",
  deliveryFee: 200,
  freeDeliveryOver: 3000,
};
export const whatsappLink = (msg = "Hello FOOD PLAN, I'd like to place an order.") =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(msg)}`;
export const ksh = (n: number) => `KSh ${n.toLocaleString("en-KE")}`;
