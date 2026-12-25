"use client";

import { ChevronLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { useId, useState } from "react";
import { rupees } from "./kit";

type Kind = "Kurtas" | "Sarees" | "Home";
type Product = { id: number; name: string; kind: Kind; price: number; base: string; accent: string; text: string; sizes: string[] };

const garments = ["S", "M", "L", "XL"];
const products: Product[] = [
  { id: 1, name: "Indigo hand-block kurta", kind: "Kurtas", price: 1290, base: "#26377d", accent: "#dfe6ff", text: "Soft cotton with a small repeat printed by hand, so no two are quite the same.", sizes: garments },
  { id: 2, name: "Marigold handloom saree", kind: "Sarees", price: 3450, base: "#d98a12", accent: "#7c1d3f", text: "Light cotton-silk with a contrast border. Comes with an unstitched blouse piece.", sizes: ["Free size"] },
  { id: 3, name: "White embroidered kurta", kind: "Kurtas", price: 1850, base: "#c9d3d8", accent: "#ffffff", text: "Tone-on-tone floral embroidery on breathable cotton, cut straight and easy.", sizes: garments },
  { id: 4, name: "Block-print cushion pair", kind: "Home", price: 780, base: "#0f6b5c", accent: "#f4d58d", text: "Two covers in heavy cotton with a hidden zip. Inserts not included.", sizes: ["16 inch", "18 inch"] },
  { id: 5, name: "Rose cotton saree", kind: "Sarees", price: 2890, base: "#b8375e", accent: "#ffd7de", text: "A summer-weight weave with a fine woven stripe through the pallu.", sizes: ["Free size"] },
  { id: 6, name: "Striped table runner", kind: "Home", price: 640, base: "#33302e", accent: "#e8c39e", text: "Handwoven stripes that hide a spill or two. Machine washable.", sizes: ["4 seater", "6 seater"] },
];

/** Drawn fabric swatch, so the demo needs no photographs. */
function Swatch({ product, className = "" }: { product: Product; className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label={product.name}>
      <defs>
        <pattern id={id} width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          {product.kind === "Sarees" ? (
            <path d="M0 4h30M0 9h30" stroke={product.accent} strokeWidth="1.500" opacity=".4" />
          ) : product.id === 6 ? (
            <path d="M5 0v30M15 0v30M19 0v30" stroke={product.accent} strokeWidth="3" />
          ) : (
            <g fill={product.accent}><circle cx="15" cy="15" r="2.500" /><path d="M15 4c4 4 4 6 0 8-4-2-4-4 0-8Zm0 22c4-4 4-6 0-8-4 2-4 4 0 8ZM4 15c4-4 6-4 8 0-2 4-4 4-8 0Zm22 0c-4-4-6-4-8 0 2 4 4 4 8 0Z" /></g>
          )}
        </pattern>
      </defs>
      <rect width="240" height="240" fill="#eceef4" />
      {product.kind === "Kurtas" && (
        <g>
          {[product.base, `url(#${id})`].map((fill) => <path key={fill} d="M92 34 48 58 28 138l28 8 12-38v104h104V108l12 38 28-8-20-80-44-24c-8 14-48 14-56 0Z" fill={fill} />)}
          <path d="M92 34c8 14 48 14 56 0M120 46v52" stroke="#fff" strokeWidth="3" fill="none" opacity=".8" />
        </g>
      )}
      {product.kind === "Sarees" && (
        <g>
          <rect x="40" y="46" width="160" height="148" rx="14" fill={product.base} />
          <rect x="40" y="46" width="160" height="148" rx="14" fill={`url(#${id})`} />
          {/* Pallu folded over the front, with its woven border */}
          <path d="M112 46h74a14 14 0 0 1 14 14v96l-88 52Z" fill={product.base} />
          <path d="M112 46h74a14 14 0 0 1 14 14v96l-88 52Z" fill="#fff" opacity=".14" />
          <path d="M112 208v-26l88-52v26Z" fill={product.accent} />
          <path d="M112 172v-7l88-52v7Z" fill={product.accent} />
          <path d="M112 46v162" stroke="#000" strokeWidth="3" opacity=".18" />
          <path d="M40 178h72M40 184h72" stroke={product.accent} strokeWidth="3" />
        </g>
      )}
      {product.kind === "Home" && (product.id === 6 ? (
        <g transform="rotate(-14 120 120)"><rect x="82" y="-10" width="76" height="260" fill={product.base} /><rect x="82" y="-10" width="76" height="260" fill={`url(#${id})`} /></g>
      ) : (
        <g>
          <g transform="translate(18 10) rotate(-6 100 90)">{[product.accent, "rgba(15,107,92,.25)"].map((fill) => <path key={fill} d="M30 32c40 8 78 8 118 0-8 40-8 78 0 118-40-8-78-8-118 0 8-40 8-78 0-118Z" fill={fill} />)}</g>
          <g transform="translate(58 56)">{[product.base, `url(#${id})`].map((fill) => <path key={fill} d="M30 32c40 8 78 8 118 0-8 40-8 78 0 118-40-8-78-8-118 0 8-40 8-78 0-118Z" fill={fill} />)}</g>
        </g>
      ))}
    </svg>
  );
}

type View = "shop" | "product" | "cart" | "checkout" | "done";
type Line = { id: number; size: string; qty: number };

export function StoreDemo() {
  const [view, setView] = useState<View>("shop");
  const [kind, setKind] = useState<"All" | Kind>("All");
  const [openId, setOpenId] = useState(1);
  const [size, setSize] = useState("M");
  const [cart, setCart] = useState<Line[]>([{ id: 4, size: "16 inch", qty: 1 }]);
  const [payment, setPayment] = useState("UPI");

  const get = (id: number) => products.find((product) => product.id === id) ?? products[0];
  const product = get(openId);
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = cart.reduce((sum, line) => sum + get(line.id).price * line.qty, 0);
  const delivery = subtotal >= 2000 || subtotal === 0 ? 0 : 80;

  const change = (line: Line, by: number) =>
    setCart(cart.map((item) => (item === line ? { ...item, qty: item.qty + by } : item)).filter((item) => item.qty > 0));
  const add = () => {
    const match = cart.find((line) => line.id === product.id && line.size === size);
    setCart(match ? cart.map((line) => (line === match ? { ...line, qty: line.qty + 1 } : line)) : [...cart, { id: product.id, size, qty: 1 }]);
    setView("cart");
  };
  const back = (to: View, text: string) => (
    <button type="button" onClick={() => setView(to)} className="-ml-1 inline-flex min-h-10 items-center gap-1 font-semibold text-slate-700 hover:text-slate-950"><ChevronLeft className="size-4" />{text}</button>
  );
  const main = "min-h-11 rounded-full bg-[#7c1d3f] px-6 font-semibold text-white hover:bg-[#651632] disabled:opacity-40";

  const summary = (
    <dl className="space-y-2">
      <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{rupees(subtotal)}</dd></div>
      <div className="flex justify-between"><dt>Delivery</dt><dd className="tabular-nums">{delivery ? rupees(delivery) : "Free"}</dd></div>
      <div className="flex justify-between border-t border-slate-300 pt-3 text-lg font-bold"><dt>Total</dt><dd className="tabular-nums">{rupees(subtotal + delivery)}</dd></div>
    </dl>
  );

  return (
    <div className="demo demo-light h-full">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 @3xl:px-7">
        <button type="button" onClick={() => setView("shop")} className="text-xl font-extrabold tracking-tight text-[#7c1d3f]">Bunkar Lane</button>
        <button type="button" onClick={() => setView("cart")} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-300 px-4 font-semibold hover:border-slate-500"><ShoppingBag className="size-4" />Cart <span className="tabular-nums">{count}</span></button>
      </div>

      <div className="min-h-[34rem] p-4 @3xl:p-7">
        {view === "shop" && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-2xl font-bold">New this season</h3>
              <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
                {(["All", "Kurtas", "Sarees", "Home"] as const).map((item) => <button key={item} type="button" aria-pressed={kind === item} onClick={() => setKind(item)} className="min-h-10 rounded-full px-4 font-semibold text-slate-600 hover:bg-slate-100 aria-pressed:bg-slate-900 aria-pressed:text-white">{item}</button>)}
              </div>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 @3xl:grid-cols-3 @3xl:gap-x-6">
              {products.filter((item) => kind === "All" || item.kind === kind).map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => { setOpenId(item.id); setSize(item.sizes[Math.min(1, item.sizes.length - 1)]); setView("product"); }} className="group block w-full text-left">
                    <span className="block overflow-hidden rounded-lg"><Swatch product={item} className="w-full transition-transform duration-500 ease-glide group-hover:scale-105" /></span>
                    <span className="mt-2.5 block font-semibold leading-tight">{item.name}</span>
                    <span className="mt-0.5 block tabular-nums text-slate-600">{rupees(item.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        {view === "product" && (
          <>
            {back("shop", "All products")}
            <div className="mt-2 grid gap-7 @2xl:grid-cols-2">
              <div className="overflow-hidden rounded-xl"><Swatch product={product} className="w-full" /></div>
              <div className="@2xl:pt-3">
                <h3 className="text-2xl font-bold leading-tight">{product.name}</h3>
                <p className="mt-1.5 text-xl tabular-nums">{rupees(product.price)}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-700">{product.text}</p>
                <fieldset className="mt-5">
                  <legend className="font-semibold">Size</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((item) => <button key={item} type="button" aria-pressed={size === item} onClick={() => setSize(item)} className="min-h-11 min-w-11 rounded-lg border border-slate-300 px-3 font-semibold hover:border-slate-600 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white">{item}</button>)}
                  </div>
                </fieldset>
                <button type="button" onClick={add} className={`${main} mt-7`}>Add to cart</button>
              </div>
            </div>
          </>
        )}

        {view === "cart" && (
          <>
            {back("shop", "Keep shopping")}
            <h3 className="mt-1 text-2xl font-bold">Your cart</h3>
            {cart.length === 0 ? (
              <p className="mt-4 rounded-xl bg-slate-100 p-5 text-slate-700">Your cart is empty. Open a product and add it to see how the checkout works.</p>
            ) : (
              <div className="mt-4 grid gap-7 @3xl:grid-cols-[1.5fr_1fr]">
                <ul className="divide-y divide-slate-200 border-y border-slate-200">
                  {cart.map((line) => {
                    const item = get(line.id);
                    return (
                      <li key={`${line.id}${line.size}`} className="flex items-center gap-4 py-4">
                        <Swatch product={item} className="w-20 shrink-0 rounded-lg" />
                        <div className="flex-1">
                          <p className="font-semibold leading-tight">{item.name}</p>
                          <p className="text-slate-600">{line.size}</p>
                          <div className="mt-2 flex items-center gap-1">
                            <button type="button" aria-label={`One less ${item.name}`} onClick={() => change(line, -1)} className="grid size-9 place-items-center rounded-lg border border-slate-300"><Minus className="size-4" /></button>
                            <span className="w-8 text-center font-semibold tabular-nums">{line.qty}</span>
                            <button type="button" aria-label={`One more ${item.name}`} onClick={() => change(line, 1)} className="grid size-9 place-items-center rounded-lg border border-slate-300"><Plus className="size-4" /></button>
                          </div>
                        </div>
                        <p className="self-start font-semibold tabular-nums">{rupees(item.price * line.qty)}</p>
                      </li>
                    );
                  })}
                </ul>
                <div className="self-start rounded-xl bg-slate-100 p-5">{summary}<button type="button" onClick={() => setView("checkout")} className={`${main} mt-5 w-full`}>Go to checkout</button></div>
              </div>
            )}
          </>
        )}

        {view === "checkout" && (
          <>
            {back("cart", "Back to cart")}
            <h3 className="mt-1 text-2xl font-bold">Checkout</h3>
            <div className="mt-4 grid gap-7 @3xl:grid-cols-[1.5fr_1fr]">
              <div>
                <section className="rounded-xl border border-slate-300 p-5">
                  <h4 className="font-semibold">Deliver to</h4>
                  <p className="mt-1.5 leading-relaxed text-slate-700">Sample Customer, 12 Example Road, Lucknow, Uttar Pradesh</p>
                </section>
                <fieldset className="mt-4">
                  <legend className="font-semibold">Payment method</legend>
                  <div className="mt-2 grid gap-2">
                    {["UPI", "Card", "Cash on delivery"].map((item) => <button key={item} type="button" aria-pressed={payment === item} onClick={() => setPayment(item)} className="flex min-h-12 items-center justify-between rounded-xl border border-slate-300 px-4 font-medium aria-pressed:border-[#7c1d3f] aria-pressed:bg-rose-50">{item}<span aria-hidden="true" className={`size-4 rounded-full border-2 ${payment === item ? "border-[#7c1d3f] bg-[#7c1d3f] ring-2 ring-inset ring-white" : "border-slate-400"}`} /></button>)}
                  </div>
                </fieldset>
              </div>
              <div className="self-start rounded-xl bg-slate-100 p-5">{summary}<button type="button" onClick={() => setView("done")} className={`${main} mt-5 w-full`}>Place demo order</button><p className="mt-3 text-slate-600">No payment is taken.</p></div>
            </div>
          </>
        )}

        {view === "done" && (
          <div role="status" className="mx-auto max-w-md py-16 text-center">
            <h3 className="text-2xl font-bold">Demo order placed</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-700">In a real store, the customer would now get a confirmation and you&apos;d see the order in your dashboard.</p>
            <button type="button" onClick={() => { setCart([]); setView("shop"); }} className={`${main} mt-6`}>Start again</button>
          </div>
        )}
      </div>
    </div>
  );
}
