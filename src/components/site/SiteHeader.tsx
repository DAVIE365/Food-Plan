import { Link } from "@tanstack/react-router";
import { Heart, Home, Menu, Phone, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png.asset.json";
import { useCart } from "@/lib/cart";
import { business, ksh, whatsappLink } from "@/lib/business";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { to: "/shop", label: "Shop All", search: {} },
  { to: "/shop", label: "Vegetables", search: { category: "vegetables" } },
  { to: "/shop", label: "Fruits", search: { category: "fruits" } },
  { to: "/shop", label: "Potatoes", search: { category: "potatoes" } },
  { to: "/shop", label: "Household Groceries", search: { category: "household" } },
] as const;

export function SiteHeader() {
  const { count, subtotal, wishlist } = useCart();
  const [q, setQ] = useState("");
  return (
    <header className="sticky top-0 z-40 bg-card shadow-sm">
      <div className="hidden bg-secondary text-xs font-semibold text-primary md:block">
        <div className="mx-auto flex max-w-7xl justify-between px-4 py-1.5">
          <a href={`tel:${business.phoneTel}`} className="flex items-center gap-1.5"><Phone className="size-3.5" /> {business.phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp →</a>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2">
        <Link to="/" className="shrink-0"><img src={logo.url} alt="FOOD PLAN — Freshness Delivered" className="h-14 w-auto md:h-16" /></Link>
        <form action="/shop" className="hidden flex-1 md:flex">
          <input name="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search groceries and vegetables..."
            className="h-11 flex-1 rounded-l-full border border-r-0 bg-background px-5 text-sm outline-hidden focus:border-primary" />
          <button aria-label="Search" className="grid w-14 place-items-center rounded-r-full bg-primary text-primary-foreground"><Search className="size-5" /></button>
        </form>
        <div className="ml-auto flex items-center gap-1 md:gap-4">
          <span className="hidden items-center gap-2 text-sm lg:flex"><User className="size-7 text-primary" /><span className="leading-tight"><b>My Account</b><br />Login / Register</span></span>
          <Link to="/shop" search={{ wishlist: true }} aria-label="Wishlist" className="relative p-2 text-primary">
            <Heart className="size-6" />{wishlist.length > 0 && <Badge n={wishlist.length} />}
          </Link>
          <Link to="/cart" aria-label="Cart" className="flex items-center gap-2 p-2 text-sm">
            <span className="relative text-primary"><ShoppingCart className="size-7" /><Badge n={count} /></span>
            <span className="hidden leading-tight sm:block"><b>Cart</b><br />{ksh(subtotal)}</span>
          </Link>
          <Sheet>
            <SheetTrigger aria-label="Open menu" className="p-2 text-primary md:hidden"><Menu className="size-6" /></SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-8 flex flex-col gap-1 px-4">
                <Link to="/" className="rounded-lg px-3 py-2 font-semibold hover:bg-secondary">Home</Link>
                {nav.map((n) => <Link key={n.label} to={n.to} search={n.search} className="rounded-lg px-3 py-2 font-semibold hover:bg-secondary">{n.label}</Link>)}
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-4 rounded-full bg-primary px-4 py-2 text-center font-bold text-primary-foreground">Chat on WhatsApp</a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <nav className="hidden bg-primary md:block">
        <div className="mx-auto flex max-w-7xl gap-1 px-4 py-1.5 text-sm font-bold text-primary-foreground">
          <Link to="/" className="flex items-center gap-2 rounded-full px-4 py-1.5 hover:bg-brand-mid" activeOptions={{ exact: true }} activeProps={{ className: "bg-brand-mid" }}><Home className="size-4" />Home</Link>
          {nav.map((n) => <Link key={n.label} to={n.to} search={n.search} activeOptions={{ includeSearch: true }} activeProps={{ className: "bg-brand-mid" }} className="rounded-full px-4 py-1.5 hover:bg-brand-mid">{n.label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
function Badge({ n }: { n: number }) {
  return <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[11px] font-bold text-primary-foreground">{n}</span>;
}
