import { Heart, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { productImage, type Product } from "@/lib/catalog";
import { ksh } from "@/lib/business";
import { cn } from "@/lib/utils";

export function ProductCard({ p }: { p: Product }) {
  const { add, wishlist, toggleWish } = useCart();
  const inStock = p.stock > 0;
  const wished = wishlist.includes(p.id);
  return (
    <div className="group overflow-hidden rounded-2xl border bg-card shadow-(--shadow-card) transition hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img src={productImage(p)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        {p.oldPrice && <span className="absolute left-3 top-3 rounded-full bg-highlight px-2.5 py-0.5 text-xs font-bold text-foreground">Offer</span>}
        <button aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(p.id)}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-card/90 text-primary">
          <Heart className={cn("size-4", wished && "fill-current")} />
        </button>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="font-display text-lg font-bold leading-tight">{p.name}</h3>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-primary">{ksh(p.price)}</span>
          <span className="text-sm text-muted-foreground">/ {p.unit}</span>
          {p.oldPrice && <span className="text-sm text-muted-foreground line-through">{ksh(p.oldPrice)}</span>}
        </div>
        <p className={cn("text-xs font-semibold", inStock ? "text-brand-mid" : "text-destructive")}>{inStock ? "In stock" : "Out of stock"}</p>
        <Button className="w-full rounded-full" disabled={!inStock} onClick={() => { add(p.id); toast.success(`${p.name} added to cart`); }}>
          <ShoppingCart /> Add to Cart
        </Button>
      </div>
    </div>
  );
}
