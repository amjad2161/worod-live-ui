# Worod Live UI

Live order cockpit for a family flower shop, built for **Burn The Chat** with
**OpenUI Lang** (`@openuidev/react-lang`). Customers order on WhatsApp and the
florist's hands are in the flowers — nobody scrolls a chat wall to find out
what to wrap next. The agent streams live UI instead of text.

## How OpenUI is actually used

- `src/library.tsx` defines the component library the model may emit —
  `ShopRoot`, `BouquetCard`, `StockAlert`, `OrderChecklist`, `WhatsAppConfirm`
  — with `defineComponent` + Zod schemas, assembled with `createLibrary`.
- `src/agent.ts` generates the model's system prompt from that library
  (`library.prompt(...)`, with an OpenUI Lang example), so the model writes
  OpenUI Lang statements, never markdown or HTML.
- `src/App.tsx` renders the streamed OpenUI Lang with `<Renderer>` from
  `@openuidev/react-lang`, line by line as it arrives, and shows the raw
  OpenUI Lang under the cockpit. The bundled demo replays a recorded model
  response offline; in production the same lines stream from the model
  endpoint using the generated prompt.

## What streams in

Bouquet cards with live price/stock/freshness, stock and delivery alerts,
a tappable order-preparation checklist, and a one-tap WhatsApp confirmation
card for the customer.

## Run it

```bash
npm install
npm run dev     # live order cockpit
npm run build   # production build
```

Hackathon prototype with simulated shop data.
