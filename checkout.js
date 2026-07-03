/* ============================================================================
 *
 *   TG!X CHECKOUT — VERSION 1
 *
 *   ┌──────────────────────────────────────────────────────────────────────┐
 *   │  READ ME FIRST  (no coding needed for any of this)                     │
 *   ├──────────────────────────────────────────────────────────────────────┤
 *   │                                                                        │
 *   │  Everything you can safely change lives in ONE place below:            │
 *   │  the block called  "EDIT THIS SECTION ONLY".                           │
 *   │  Never touch anything under "DO NOT EDIT BELOW THIS LINE".             │
 *   │                                                                        │
 *   │  1. HOW TO CHANGE PRICES                                               │
 *   │     Find `tickets:` below. Change the `price:` number for a ticket.    │
 *   │     Prices are plain numbers, no dots or commas. 2,500,000 → 2500000.  │
 *   │                                                                        │
 *   │  2. HOW TO CHANGE TICKET NAMES / DESCRIPTIONS                          │
 *   │     In the same `tickets:` list, edit the text inside the quotes for   │
 *   │     `name:` and `description:`.                                        │
 *   │     (Tip: keep the ticket names the same as on the main page so the    │
 *   │      "Buy Now" buttons pre-select the right ticket.)                   │
 *   │                                                                        │
 *   │  3. HOW TO CHANGE PAYMENT METHODS                                      │
 *   │     Find `paymentMethods:`. Set each one to true (show) or false       │
 *   │     (hide). Edit the explanation text in `bnplText`, `bankTransferText`│
 *   │     and `eWalletText`.                                                 │
 *   │                                                                        │
 *   │  4. HOW TO CHANGE THE SUCCESS MESSAGE                                  │
 *   │     Edit `successTitle` and `successMessage`.                          │
 *   │                                                                        │
 *   │  5. HOW TO SWITCH FROM DEMO MODE TO REAL PAYMENTS (later)              │
 *   │     Find `paymentMode:`. Leave it as "demo" for testing (no real       │
 *   │     money moves). When your developer has connected a provider, they   │
 *   │     change it to "midtrans", "xendit", or "doku". That's the only      │
 *   │     switch you flip — the page keeps working the same way.             │
 *   │                                                                        │
 *   └──────────────────────────────────────────────────────────────────────┘
 * ============================================================================ */


/* ════════════════════════════════════════════════════════════════════════════
   ██  EDIT THIS SECTION ONLY  ██
   Everything a non-developer needs is right here. Change the text between the
   "quotes" and the numbers. Keep the commas at the end of each line.
   ════════════════════════════════════════════════════════════════════════════ */

