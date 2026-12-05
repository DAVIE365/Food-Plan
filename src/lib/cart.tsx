import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./catalog";
import { business } from "./business";

type Line = { id: string; qty: number };
type Ctx = {
  lines: (Line & { product: Product })[]; count: number; subtotal: number; delivery: number; total: number;
  add: (id: string, qty?: number) => void; setQty: (id: string, qty: number) => void; remove: (id: string) => void;
  wishlist: string[]; toggleWish: (id: string) => void;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>([]);
  const [wishlist, setWish] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setRaw(JSON.parse(localStorage.getItem("fp-cart") ?? "[]") as Line[]);
      setWish(JSON.parse(localStorage.getItem("fp-wish") ?? "[]") as string[]);
    } catch { /* ignore corrupt storage */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("fp-cart", JSON.stringify(raw)); }, [raw, ready]);
  useEffect(() => { if (ready) localStorage.setItem("fp-wish", JSON.stringify(wishlist)); }, [wishlist, ready]);

  const lines = raw.flatMap((l) => { const p = products.find((x) => x.id === l.id); return p ? [{ ...l, product: p }] : []; });
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
  const delivery = subtotal === 0 || subtotal >= business.freeDeliveryOver ? 0 : business.deliveryFee;
  const setQty = (id: string, qty: number) =>
    setRaw((r) => (qty <= 0 ? r.filter((l) => l.id !== id) : r.map((l) => (l.id === id ? { ...l, qty } : l))));
  const value: Ctx = {
    lines, subtotal, delivery, total: subtotal + delivery, count: lines.reduce((s, l) => s + l.qty, 0),
    add: (id, qty = 1) => setRaw((r) => (r.some((l) => l.id === id) ? r.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...r, { id, qty }])),
    setQty, remove: (id) => setQty(id, 0),
    wishlist, toggleWish: (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
  };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export function useCart() { const c = useContext(CartCtx); if (!c) throw new Error("useCart outside CartProvider"); return c; }
