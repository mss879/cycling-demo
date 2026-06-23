"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRODUCTS, formatPrice, type Product } from "@/lib/products";

const CATEGORIES = [
  "All",
  "Bikes",
  "Shoes",
  "Helmets",
  "Apparel",
  "Components",
  "Accessories",
] as const;

export function ShopGrid() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      category === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === category),
    [category],
  );

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartItems = Object.entries(cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }))
    .filter((x) => x.product);
  const cartTotal = cartItems.reduce(
    (sum, { product, qty }) => sum + product.price * qty,
    0,
  );

  function showToast(msg: string) {
    setToast(msg);
    window.clearTimeout((showToast as { _t?: number })._t);
    (showToast as { _t?: number })._t = window.setTimeout(
      () => setToast(null),
      1900,
    );
  }

  function add(p: Product) {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] ?? 0) + 1 }));
    showToast(`Added ${p.name} to cart`);
  }
  function setQty(id: string, qty: number) {
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  return (
    <section id="shop" className="mx-auto max-w-6xl px-5 py-16 scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">The shop</span>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            Gear built to be ridden
          </h2>
          <p className="mt-2 max-w-lg text-muted">
            Bikes, kit and tech for every kind of rider. Sizes marked{" "}
            <span className="text-volt">Fit-matched</span> can be sized
            automatically by our Fit Studio.
          </p>
        </div>
      </div>

      {/* category filter */}
      <div className="mt-7 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              category === c
                ? "border-volt bg-volt/15 text-volt"
                : "border-line bg-surface-2 text-muted hover:border-line-2"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* grid */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={() => add(p)} />
        ))}
      </div>

      {/* floating cart button */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-volt px-5 py-3 font-semibold text-ink shadow-[0_10px_40px_-8px_rgba(194,247,63,0.6)] transition active:scale-95"
      >
        🛒 Cart
        {cartCount > 0 && (
          <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-xs font-bold text-volt">
            {cartCount}
          </span>
        )}
      </button>

      {/* toast */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium shadow-lg">
          ✓ {toast}
        </div>
      )}

      {/* cart drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            aria-label="Close cart"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <aside className="relative flex h-full w-full max-w-md flex-col border-l border-line bg-ink-2">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h3 className="text-lg font-bold">Your cart ({cartCount})</h3>
              <button
                onClick={() => setDrawerOpen(false)}
                className="btn-ghost btn-sm"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <div className="grid h-full place-items-center text-center text-sm text-muted">
                  <div>
                    <p className="text-4xl">🛒</p>
                    <p className="mt-3">Your cart is empty.</p>
                  </div>
                </div>
              ) : (
                <ul className="space-y-3">
                  {cartItems.map(({ product, qty }) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-2">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {product.name}
                        </p>
                        <p className="text-xs text-faint">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <QtyBtn onClick={() => setQty(product.id, qty - 1)}>
                          −
                        </QtyBtn>
                        <span className="w-6 text-center text-sm font-semibold">
                          {qty}
                        </span>
                        <QtyBtn onClick={() => setQty(product.id, qty + 1)}>
                          +
                        </QtyBtn>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-line px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">Subtotal</span>
                <span className="font-display text-xl font-bold">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <button
                disabled={cartItems.length === 0}
                onClick={() => showToast("Checkout is a demo — no payment taken")}
                className="btn-primary mt-3 w-full"
              >
                Checkout
              </button>
              <p className="mt-2 text-center text-xs text-faint">
                Not sure on sizing?{" "}
                <Link href="/fit" className="text-volt hover:underline">
                  Get fit-matched first →
                </Link>
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: () => void;
}) {
  return (
    <div className="card group flex flex-col overflow-hidden transition-all duration-350 hover:border-volt/35 hover:shadow-[0_12px_40px_-15px_rgba(0,85,255,0.08)] hover:-translate-y-1">
      <div className="relative h-52 overflow-hidden bg-[#121316]">
        {/* Glow overlay */}
        <div
          className="absolute inset-0 opacity-10 transition-opacity duration-300 group-hover:opacity-25"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${product.accent}, transparent 70%)`,
          }}
        />
        {/* Product image */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Visual overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-fg border border-line backdrop-blur-md">
            {product.tag}
          </span>
        )}
        {product.fitted && (
          <span className="absolute right-3 top-3 rounded-full bg-volt/15 border border-volt/30 px-2.5 py-1 text-[9px] font-bold text-volt backdrop-blur-md">
            ✓ Fit-matched
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-faint">
            {product.category}
          </p>
          <span className="flex items-center gap-1 text-xs text-amber">
            ★ <span className="text-muted">{product.rating}</span>
            <span className="text-faint">({product.reviews})</span>
          </span>
        </div>
        <h3 className="mt-1 font-bold leading-snug">{product.name}</h3>
        <p className="mt-1 text-sm text-muted">{product.blurb}</p>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
          <span className="font-display text-lg font-extrabold">
            {formatPrice(product.price)}
          </span>
          <button onClick={onAdd} className="btn-primary btn-sm">
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

function QtyBtn({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="grid h-7 w-7 place-items-center rounded-lg border border-line bg-ink-2 text-sm font-bold text-fg transition hover:border-line-2"
    >
      {children}
    </button>
  );
}