const CHECKOUT_CONFIG = {

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE EVENT DETAILS HERE
  // ─────────────────────────────────────────────────────────────────────────
  eventName: "LEEHI ONLY",
  eventTagline: "808HI Recordings World Tour 2026",
  eventDate: "9 August 2026",
  eventVenue: "Bengkel Hall @ SCBD, South Jakarta",
  eventCity: "Jakarta, Indonesia",
  eventImage: "https://res.cloudinary.com/dvfacvybm/image/upload/c_fill,w_400,h_400,g_auto/q_auto/f_auto/v1780255345/Leehi_head_1_imxmo6.png",

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE MONEY SETTINGS HERE
  // ─────────────────────────────────────────────────────────────────────────
  currency: "IDR",              // currency code, e.g. "IDR"
  taxPercent: 11,               // tax added at checkout (PPN). Use 0 for none.
  ticketingFeePercent: 6,       // payment platform fee. Use 0 for none.
  maxTicketsPerOrder: 8,        // most tickets one person can buy at once

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE TICKET PRICES / NAMES / DESCRIPTIONS / BENEFITS HERE
  //   • price is a plain number (2500000, not "2,500,000")
  //   • soldOut: true  hides the "buy" option for that ticket
  //   • label is the little badge (leave "" for none)
  //   • benefits: each line in quotes is one item shown in the order summary
  //   • copy a { ... } block to add a new ticket
  // ─────────────────────────────────────────────────────────────────────────
  tickets: [
    {
      name: "EARLY BIRD",
      price: 800000,
      description: "The launch tier — now fully claimed.",
      label: "HIGH DEMAND",
      soldOut: true,
      benefits: [
        "LEEHI x TG!X Exclusive Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "GENERAL ADMISSION",
      price: 1300000,
      description: "Standing floor access to the full show.",
      label: "",
      soldOut: false,
      benefits: [
        "LEEHI x TG!X Exclusive Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "ENHANCED EXPERIENCE",
      price: 2000000,
      description: "Lounge access, group photo & second front-row.",
      label: "ELEVATED",
      soldOut: false,
      benefits: [
        "Exclusive Private Pre-Show Lounge Access",
        "Group Photo Session (10:1) with LEEHI only",
        "Signed Official Laminated Access Pass with Lanyard",
        "First Entry to Merchandise Booth",
        "Second Front Row Access",
        "LEEHI x TG!X Exclusive Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "ULTIMATE FAN EXPERIENCE",
      price: 2500000,
      description: "1:1 photo, meet & greet and front-row viewing.",
      label: "MOST EXCLUSIVE",
      soldOut: false,
      benefits: [
        "Exclusive Private Pre-Show Lounge Access",
        "1:1 Photo Opportunity with LEEHI only",
        "Exclusive Meet & Greet Access",
        "Signed Official Laminated Access Pass with Lanyard",
        "First Entry to Merchandise Booth",
        "Priority Entry (Skip the Queue)",
        "Front Row Viewing Area",
        "LEEHI x TG!X Exclusive Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain",
        "Free Bag Check-In"
      ]
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE ADD-ONS HERE  (optional extras the buyer can add)
  //   • price is a plain number. Add-on cost = price × ticket quantity.
  //   • ADD-ONS ARE NOT TAXED UNLESS taxable IS TRUE
  //   • ADD-ONS ARE NOT INCLUDED IN THE PLATFORM FEE UNLESS platformFeeApplicable IS TRUE
  //   • leave the list empty ( addOns: [] ) to hide the add-on section
  // ─────────────────────────────────────────────────────────────────────────
  addOns: [
    {
      id: "bag-check-in",
      name: "Pre-Book Bag Check-in",
      price: 50000,
      taxable: false,
      platformFeeApplicable: false,
      description: "Reserve your bag check-in in advance for Rp 50,000. Limited pre-event pricing. On-site purchases are Rp 80,000."
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE PAYMENT METHODS HERE
  //   true  = show this method     false = hide it
  //   (Credit/debit cards are intentionally not offered.)
  // ─────────────────────────────────────────────────────────────────────────
  paymentMethods: {
    bnpl: true,           // Buy Now, Pay Later
    bankTransfer: true,   // Bank Transfer / Virtual Account
    eWallet: true         // E-Wallet (GoPay, OVO, DANA, etc.)
  },

  // The short explanation shown under each payment method:
  bnplText: "Split your order into interest-free installments.",
  bankTransferText: "Pay via Virtual Account — confirmed automatically.",
  eWalletText: "Approve the payment in your wallet app.",

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE THE SUCCESS MESSAGE HERE  (shown after a successful payment)
  // ─────────────────────────────────────────────────────────────────────────
  successTitle: "You're in.",
  successMessage: "Your tickets are confirmed. A confirmation e-ticket will be emailed to you shortly.",

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE CONTACT DETAILS HERE
  //   whatsappNumber: international format, digits only (no +, spaces or dashes)
  // ─────────────────────────────────────────────────────────────────────────
  whatsappNumber: "6281337391112",
  supportEmail: "noy@gratindoex.com",
  defaultCallingCode: "+62",    // default country code for the WhatsApp field (Indonesia)

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE TERMS & CONDITIONS TEXT HERE
  // ─────────────────────────────────────────────────────────────────────────
  termsAndConditions: "All ticket prices are exclusive of prevailing taxes and ticketing fees, shown at checkout. All ticket sales are final and non-refundable, except in the event of an official event cancellation. Tickets may be subject to transfer terms, procedures, and administrative fees via the official ticketing platform. By completing this purchase you agree to the event and venue rules.",

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE REDIRECT LINKS HERE  (where buttons send people)
  // ─────────────────────────────────────────────────────────────────────────
  backToEventLink: "index.html",     // "← Back to event" link
  afterPaymentLink: "index.html",    // where the success "Continue" button goes

  // ─────────────────────────────────────────────────────────────────────────
  // CHANGE ANALYTICS EVENT NAMES HERE  (sent to Google Analytics if present)
  // ─────────────────────────────────────────────────────────────────────────
  analytics: {
    startedCheckout: "begin_checkout",       // fires when the page opens
    chosePaymentMethod: "add_payment_info",  // fires when a payment option is picked
    completedPurchase: "purchase"            // fires on a successful payment
  },

  // ─────────────────────────────────────────────────────────────────────────
  // SWITCH DEMO / REAL PAYMENT MODE HERE
  //   "demo"     = safe testing, no real money moves (use this until go-live)
  //   "midtrans" | "xendit" | "doku" = real provider (developer sets these up)
  // ─────────────────────────────────────────────────────────────────────────
  paymentMode: "demo",

  // Google Apps Script Web App URL for saving reservations to Google Sheets.
  reservationEndpoint: "https://script.google.com/macros/s/AKfycbzOLQmk_t1BpmGK02UzcMNpT4ppRohRA3bd-dtWXnwDltKoW-43pSJT4kIA2H2DO5fc/exec"

};

/* ════════════════════════════════════════════════════════════════════════════
   ██  DO NOT EDIT BELOW THIS LINE UNLESS YOU ARE A DEVELOPER  ██
   The engine below reads everything from CHECKOUT_CONFIG above. It renders the
   page, calculates totals, and runs the payment flow. You should not need to
   change any of it to update prices, tickets, text, or contacts.
   ════════════════════════════════════════════════════════════════════════════ */

/* ---- DEVELOPER SETTINGS (rarely changed) ----------------------------------
   Provider option lists shown under each payment method, and the demo delay.
   Add/remove providers here if the business needs different ones. */
const DEV_PROVIDERS = {
  bnpl: [
    { id: "atome", name: "Atome", detail: "3 interest-free payments" },
    { id: "kredivo", name: "Kredivo", detail: "30 days / 3 / 6 / 12 months" },
    { id: "akulaku", name: "Akulaku", detail: "Up to 12 months" },
    { id: "indodana", name: "Indodana", detail: "3 / 6 / 12 months" }
  ],
  bank_transfer: [
    { id: "bca", name: "BCA Virtual Account" }
  ],
  ewallet: [
    { id: "gopay", name: "GoPay" },
    { id: "ovo", name: "OVO" },
    { id: "dana", name: "DANA" },
    { id: "shopeepay", name: "ShopeePay" },
    { id: "linkaja", name: "LinkAja" }
  ]
};
const DEV_DEMO_LATENCY_MS = 650;

/* Country calling codes for the WhatsApp field. The default shown is set by
   CHECKOUT_CONFIG.defaultCallingCode. Add more here if needed. */
const DEV_COUNTRY_CODES = [
  { code: "+62", label: "🇮🇩 +62" },
  { code: "+65", label: "🇸🇬 +65" },
  { code: "+60", label: "🇲🇾 +60" },
  { code: "+63", label: "🇵🇭 +63" },
  { code: "+66", label: "🇹🇭 +66" },
  { code: "+84", label: "🇻🇳 +84" },
  { code: "+82", label: "🇰🇷 +82" },
  { code: "+81", label: "🇯🇵 +81" },
  { code: "+86", label: "🇨🇳 +86" },
  { code: "+852", label: "🇭🇰 +852" },
  { code: "+886", label: "🇹🇼 +886" },
  { code: "+91", label: "🇮🇳 +91" },
  { code: "+61", label: "🇦🇺 +61" },
  { code: "+44", label: "🇬🇧 +44" },
  { code: "+1", label: "🇺🇸 +1" }
];

/* ---- Build the internal model from the plain-English config --------------- */
const _slug = (s) => String(s).toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
const CFG = CHECKOUT_CONFIG;

const EVENT = {
  id: _slug(CFG.eventName + "-" + CFG.eventCity),
  name: CFG.eventName,
  tour: CFG.eventTagline,
  date: CFG.eventDate,
  venue: CFG.eventVenue,
  city: CFG.eventCity,
  heroImage: CFG.eventImage,
  landingUrl: CFG.backToEventLink,
  currency: CFG.currency,
  locale: CFG.currency === "IDR" ? "id-ID" : "en-US",
  taxRate: (CFG.taxPercent || 0) / 100,
  ticketingFeeRate: (CFG.ticketingFeePercent || 0) / 100,
  maxPerOrder: CFG.maxTicketsPerOrder || 1,
  tiers: CFG.tickets.map((t) => ({
    id: _slug(t.name),
    name: t.name,
    price: t.price,
    soldOut: !!t.soldOut,
    tag: t.label || "",
    featured: !!t.featured,
    blurb: t.description || "",
    benefits: Array.isArray(t.benefits) ? t.benefits : []
  })),
  addOns: (Array.isArray(CFG.addOns) ? CFG.addOns : []).map((a) => ({
    id: a.id || _slug(a.name),
    name: a.name,
    price: a.price || 0,
    taxable: !!a.taxable,
    platformFeeApplicable: !!a.platformFeeApplicable,
    description: a.description || ""
  }))
};

/* Payment method families, assembled from the on/off switches + text + providers */
const PAYMENT_METHODS = {
  bnpl: { key: "bnpl", label: "BNPL", note: CFG.bnplText, icon: "bnpl", options: DEV_PROVIDERS.bnpl },
  bank_transfer: { key: "bank_transfer", label: "Bank Transfer", note: CFG.bankTransferText, icon: "bank", options: DEV_PROVIDERS.bank_transfer },
  ewallet: { key: "ewallet", label: "E-Wallet", note: CFG.eWalletText, icon: "wallet", options: DEV_PROVIDERS.ewallet }
};
EVENT.paymentMethods = [
  CFG.paymentMethods.bnpl ? "bnpl" : null,
  CFG.paymentMethods.bankTransfer ? "bank_transfer" : null,
  CFG.paymentMethods.eWallet ? "ewallet" : null
].filter(Boolean);

/* Fire a Google Analytics event if gtag is on the page (safe no-op otherwise) */
function trackEvent(name, payload) {
  if (!name) return;
  try {
    if (typeof gtag === "function") gtag("event", name, payload || {});
  } catch (e) {
    /* analytics is best-effort; never block checkout */
  }
}

/* ============================================================================
   PAYMENT GATEWAY ABSTRACTION
   Provider-agnostic. The UI only calls the four seams (createOrder /
   submitReservation / generatePaymentRequest / handlePaymentStatus), which
   delegate to the adapter named by CHECKOUT_CONFIG.paymentMode ("demo" = mock).
   Adding a real provider = implement an adapter + set paymentMode. No UI change.
   ============================================================================ */
const PaymentGateway = (function () {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const rid = (p) => p + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* DEMO adapter — realistic responses, no backend. */
  const demo = {
    async createOrder(order) {
      await wait(DEV_DEMO_LATENCY_MS);
      return { ok: true, orderId: rid("ord"), status: "created", createdAt: new Date().toISOString(), amount: order.totals.total, currency: order.event.currency };
    },
    async submitReservation(order) {
      await wait(DEV_DEMO_LATENCY_MS);
      const holdMinutes = 15;
      return { ok: true, reservationId: rid("rsv"), status: "reserved", expiresAt: new Date(Date.now() + holdMinutes * 60000).toISOString(), holdMinutes };
    },
    async generatePaymentRequest(order, method, providerId) {
      await wait(DEV_DEMO_LATENCY_MS);
      const paymentId = rid("pay");
      const base = { ok: true, paymentId, method, provider: providerId, amount: order.totals.total, currency: order.event.currency, status: "pending" };
      if (method === "bnpl") return { ...base, instructionType: "redirect", redirectUrl: "#demo-bnpl-approval", plan: "3 interest-free installments (demo)" };
      if (method === "bank_transfer") return { ...base, instructionType: "virtual_account", vaNumber: "8" + Math.random().toString().slice(2, 14), bank: providerId, expiresAt: new Date(Date.now() + 24 * 60 * 60000).toISOString() };
      return { ...base, instructionType: "deeplink", deeplink: "#demo-ewallet-approval", qrString: "DEMOQR-" + paymentId };
    },
    async handlePaymentStatus(paymentId) {
      await wait(DEV_DEMO_LATENCY_MS);
      // Demo optimistically resolves to "paid" so the success screen is testable.
      return { ok: true, paymentId, status: "paid", paidAt: new Date().toISOString() };
    }
  };

  /* REAL adapters — implement at go-live, same four methods as `demo`. */
  const midtrans = null; // TODO: Snap / Core API
  const xendit = null; // TODO: Invoices / VA / eWallet
  const doku = null; // TODO: Jokul

  const adapters = { demo, midtrans, xendit, doku };

  function active() {
    const a = adapters[CFG.paymentMode];
    if (!a) {
      console.warn(`[TG!X Checkout] paymentMode "${CFG.paymentMode}" not implemented — using demo.`);
      return demo;
    }
    return a;
  }
  return { active };
})();

/* Public integration seams — the only payment calls the UI makes. */
function createOrder(order) { return PaymentGateway.active().createOrder(order); }
function reservationPayloadFromOrder(order) {
  const selectedAddOns = Array.isArray(order.addOns) ? order.addOns : [];

  return {
    ticketType: order.item.tierName,
    ticketPrice: order.item.unitPrice,
    quantity: order.item.qty,
    ticketSubtotal: order.totals.subtotal,
    governmentTax: order.totals.tax,
    platformFee: order.totals.fee,
    addOn: selectedAddOns.map((addOn) => addOn.name).join(", "),
    addOnTotal: order.totals.addOnTotal,
    totalAmount: order.totals.total,
    paymentMethod: [order.payment.method, order.payment.provider].filter(Boolean).join(" / "),
    fullName: order.buyer.name,
    email: order.buyer.email,
    whatsapp: order.buyer.whatsapp,
    last6DigitsKtp: order.buyer.ktpLast6,
    countryCode: order.buyer.countryCode || "",
    reservationStatus: "Reserved",
    paymentStatus: "Pending",
    notes: ""
  };
}

async function submitReservation(order) {
  const endpoint = CFG.reservationEndpoint;

  if (!endpoint || endpoint.includes("PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    throw new Error("Missing CHECKOUT_CONFIG.reservationEndpoint.");
  }

  const reservationId = "rsv_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const payload = { reservationId, ...reservationPayloadFromOrder(order) };

  await fetch(endpoint, {
    method: "POST",
    mode: "no-cors",
    // Apps Script accepts this simple request without a CORS preflight.
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  });

  return {
    ok: true,
    reservationId,
    status: "reserved",
    submittedToRowone: "No"
  };
}
function generatePaymentRequest(order, method, providerId) { return PaymentGateway.active().generatePaymentRequest(order, method, providerId); }
function handlePaymentStatus(paymentId) { return PaymentGateway.active().handlePaymentStatus(paymentId); }

/* ============================================================================
   UI LAYER — renders the checkout from EVENT (built from CHECKOUT_CONFIG).
   ============================================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const tgix = (str) => String(str).replace(/TG!X/g, 'TG<span class="tgx-ex">!</span>X');

  const money = (n) =>
    new Intl.NumberFormat(EVENT.locale, { style: "currency", currency: EVENT.currency, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

  const params = new URLSearchParams(location.search);

  /* ---- checkout state ---- */
  const state = { tierId: params.get("tier") || null, qty: 1, method: null, provider: null, addOns: {}, buyer: { name: "", email: "", code: "", whatsapp: "", ktp: "" } };

  // Accept a tier id OR display name arriving from the landing page link.
  (function normaliseTier() {
    if (!state.tierId) return;
    const raw = decodeURIComponent(state.tierId);
    const match = EVENT.tiers.find(
      (t) => t.id === raw || t.name.toLowerCase() === raw.toLowerCase() || t.id === _slug(raw)
    );
    state.tierId = match && !match.soldOut ? match.id : null;
  })();

  const tierById = (id) => EVENT.tiers.find((t) => t.id === id) || null;

  function totals() {
    const tier = tierById(state.tierId);
    // Tax and platform fee are calculated ONLY from the ticket subtotal.
    const subtotal = tier ? tier.price * state.qty : 0;
    let tax = Math.round(subtotal * EVENT.taxRate);
    let fee = Math.round(subtotal * EVENT.ticketingFeeRate);
    // Add-ons are added separately, AFTER tax/fee — and are only taxed / charged
    // the platform fee if their own flags say so.
    let addOnTotal = 0;
    EVENT.addOns.forEach((a) => {
      if (!state.addOns[a.id]) return;
      const line = a.price * state.qty;
      addOnTotal += line;
      if (a.taxable) tax += Math.round(line * EVENT.taxRate);
      if (a.platformFeeApplicable) fee += Math.round(line * EVENT.ticketingFeeRate);
    });
    return { subtotal, tax, fee, addOnTotal, total: subtotal + tax + fee + addOnTotal };
  }

  /* ---- header + event banner ---- */
  $("#ckBrand").innerHTML = tgix("TG!X CHECKOUT");
  $("#ckBackLink").href = EVENT.landingUrl;
  $("#ckEventName").textContent = EVENT.name;
  $("#ckEventTour").textContent = EVENT.tour;
  $("#ckEventMeta").innerHTML = `<span>${EVENT.date}</span><span>${EVENT.venue}</span><span>${EVENT.city}</span>`;
  if (EVENT.heroImage) $("#ckEventImg").style.backgroundImage = `url('${EVENT.heroImage}')`;

  /* ---- STEP 1 · tiers ---- */
  const tierWrap = $("#ckTiers");
  tierWrap.innerHTML = EVENT.tiers
    .map((t) => {
      const dis = t.soldOut ? " ck-tier--disabled" : "";
      const feat = t.featured ? " ck-tier--featured" : "";
      const tag = t.soldOut
        ? '<span class="ck-tier-tag ck-tier-tag--out">SOLD OUT</span>'
        : t.tag
        ? `<span class="ck-tier-tag">${t.tag}</span>`
        : "";
      return `
      <button type="button" class="ck-tier${dis}${feat}" data-tier="${t.id}" ${t.soldOut ? "disabled" : ""}>
        <span class="ck-tier-radio" aria-hidden="true"></span>
        <span class="ck-tier-main">
          <span class="ck-tier-top"><span class="ck-tier-name">${t.name}</span>${tag}</span>
          <span class="ck-tier-blurb">${tgix(t.blurb)}</span>
        </span>
        <span class="ck-tier-price">${money(t.price)}</span>
      </button>`;
    })
    .join("");
  tierWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".ck-tier");
    if (!btn || btn.disabled) return;
    state.tierId = btn.dataset.tier;
    render();
  });

  /* ---- STEP 2 · quantity ---- */
  $("#ckQtyMinus").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); render(); });
  $("#ckQtyPlus").addEventListener("click", () => { state.qty = Math.min(EVENT.maxPerOrder, state.qty + 1); render(); });
  $("#ckQtyHint").textContent = "Max " + EVENT.maxPerOrder + " per order";

  /* ---- STEP 4 · payment methods ---- */
  const payWrap = $("#ckPayMethods");
  payWrap.innerHTML = EVENT.paymentMethods
    .map((key) => {
      const m = PAYMENT_METHODS[key];
      if (!m) return "";
      const opts = m.options
        .map((o) => `<button type="button" class="ck-prov" data-method="${m.key}" data-prov="${o.id}"><span class="ck-prov-name">${o.name}</span>${o.detail ? `<span class="ck-prov-detail">${o.detail}</span>` : ""}</button>`)
        .join("");
      return `
      <div class="ck-method" data-method="${m.key}">
        <button type="button" class="ck-method-head" data-method="${m.key}">
          <span class="ck-method-ic ck-ic-${m.icon}" aria-hidden="true"></span>
          <span class="ck-method-text"><span class="ck-method-label">${m.label}</span><span class="ck-method-note">${m.note || ""}</span></span>
          <span class="ck-method-chev" aria-hidden="true"></span>
        </button>
        <div class="ck-prov-grid">${opts}</div>
      </div>`;
    })
    .join("");
  if (!EVENT.paymentMethods.length) {
    payWrap.innerHTML = '<p class="ck-sum-empty">No payment methods are currently enabled.</p>';
  }

  payWrap.addEventListener("click", (e) => {
    const head = e.target.closest(".ck-method-head");
    if (head) {
      const key = head.dataset.method;
      const already = state.method === key && !state.provider;
      $$(".ck-method", payWrap).forEach((m) => m.classList.toggle("open", m.dataset.method === key && !already));
      state.method = already ? null : key;
      state.provider = null;
      updatePayButton();
      return;
    }
    const prov = e.target.closest(".ck-prov");
    if (prov) {
      state.method = prov.dataset.method;
      state.provider = prov.dataset.prov;
      $$(".ck-prov", payWrap).forEach((p) => p.classList.toggle("selected", p === prov));
      $$(".ck-method", payWrap).forEach((m) => m.classList.toggle("open", m.dataset.method === state.method));
      trackEvent(CFG.analytics && CFG.analytics.chosePaymentMethod, { payment_type: state.method, provider: state.provider });
      updatePayButton();
    }
  });

  /* ---- buyer inputs ---- */
  // WhatsApp country code selector (default from config).
  const codeSel = $("#ckBuyerCode");
  if (codeSel) {
    codeSel.innerHTML = DEV_COUNTRY_CODES.map((c) => `<option value="${c.code}">${c.label}</option>`).join("");
    const wanted = CFG.defaultCallingCode || "+62";
    const def = DEV_COUNTRY_CODES.some((c) => c.code === wanted) ? wanted : DEV_COUNTRY_CODES[0].code;
    codeSel.value = def;
    state.buyer.code = def;
    codeSel.addEventListener("change", (e) => { state.buyer.code = e.target.value; updatePayButton(); });
  }

  const buyerFields = [
    { id: "ckBuyerName", key: "name" },
    { id: "ckBuyerEmail", key: "email" },
    { id: "ckBuyerPhone", key: "whatsapp" },
    { id: "ckBuyerKtp", key: "ktp" }
  ];
  buyerFields.forEach((f) => {
    const inp = $("#" + f.id);
    if (!inp) return;
    inp.addEventListener("input", (e) => {
      let v = e.target.value;
      if (f.key === "ktp") v = v.replace(/[^0-9]/g, "").slice(0, 6);   // KTP: digits only, max 6
      if (f.key === "whatsapp") v = v.replace(/[^0-9]/g, "");           // phone: digits only
      e.target.value = v;
      state.buyer[f.key] = v.trim();
      inp.closest(".ck-field").classList.remove("invalid");
      updatePayButton();
    });
  });

  /* ---- help + terms (from config) ---- */
  (function renderHelpAndTerms() {
    const wa = String(CFG.whatsappNumber || "").replace(/[^0-9]/g, "");
    const bits = [];
    if (wa) bits.push(`<a href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp us</a>`);
    if (CFG.supportEmail) bits.push(`<a href="mailto:${CFG.supportEmail}">${CFG.supportEmail}</a>`);
    const help = $("#ckHelp");
    if (help) help.innerHTML = bits.length ? "Need help? " + bits.join(" · ") : "";
    const terms = $("#ckTerms");
    if (terms) terms.textContent = CFG.termsAndConditions || "";
    const tw = $("#ckTermsWrap");
    if (tw && !CFG.termsAndConditions) tw.style.display = "none";
  })();

  /* ---- optional add-ons (rendered once from config; state kept across renders) ---- */
  (function renderAddonControls() {
    const wrap = $("#ckAddons");
    if (!wrap) return;
    if (!EVENT.addOns.length) { wrap.style.display = "none"; return; }
    wrap.innerHTML =
      `<div class="ck-addons-label">Optional add-ons</div>` +
      EVENT.addOns.map((a) => `
        <label class="ck-addon" data-addon="${a.id}">
          <input type="checkbox" class="ck-addon-cb" data-addon="${a.id}" />
          <span class="ck-addon-box" aria-hidden="true"></span>
          <span class="ck-addon-text">
            <span class="ck-addon-name">Add ${a.name} — ${money(a.price)}</span>
            ${a.description ? `<span class="ck-addon-desc">${a.description}</span>` : ""}
          </span>
          <span class="ck-addon-amt"></span>
        </label>`).join("");
    wrap.addEventListener("change", (e) => {
      const cb = e.target.closest(".ck-addon-cb");
      if (!cb) return;
      state.addOns[cb.dataset.addon] = cb.checked;
      render();
    });
  })();

  function refreshAddons() {
    EVENT.addOns.forEach((a) => {
      const row = document.querySelector(`.ck-addon[data-addon="${a.id}"]`);
      if (!row) return;
      const on = !!state.addOns[a.id];
      row.classList.toggle("selected", on);
      const amt = row.querySelector(".ck-addon-amt");
      if (amt) amt.textContent = on ? `× ${state.qty} · ${money(a.price * state.qty)}` : "";
    });
  }

  /* ---- summary + pay button ---- */
  function renderSummary() {
    const tier = tierById(state.tierId);
    const t = totals();
    const box = $("#ckSummaryLines");
    if (!tier) {
      box.innerHTML = '<div class="ck-sum-empty">Select a ticket tier to see your order.</div>';
    } else {
      const taxRow = EVENT.taxRate > 0 ? `<div class="ck-sum-row"><span>Government tax (${Math.round(EVENT.taxRate * 100)}%)</span><span>${money(t.tax)}</span></div>` : "";
      const feeRow = EVENT.ticketingFeeRate > 0 ? `<div class="ck-sum-row"><span>Payment platform fee (${Math.round(EVENT.ticketingFeeRate * 100)}%)</span><span>${money(t.fee)}</span></div>` : "";
      const benefitsBlock = tier.benefits && tier.benefits.length
        ? `<div class="ck-sum-included">Included with your ticket</div>
           <ul class="ck-sum-benefits">${tier.benefits.map((b) => `<li>${tgix(b)}</li>`).join("")}</ul>`
        : "";
      const addonRows = EVENT.addOns
        .filter((a) => state.addOns[a.id])
        .map((a) => `<div class="ck-sum-row ck-sum-addon"><span>${a.name} <em>× ${state.qty}</em></span><span>${money(a.price * state.qty)}</span></div>`)
        .join("");
      box.innerHTML = `
        <div class="ck-sum-item"><span>${tier.name} <em>× ${state.qty}</em></span><span>${money(tier.price * state.qty)}</span></div>
        ${benefitsBlock}
        <div class="ck-sum-row"><span>Ticket subtotal</span><span>${money(t.subtotal)}</span></div>${taxRow}${feeRow}${addonRows}`;
    }
    $("#ckTotal").textContent = money(t.total);
  }

  const buyerValid = () => {
    const b = state.buyer;
    const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email);
    const phoneOk = b.whatsapp.replace(/[^0-9]/g, "").length >= 6;
    const ktpOk = /^[0-9]{6}$/.test(b.ktp);
    return b.name && emailOk && phoneOk && ktpOk;
  };
  const orderReady = () => !!tierById(state.tierId) && buyerValid() && state.method && state.provider;

  function updatePayButton() {
    const btn = $("#ckPay");
    btn.disabled = !orderReady();
    const t = totals();
    btn.querySelector(".ck-pay-amt").textContent = t.total ? money(t.total) : "";
  }

  function render() {
    $$(".ck-tier", tierWrap).forEach((b) => b.classList.toggle("selected", b.dataset.tier === state.tierId));
    $("#ckQtyVal").textContent = state.qty;
    $("#ckQtyMinus").disabled = state.qty <= 1;
    $("#ckQtyPlus").disabled = state.qty >= EVENT.maxPerOrder;
    refreshAddons();
    renderSummary();
    updatePayButton();
  }

  function buildOrder() {
    const tier = tierById(state.tierId);
    return {
      event: { id: EVENT.id, name: EVENT.name, date: EVENT.date, currency: EVENT.currency },
      item: { tierId: tier.id, tierName: tier.name, unitPrice: tier.price, qty: state.qty },
      buyer: {
        name: state.buyer.name,
        email: state.buyer.email,
        countryCode: state.buyer.code || "",
        whatsapp: (state.buyer.code || "") + state.buyer.whatsapp,
        ktpLast6: state.buyer.ktp
      },
      addOns: EVENT.addOns
        .filter((a) => state.addOns[a.id])
        .map((a) => ({ id: a.id, name: a.name, unitPrice: a.price, qty: state.qty, line: a.price * state.qty })),
      payment: { method: state.method, provider: state.provider },
      totals: totals()
    };
  }

  /* ---- payment flow ---- */
  const dialog = $("#ckDialog");
  const dialogBody = $("#ckDialogBody");
  function openDialog(html) { dialogBody.innerHTML = html; dialog.classList.add("open"); document.body.classList.add("no-scroll"); }
  function closeDialog() { dialog.classList.remove("open"); document.body.classList.remove("no-scroll"); }
  $("#ckDialogClose").addEventListener("click", closeDialog);
  const stepHTML = (label) => `<div class="ck-flow"><div class="ck-flow-spin" aria-hidden="true"></div><p>${label}</p></div>`;

  async function runPayment() {
    if (!orderReady()) return;
    const order = buildOrder();
    const provName = PAYMENT_METHODS[state.method].options.find((o) => o.id === state.provider)?.name || state.provider;
    try {
      openDialog(stepHTML("Creating your order…"));
      const created = await createOrder(order);
      if (!created.ok) throw new Error("createOrder failed");

      dialogBody.innerHTML = stepHTML("Reserving your tickets…");
      const reserved = await submitReservation(order);
      if (!reserved.ok) throw new Error("submitReservation failed");

      dialogBody.innerHTML = stepHTML(`Preparing ${provName} payment…`);
      const pay = await generatePaymentRequest(order, state.method, state.provider);
      if (!pay.ok) throw new Error("generatePaymentRequest failed");

      openDialog(paymentInstructions(order, pay, provName, reserved));
      $("#ckConfirmPay")?.addEventListener("click", async () => {
        dialogBody.innerHTML = stepHTML("Confirming payment…");
        const status = await handlePaymentStatus(pay.paymentId);
        if (status.status === "paid") {
          trackEvent(CFG.analytics && CFG.analytics.completedPurchase, {
            transaction_id: created.orderId,
            value: order.totals.total,
            currency: order.event.currency,
            payment_type: order.payment.method,
            items: [{ item_name: order.item.tierName, quantity: order.item.qty, price: order.item.unitPrice }]
          });
          openDialog(successHTML(order, created, provName));
        } else {
          openDialog(`<div class="ck-flow"><p>Payment ${status.status}. Please try again.</p><button class="btn btn-ghost" id="ckDialogRetry">Back to checkout</button></div>`);
          $("#ckDialogRetry")?.addEventListener("click", closeDialog);
        }
      });
    } catch (err) {
      console.error("[TG!X Checkout]", err);
      openDialog(`<div class="ck-flow"><p>Something went wrong preparing your payment. Please try again.</p><button class="btn btn-ghost" id="ckDialogRetry">Close</button></div>`);
      $("#ckDialogRetry")?.addEventListener("click", closeDialog);
    }
  }

  function paymentInstructions(order, pay, provName, reserved) {
    const hold = reserved.holdMinutes ? `<p class="ck-hold">Tickets held for ${reserved.holdMinutes} minutes.</p>` : "";
    let body = "";
    if (pay.instructionType === "virtual_account") {
      body = `<p class="ck-di-lead">Transfer to your ${provName}:</p><div class="ck-va"><span class="ck-va-num">${pay.vaNumber}</span><span class="ck-va-lab">Virtual Account No.</span></div>`;
    } else if (pay.instructionType === "deeplink") {
      body = `<p class="ck-di-lead">Open ${provName} and approve the payment request.</p><div class="ck-qr" aria-hidden="true"></div>`;
    } else {
      body = `<p class="ck-di-lead">You'll be redirected to ${provName} to approve your installment plan.</p><p class="ck-di-sub">${pay.plan || ""}</p>`;
    }
    const demoNote = CFG.paymentMode === "demo" ? '<p class="ck-di-note">Demo mode · no real payment is processed.</p>' : "";
    return `<div class="ck-di"><div class="ck-di-amt">${money(order.totals.total)}</div>${body}${hold}<button class="btn btn-gold" id="ckConfirmPay">I've completed payment</button>${demoNote}</div>`;
  }

  function successHTML(order, created, provName) {
    return `
      <div class="ck-success">
        <div class="ck-check" aria-hidden="true"></div>
        <h3 class="h-display">${CFG.successTitle || "Thank you!"}</h3>
        <p>${order.item.qty} × ${order.item.tierName} for <strong>${EVENT.name}</strong>.</p>
        <p class="ck-success-msg">${CFG.successMessage || ""}</p>
        <div class="ck-success-meta">
          <div><span>Order</span><b>${created.orderId}</b></div>
          <div><span>Paid via</span><b>${provName}</b></div>
          <div><span>Total</span><b>${money(order.totals.total)}</b></div>
        </div>
        <a class="btn btn-gold" href="${CFG.afterPaymentLink || EVENT.landingUrl}">Continue</a>
      </div>`;
  }

  $("#ckPay").addEventListener("click", () => {
    if (!orderReady()) {
      if (!buyerValid()) {
        if (!state.buyer.name) $("#ckBuyerName").closest(".ck-field").classList.add("invalid");
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(state.buyer.email)) $("#ckBuyerEmail").closest(".ck-field").classList.add("invalid");
        if (state.buyer.whatsapp.replace(/[^0-9]/g, "").length < 6) $("#ckBuyerPhone").closest(".ck-field").classList.add("invalid");
        if (!/^[0-9]{6}$/.test(state.buyer.ktp)) $("#ckBuyerKtp").closest(".ck-field").classList.add("invalid");
      }
      return;
    }
    runPayment();
  });

  /* ---- footer + analytics ---- */
  $("#ckYear").textContent = new Date().getFullYear();
  trackEvent(CFG.analytics && CFG.analytics.startedCheckout, { event_name: EVENT.name });

  /* ---- go ---- */
  render();
})();
