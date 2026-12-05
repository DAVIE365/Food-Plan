import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { categories, categoryName, products } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/site/ProductCard";

const schema = z.object({
  category: fallback(z.string(), "").default(""),
  q: fallback(z.string(), "").default(""),
  sort: fallback(z.string(), "popular").default("popular"),
  inStock: fallback(z.boolean(), false).default(false),
  wishlist: fallback(z.boolean(), false).default(false),
});

export const Route = createFileRoute("/shop")({
  validateSearch: zodValidator(schema),
  head: () => ({ meta: [
    { title: "Shop Fresh Groceries — FOOD PLAN" },
    { name: "description", content: "Browse vegetables, fruits, potatoes and household groceries." },
    { property: "og:title", content: "Shop — FOOD PLAN" }, { property: "og:description", content: "Browse fresh groceries in KSh." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Shop,
});

function Shop() {
  const s = Route.useSearch();
  const nav = Route.useNavigate();
  const { wishlist } = useCart();
  let list = products.filter((p) => (!s["category"] || p.category === s["category"]) && (!s["inStock"] || p.stock > 0)
    && (!s["wishlist"] || wishlist.includes(p.id)) && p.name.toLowerCase().includes(s["q"].toLowerCase()));
  list = [...list].sort((a, b) => s["sort"] === "price-asc" ? a.price - b.price : s["sort"] === "price-desc" ? b.price - a.price : b.popularity - a.popularity);
  const title = s["wishlist"] ? "My Wishlist" : s["category"] ? categoryName(s["category"]) : "Shop All";
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold text-primary">{title}</h1>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/shop" search={(p) => ({ ...p, category: "", wishlist: false })} className={pill(!s["category"] && !s["wishlist"])}>All</Link>
        {categories.map((c) => <Link key={c.slug} to="/shop" search={(p) => ({ ...p, category: c.slug, wishlist: false })} className={pill(s["category"] === c.slug)}>{c.name}</Link>)}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <input defaultValue={s["q"]} placeholder="Search products..." onChange={(e) => void nav({ to: ".", search: (p) => ({ ...p, q: e.target.value }), replace: true })}
          className="h-10 w-full rounded-full border bg-card px-4 sm:w-64" />
        <select value={s["sort"]} onChange={(e) => void nav({ to: ".", search: (p) => ({ ...p, sort: e.target.value }) })} className="h-10 rounded-full border bg-card px-4" aria-label="Sort">
          <option value="popular">Most popular</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
        </select>
        <label className="flex items-center gap-2 font-semibold"><input type="checkbox" checked={s["inStock"]} onChange={(e) => void nav({ to: ".", search: (p) => ({ ...p, inStock: e.target.checked }) })} />In stock only</label>
      </div>
      {list.length === 0 ? <p className="mt-12 text-center text-muted-foreground">No products found.</p> :
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
    </div>
  );
}
const pill = (on: boolean) => `rounded-full px-4 py-1.5 text-sm font-bold ${on ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`;
