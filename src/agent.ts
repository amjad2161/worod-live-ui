import { library } from "./library";

// The system prompt handed to the model. Generated from the component
// library, so the model writes OpenUI Lang — never markdown, never HTML.
export const systemPrompt = library.prompt({
  preamble:
    "You are the Worod agent for a family flower shop. The florist's hands are " +
    "in the flowers and customers order on WhatsApp. Respond only with OpenUI " +
    "Lang that renders the next live surface: bouquet cards with stock, " +
    "stock/delivery alerts, order-preparation checklists and the WhatsApp " +
    "confirmation card, updated as orders and stock change.",
  examples: [
    `root = ShopRoot("Worod Live UI", [roses, alert])
roses = BouquetCard("Red Roses ×24", "₪149", "6 left", "cut this morning", "low")
alert = StockAlert("Roses running low", "6 bouquets left, 3 orders pending", "Order from supplier")`,
  ],
});

// Demo stream: in production these lines arrive token-by-token from the
// model endpoint using systemPrompt above. Here a recorded model response
// is replayed line-by-line so the streaming render is visible offline.
export const demoStream = [
  `root = ShopRoot("Worod Live UI", [roses, lilies, orchid, alert, prep, confirm])`,
  `roses = BouquetCard("Red Roses ×24", "₪149", "6 left", "cut this morning", "low")`,
  `lilies = BouquetCard("White Lilies", "₪119", "14 in stock", "fresh today", "available")`,
  `orchid = BouquetCard("Phalaenopsis Orchid", "₪189", "sold out", "back tomorrow", "soldout")`,
  `alert = StockAlert("Delivery at risk", "Order #1042 due 17:00, courier 25 min away, roses not wrapped", "Call courier · prioritize wrapping")`,
  `prep = OrderChecklist("Order #1042 — prepare", ["Pick 24 red roses ✓", "Trim + condition stems ✓", "Wrap in kraft + ribbon", "Handwritten card", "Photo to customer", "Hand to courier"])`,
  `confirm = WhatsAppConfirm("Layla (WhatsApp)", "Red Roses ×24 + card", "Today 17:00 · Judeida-Makr", "₪149 + ₪25 delivery")`,
];
