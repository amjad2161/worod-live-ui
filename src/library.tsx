import { createLibrary, defineComponent } from "@openuidev/react-lang";
import { z } from "zod/v4";

// Every screen in Worod Live UI is authored as OpenUI Lang by the agent/model
// (see src/agent.ts for the generated system prompt) and rendered live by
// <Renderer> from @openuidev/react-lang. This file is the component library
// the model is allowed to emit — nothing here is a static page. The florist
// never reads a wall of chat text: orders arrive as live, tappable cards.

const BouquetCard = defineComponent({
  name: "BouquetCard",
  description: "One bouquet in the live catalogue with price, stock and freshness.",
  props: z.object({
    name: z.string(),
    price: z.string(),
    stock: z.string(),
    freshness: z.string(),
    status: z.enum(["available", "low", "soldout"]),
  }),
  component: ({ props }) => (
    <div className={`bouquet ${props.status}`}>
      <span>{props.name}</span>
      <strong>{props.price}</strong>
      <em>{props.stock} · {props.freshness}</em>
    </div>
  ),
});

const StockAlert = defineComponent({
  name: "StockAlert",
  description: "High-contrast stock or delivery alert with the immediate action.",
  props: z.object({ title: z.string(), detail: z.string(), action: z.string() }),
  component: ({ props }) => (
    <section className="alert"><h2>⚠ {props.title}</h2><p>{props.detail}</p><button>{props.action}</button></section>
  ),
});

const OrderChecklist = defineComponent({
  name: "OrderChecklist",
  description: "Tappable order-preparation checklist; items are strings, done items end with ✓.",
  props: z.object({ title: z.string(), items: z.array(z.string()) }),
  component: ({ props }) => (
    <section className="card"><h2>{props.title}</h2>
      {props.items.map((i) => <label key={i}><input type="checkbox" defaultChecked={i.endsWith("✓")} /> {i.replace(" ✓", "")}</label>)}
    </section>
  ),
});

const WhatsAppConfirm = defineComponent({
  name: "WhatsAppConfirm",
  description: "One-tap customer confirmation card ready to send on WhatsApp.",
  props: z.object({ customer: z.string(), order: z.string(), delivery: z.string(), total: z.string() }),
  component: ({ props }) => (
    <section className="card confirm"><h2>WhatsApp confirmation</h2>
      <p><b>To</b> {props.customer}</p><p><b>Order</b> {props.order}</p>
      <p><b>Delivery</b> {props.delivery}</p><p><b>Total</b> {props.total}</p>
      <button>Send on WhatsApp</button></section>
  ),
});

const ShopRoot = defineComponent({
  name: "ShopRoot",
  description: "Root live-order surface. Children stream in as orders, stock and deliveries change.",
  props: z.object({
    title: z.string(),
    children: z.array(z.union([BouquetCard.ref, StockAlert.ref, OrderChecklist.ref, WhatsAppConfirm.ref])),
  }),
  component: ({ props, renderNode }) => (
    <main><header><h1>{props.title}</h1><span>OpenUI Lang · streaming</span></header>
      <div className="grid">{renderNode(props.children)}</div></main>
  ),
});

export const library = createLibrary({
  root: "ShopRoot",
  components: [ShopRoot, BouquetCard, StockAlert, OrderChecklist, WhatsAppConfirm],
});
