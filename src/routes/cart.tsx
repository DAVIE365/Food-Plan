import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { productImage } from "@/lib/catalog";
import { ksh, whatsappLink } from "@/lib/business";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [
    { title: "Your Cart — FOOD PLAN" }, { name: "description", content: "Review your FOOD PLAN grocery order." },
    { property: "og:title", content: "Cart — FOOD PLAN" }, { property: "og:description", content: "Your grocery cart." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: Cart,
});

function Cart() {
  const { lines, setQty, remove, subtotal, delivery, total } = useCart();
  const orderMsg = `Hello FOOD PLAN, I'd like to order:\n${lines.map((l) => `- ${l.qty} ${l.product.unit} ${l.product.name}`).join("\n")}\nTotal: ${ksh(total)}`;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold text-primary">Your Cart</h1>
      {lines.length === 0 ? (
        <div className="mt-10 text-center"><p className="text-muted-foreground">Your cart is empty.</p><Link to="/shop" className="mt-4 inline-block rounded-full bg-primary px-6 py-2 font-bold text-primary-foreground">Start Shopping</Link></div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_320px]">
          <ul className="space-y-3">
            {lines.map((l) => (
              <li key={l.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-card p-3 shadow-(--shadow-card)">
                <img src={productImage(l.product)} alt="" className="size-16 rounded-xl object-cover" />
                <div className="min-w-0"><p className="truncate font-bold">{l.product.name}</p><p className="text-sm text-muted-foreground">{ksh(l.product.price)} / {l.product.unit}</p></div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="outline" aria-label="Decrease" onClick={() => setQty(l.id, l.qty - 1)}><Minus /></Button>
                  <span className="w-6 text-center font-bold">{l.qty}</span>
                  <Button size="icon" variant="outline" aria-label="Increase" onClick={() => setQty(l.id, l.qty + 1)}><Plus /></Button>
                  <Button size="icon" variant="ghost" aria-label="Remove" onClick={() => remove(l.id)}><Trash2 /></Button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="h-fit space-y-2 rounded-2xl bg-secondary p-5">
            <Row k="Subtotal" v={ksh(subtotal)} /><Row k="Delivery" v={delivery ? ksh(delivery) : "Free"} />
            <div className="border-t pt-2"><Row k="Total" v={ksh(total)} bold /></div>
            <a href={whatsappLink(orderMsg)} target="_blank" rel="noreferrer" className="mt-3 block rounded-full bg-primary py-3 text-center font-bold text-primary-foreground">Order via WhatsApp</a>
            <p className="text-center text-xs text-muted-foreground">M-Pesa checkout coming soon.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
const Row = ({ k, v, bold }: { k: string; v: string; bold?: boolean }) => <div className={`flex justify-between ${bold ? "text-lg font-extrabold text-primary" : ""}`}><span>{k}</span><span>{v}</span></div>;
