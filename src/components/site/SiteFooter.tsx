import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MessageCircle, Phone, Youtube } from "lucide-react";
import logo from "@/assets/logo.png.asset.json";
import { business, whatsappLink } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-card p-3"><img src={logo.url} alt="FOOD PLAN" loading="lazy" className="h-20 w-auto" /></div>
          <p className="mt-3 font-display text-lg italic">Freshness Delivered.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <b className="font-display text-base">Shop</b>
          <Link to="/shop">Shop All</Link>
          <Link to="/shop" search={{ category: "vegetables" }}>Vegetables</Link>
          <Link to="/shop" search={{ category: "fruits" }}>Fruits</Link>
          <Link to="/shop" search={{ category: "potatoes" }}>Potatoes</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <b className="font-display text-base">Company</b>
          <span>About Us</span><span>Delivery Information</span><span>FAQs</span><span>Terms &amp; Conditions</span><span>Privacy Policy</span>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <b className="font-display text-base">Contact Us</b>
          <a href={`tel:${business.phoneTel}`} className="flex items-center gap-2"><Phone className="size-4" />{business.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-highlight"><MessageCircle className="size-4" />Chat on WhatsApp</a>
          <a href={`mailto:${business.email}`} className="flex items-center gap-2"><Mail className="size-4" />{business.email}</a>
          <div className="mt-2 flex gap-3"><Facebook aria-label="Facebook" /><Instagram aria-label="Instagram" /><Youtube aria-label="YouTube" /></div>
        </div>
      </div>
      <p className="border-t border-brand-mid py-4 text-center text-xs">© {new Date().getFullYear()} Food Plan. All rights reserved.</p>
    </footer>
  );
}
