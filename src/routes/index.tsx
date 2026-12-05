import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Headset, Leaf, MessageCircle, Phone, ShieldCheck, Smartphone, Truck, Users } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { categories, products } from "@/lib/catalog";
import { business, whatsappLink } from "@/lib/business";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "FOOD PLAN — Fresh Food, Healthy Living" },
    { name: "description", content: "Fresh vegetables, fruits, potatoes and household groceries delivered to your doorstep." },
    { property: "og:title", content: "FOOD PLAN — Fresh Food, Healthy Living" },
    { property: "og:description", content: "Fresh groceries delivered to your doorstep." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const featured = products.filter((p) => p.featured);
  const offers = products.filter((p) => p.oldPrice);
  return (
    <>
      <section className="relative overflow-hidden">
        <img src={hero.url} alt="Basket of fresh vegetables" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent md:via-background/50" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] text-primary md:text-7xl">Fresh Food,<br /><span className="text-brand-mid">Healthy Living.</span></h1>
          <p className="mt-4 max-w-md text-lg font-semibold md:text-xl">Your favourite groceries and fresh vegetables, delivered to your doorstep.</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            {[[Leaf, "Fresh Produce"], [Truck, "Fast Delivery"], [ShieldCheck, "Secure Payments"]].map(([I, t]) => {
              const Icon = I as typeof Leaf;
              return <span key={t as string} className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-full bg-brand-mid text-primary-foreground"><Icon className="size-4" /></span>{t as string}</span>;
            })}
          </div>
          <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-lg font-bold text-primary-foreground shadow-(--shadow-card) hover:bg-brand-mid">Shop Now <ArrowRight /></Link>
        </div>
        <div className="absolute right-6 top-6 hidden -rotate-6 rounded-xl bg-primary px-5 py-2 font-display text-2xl font-bold italic text-highlight shadow-lg lg:block">Quality You Can Trust</div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle>Shop by Category</SectionTitle>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} to="/shop" search={{ category: c.slug }} className="group overflow-hidden rounded-2xl bg-card shadow-(--shadow-card)">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-primary px-5 py-2 font-display text-lg font-bold text-primary-foreground">{c.name}<ArrowRight className="size-5" /></span>
              </div>
              <div className="p-4 text-sm"><p className="text-muted-foreground">{c.desc}</p><p className="mt-1 font-bold text-primary">{products.filter((p) => p.category === c.slug).length} products</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 text-primary-foreground">
          <p className="font-display text-4xl font-extrabold italic">Big Savings!</p>
          <p className="mt-1 font-display text-xl font-bold text-highlight">Shop more, save more. Free delivery over KSh {business.freeDeliveryOver.toLocaleString()}.</p>
          <p className="mt-2 max-w-sm text-sm">Restaurants, hotels and wholesale buyers get bulk prices on bags and crates — chat with us for a quote.</p>
          <Link to="/shop" className="mt-5 inline-flex items-center gap-2 rounded-full bg-highlight px-5 py-2 font-bold text-foreground">Start Shopping <ArrowRight className="size-4" /></Link>
        </div>
        <div className="rounded-2xl bg-secondary p-8">
          <div className="flex items-start gap-4">
            <Headset className="size-14 shrink-0 text-primary" />
            <div>
              <p className="font-display text-3xl font-extrabold text-primary">Have Inquiries?</p>
              <p className="font-semibold">We Are Here to Help!</p>
              <a href={`tel:${business.phoneTel}`} className="mt-2 flex items-center gap-2 text-xl font-bold text-primary"><Phone className="size-5" />{business.phoneDisplay}</a>
              <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground"><Clock className="size-3.5" />{business.hours}</p>
            </div>
          </div>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground hover:bg-brand-mid"><MessageCircle />Chat on WhatsApp <ArrowRight className="size-4" /></a>
        </div>
      </section>

      <section className="mx-auto mt-6 grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-5">
        {[[Truck, "Fast & Reliable Delivery"], [ShieldCheck, "Secure Payments"], [Leaf, "Fresh & Quality Products"], [Users, "Trusted Customer Service"], [Smartphone, "M-Pesa Payments"]].map(([I, t]) => {
          const Icon = I as typeof Leaf;
          return <div key={t as string} className="flex flex-col items-center gap-2 rounded-2xl bg-card p-5 text-center font-bold text-primary shadow-(--shadow-card)"><Icon className="size-9" /><span className="text-sm">{t as string}</span></div>;
        })}
      </section>

      <ProductRow title="Popular Right Now" items={featured} />
      <ProductRow title="Special Offers" items={offers} />
    </>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <div className="flex items-center gap-4"><span className="h-px flex-1 bg-border" /><h2 className="flex items-center gap-2 font-display text-3xl font-extrabold text-primary"><Leaf className="text-brand-mid" />{children}</h2><span className="h-px flex-1 bg-border" /></div>;
}
function ProductRow({ title, items }: { title: string; items: typeof products }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-14">
      <SectionTitle>{title}</SectionTitle>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </section>
  );
}
