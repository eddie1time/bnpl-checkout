/* ============================================================================
 *
 *   GLOBAL CONFIGURATION PANEL
 *
 *   THIS IS THE MAIN PLACE TO EDIT CONTENT (text, links, images, tickets).
 *   Change a value below and it updates everywhere on the page automatically.
 *   - Replace text inside the quotes "like this"
 *   - Replace image / link URLs inside the quotes
 *   - Add or remove list items between the [ ] brackets
 *
 *   For colors, fonts, and visual design → edit style.css (:root at the top)
 *   For section headings baked into HTML → edit index.html
 *
 * ============================================================================ */

const CONFIG = {
  /* ---- CORE EVENT ---- */
  EVENT_NAME: "LEEHI ONLY",
  NAV_BRAND: "TG!X LIVE",
  TOUR_NAME: "808HI RECORDINGS WORLD TOUR 2026",
  ARTIST_NAME: "LEEHI",
  SUBHEADLINE: "One Night. One Voice. Infinite Emotion.",
  EVENT_DATE: "9 August 2026",
  DOORS: "Doors 18:00 · Show 20:00",
  VENUE: "Bengkel Hall @ SCBD, South Jakarta",
  CITY: "Jakarta, Indonesia",
  COUNTDOWN_DATE: "2026-08-09T20:00:00+07:00",

  /* ---- TICKET PRICING (Indonesian Rupiah) ---- */
  TICKETS: [
    {
      name: "EARLY BIRD",
      price: "IDR 880,000",
      soldOut: true,
      tag: "HIGH DEMAND",
      featured: false,
      benefits: [
        "LEEHI x TG!X Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "GENERAL ADMISSION",
      price: "IDR 1,300,000",
      soldOut: false,
      tag: "",
      featured: false,
      benefits: [
        "LEEHI x TG!X Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "ENHANCED EXPERIENCE",
      price: "IDR 2,000,000",
      soldOut: false,
      tag: "ELEVATED",
      featured: false,
      benefits: [
        "Exclusive Private Pre-Show Lounge Access",
        "Group Photo Session (10:1) with LEEHI only",
        "Signed Official Laminated Access Pass with Lanyard",
        "First Entry to Merchandise Booth",
        "Second Front Row Access",
        "LEEHI x TG!X Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain"
      ]
    },
    {
      name: "ULTIMATE FAN EXPERIENCE",
      price: "IDR 2,500,000",
      soldOut: false,
      tag: "MOST EXCLUSIVE",
      featured: true,
      benefits: [
        "Exclusive Private Pre-Show Lounge Access",
        "1:1 Photo Opportunity with LEEHI only",
        "Exclusive Meet & Greet Access",
        "Signed Official Laminated Access Pass with Lanyard",
        "First Entry to Merchandise Booth",
        "Priority Entry (Skip the Queue)",
        "Front Row Viewing Area",
        "LEEHI x TG!X Tote Bag",
        "LeeHi Jakarta 2026 Fan",
        "LeeHi Jakarta 2026 Keychain",
        "Free Bag Check-In"
      ]
    }
  ],
  TICKET_FINE_PRINT: "All ticket prices are exclusive of prevailing taxes & ticketing fees.",


  /* ---- LINKS ---- */
  /* Buy Tickets buttons now route to the in-house TG!X Checkout page.
     (Previous external ticketing link: https://www.rowone.asia/26id-leehi) */
  TICKET_LINK: "checkout.html",
  MUSIC_VIDEO_LINK: "https://www.youtube.com/embed/UU0SXJ9hV-Y",
  SPOTIFY_LINK: "https://open.spotify.com/artist/7cVZApDoQZpS447nHTsNqu?si=mPPxbeUnT0uq6COax_01Ng",
  INSTAGRAM_LINK: "https://instagram.com/",
  TIKTOK_LINK: "https://tiktok.com/",
  YOUTUBE_LINK: "https://youtube.com/",
  NEWSLETTER_ACTION: "",
  CONTACT_EMAIL: "",
  CONTACT_ACTION: "",

  /* ---- IMAGES ---- */
  IMG_HERO: "https://res.cloudinary.com/dvfacvybm/image/upload/q_auto/f_auto/v1780255345/Leehi_head_1_imxmo6.png",
  IMG_ABOUT_1: "https://res.cloudinary.com/dvfacvybm/image/upload/q_auto/f_auto/v1780259964/LeeHi_Bonnie_Clyde_yr2lmx.jpg",
  IMG_ABOUT_2: "https://res.cloudinary.com/dvfacvybm/image/upload/e_colorize:100,co_white/q_auto/f_auto/v1780266032/White_Hibiscus_dewaig.png",
  IMG_TGIX_BG: "",
  IMG_VENUE: "",
  IMG_FLOORPLAN: "",
  IMG_FINAL_CTA: "",
  GALLERY: [
    { img: "", caption: "@fan_seoul" },
    { img: "", caption: "@kr_n_b" },
    { img: "", caption: "@jktnights" },
    { img: "", caption: "@leehi.daily" },
    { img: "", caption: "@tgix.live" },
    { img: "", caption: "@808hi" }
  ],

  /* ---- ABOUT LEEHI ---- */
  ABOUT_EYEBROW: "The Artist",
  ABOUT_TITLE: "Where Soul Meets Story",
  ABOUT_BODY: [
    "With a voice defined by honesty, warmth, and emotional depth, LEEHI has become one of Korea's most distinctive artists. From intimate ballads to soulful R&B anthems, her music continues to resonate across generations of listeners.",
    "Since first capturing the public's attention in 2012, LEEHI has built a remarkable career shaped by authenticity, artistry, and an unmistakable vocal presence. Her ability to transform vulnerability into music has earned her a devoted following both in Korea and around the world.",
    "From breakthrough hits to the launch of her own label, 808 HI Recordings, LEEHI's journey has been one of constant evolution. Yet at the heart of every chapter remains the same emotional sincerity that has made her music so deeply personal and universally relatable.",
    "In Jakarta, for one night, experience the voice, the stories, and the emotion that have defined a generation of listeners. Intimate. Soulful. Unforgettable."
  ],
  ABOUT_STATS: [
    { figure: "8.8M", label: "Global Fanbase" },
    { figure: "#1", label: "Indonesia · Top Market" },
    { figure: "2026", label: "World Tour" }
  ],

  /* ---- TG!X PRESENTS ---- */
  TGIX_TAGLINE: "Where Music, People & Culture Collide.",
  TGIX_DESCRIPTION:
    "TG!X curates premium music experiences across Singapore & Jakarta. Fusing live performance, nightlife and culture into nights that feel bigger than the room they happen in.",
  TGIX_TRUST: [
    "Singapore & Jakarta Activations",
    "Premium Music Experiences",
    "Nightlife & Hospitality Expertise",
    "Large-Scale Event Operations"
  ],

  /* ---- MEDIA PARTNERS & SPONSORS ---- */
  MEDIA_PARTNERS: [
    { logo: "EventFest.ID - LOGO.png",       name: "EventFest.ID", handle: "eventfest.id", link: "https://www.instagram.com/eventfest.id?igsh=OTRmaXV1ZWo5Y2Yx" },
    { logo: "KOR.DATE LOGO.png",             name: "KOR.DATE",     handle: "kor.date",     link: "https://www.instagram.com/kor.date?igsh=d3g5dTlyNWs4dWIy" },
    { logo: "LOGO INFO ORDAL POLOS.PNG",     name: "Info Ordal",   handle: "infoordal.id", link: "https://www.instagram.com/infoordal.id?igsh=ZGgzMThkNGI3MWs3" },
    { logo: "Salam Korea Logo - Square.PNG", name: "Salam Korea",  handle: "salamkorea",   link: "https://www.instagram.com/salamkorea?igsh=Z3YxbWR1MzB1d3o0" },
    { logo: "NUSA HITS LOGO.PNG",             name: "NusaHits.com", handle: "nusahitscom",  link: "https://www.instagram.com/nusahitscom" }
  ],
  SPONSORS: [
    "Presenting Partner",
    "Official Hospitality Partner",
    "Innovative Partner",
    "VIP Experience Partner"
  ],

  /* ---- SUPPORTED BY  (credibility band shown above Media Partners) ----
     Each item can be EITHER a plain text role label  "Venue Partner"
     OR a real partner object  { logo:"file.png", name:"Brand", link:"https://..." }.
     Drop in real logos/links as they're confirmed; the rest stay as labels. */
  SUPPORTED_BY: [
    // Single confirmed partner. INTERSECT is a typographic lockup (recreated wordmark);
    // swap `wordmark:"INTERSECT"` for `logo:"intersect-logo.svg"` once official art is supplied.
    // Add more partners by appending objects of the same shape.
    {
      category: "Strategic Collaborator",
      wordmark: "INTERSECT",
      name: "Intersect Live",
      url: "https://www.intersectlive.io/",
      urlLabel: "intersectlive.io"
    }
  ],

  FEATURED_CREATORS: [
    { name: "Creator Name", handle: "@creator_one", img: "", link: "https://instagram.com/" },
    { name: "Creator Name", handle: "@creator_two", img: "", link: "https://instagram.com/" },
    { name: "Creator Name", handle: "@creator_three", img: "", link: "https://instagram.com/" },
    { name: "Creator Name", handle: "@creator_four", img: "", link: "https://instagram.com/" },
    { name: "Creator Name", handle: "@creator_five", img: "", link: "https://instagram.com/" },
    { name: "Creator Name", handle: "@creator_six", img: "", link: "https://instagram.com/" }
  ],

  /* ---- VENUE EXPERIENCE ---- */
  VENUE_MAP_EMBED:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3966.272430301687!2d106.8051536!3d-6.2277682!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f136cc01991f%3A0xcb85301e185f2e82!2sBengkel%20Space!5e0!3m2!1sen!2sid!4v1780267305921!5m2!1sen!2sid",
  VENUE_NOTES: [
    {
      title: "Getting There",
      text: "Central Jakarta, accessible by MRT, TransJakarta and ride-hailing. Full directions released with your e-ticket."
    },
    {
      title: "Parking",
      text: "On-site and partner parking available. Pre-book recommended; arrive early to skip queues."
    },
    {
      title: "Doors & Entry",
      text: "Doors 18:00, show 20:00. Ultimate & Enhanced tiers enjoy priority entry."
    }
  ],

  /* ---- FAQ ---- */
  FAQ: [
    {
      q: "When and where is the concert?",
      a: "LEEHI arrives in Jakarta on 9 August 2026 for the second city stop of her world tour, taking over Bengkel Hall in the heart of SCBD, South Jakarta."
    },
    {
      q: "What's included with each ticket tier?",
      a: "Every tier includes the official LEEHI x TG!X tote, fan and keychain. Enhanced and Ultimate tiers add lounge access, photo sessions, priority entry and more. See the ticket section above."
    },
    {
      q: "Are prices inclusive of tax and fees?",
      a: "No. All ticket prices are exclusive of prevailing taxes and ticketing fees, calculated at checkout."
    },
    {
      q: "Is Early Bird still available?",
      a: "Early Bird is sold out. General Admission, Enhanced Experience and Ultimate Fan Experience remain available while stocks last."
    },
    {
      q: "Are ticket transfers or refunds available?",
      a: "All ticket sales are final and non-refundable, except in the event of an official event cancellation or other circumstances determined by the organizer. Ticket transfers may be available through the official ticketing platform, subject to applicable terms, procedures, and administrative fees."
    },
    {
      q: "What time should I arrive?",
      a: "<strong>Ultimate Fan Experience</strong> and <strong>Enhanced Experience</strong> guests are invited to arrive from 15:00 for exclusive pre-show activities, including early access to merchandise sales, Meet &amp; Greet experiences, and entry to the Private Pre-Show Lounge before general admission opens.<br><br>General Admission doors open at 18:00. We recommend arriving early to allow sufficient time for entry and merchandise purchases before the show begins."
    }
  ],

  /* ---- FOOTER ---- */
  FOOTER_NOTE: "Presented by TG!X — Where Music, People & Culture Collide.",
  COPYRIGHT: "© 2026 TG!X. All rights reserved.",
  LAST_UPDATED: "3 June 2026"
};

/* ============================================================================
   LOGIC LAYER — renders CONFIG into the page (no need to edit below)
   ============================================================================ */

(function () {
  const $ = (s) => document.querySelector(s);
  const el = (t, c, h) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (h != null) e.innerHTML = h;
    return e;
  };

  const tgix = (str) => String(str).replace(/TG!X/g, 'TG<span class="tgx-ex">!</span>X');
  const setHTML = (sel, str) => {
    const e = $(sel);
    if (e) e.innerHTML = tgix(str);
  };
  const setTxt = (sel, str) => {
    const e = $(sel);
    if (e) e.textContent = str;
  };

  $("#loaderMark").innerHTML = tgix(CONFIG.EVENT_NAME);
  setHTML("#navBrand", CONFIG.NAV_BRAND);
  setTxt("#heroKicker", CONFIG.CITY + " · " + CONFIG.EVENT_DATE);
  setHTML("#heroTitle", CONFIG.EVENT_NAME);
  setTxt("#heroTour", CONFIG.TOUR_NAME);
  setTxt("#heroSub", CONFIG.SUBHEADLINE);
  $("#heroMeta").innerHTML = `<span><i></i>${CONFIG.EVENT_DATE}</span><span><i></i>${CONFIG.VENUE}</span><span><i></i>${CONFIG.CITY}</span><span><i></i>${CONFIG.DOORS}</span>`;

  setTxt("#aboutEyebrow", CONFIG.ABOUT_EYEBROW);
  setTxt("#aboutTitle", CONFIG.ABOUT_TITLE);
  $("#aboutBody").innerHTML = CONFIG.ABOUT_BODY.map((p) => `<p>${p}</p>`).join("");
  $("#aboutStats").innerHTML = CONFIG.ABOUT_STATS.map(
    (s) => `<div><div class="figure">${s.figure}</div><div class="label">${s.label}</div></div>`
  ).join("");

  $("#tgixLockup").innerHTML = tgix("TG!X");
  setHTML("#tgixTagline", CONFIG.TGIX_TAGLINE);
  setHTML("#tgixDesc", CONFIG.TGIX_DESCRIPTION);
  $("#tgixTrust").innerHTML = CONFIG.TGIX_TRUST.map((t) => `<span class="pill">${tgix(t)}</span>`).join("");

  setTxt("#venueSub", CONFIG.VENUE + " · " + CONFIG.CITY);
  setTxt("#fpVenue", CONFIG.VENUE + " · " + CONFIG.CITY);
  if (CONFIG.IMG_FLOORPLAN) {
    $("#fpImage").src = CONFIG.IMG_FLOORPLAN;
    $("#fpImage").style.display = "block";
    $("#fpCoded").style.display = "none";
  }
  $("#venueNotes").innerHTML = CONFIG.VENUE_NOTES.map(
    (n) => `<div class="vnote"><h4>${n.title}</h4><p>${tgix(n.text)}</p></div>`
  ).join("");

  setHTML("#finalSub", `${CONFIG.EVENT_DATE} · ${CONFIG.CITY}`);
  setHTML("#footBrand", CONFIG.EVENT_NAME);
  setHTML("#footNote", CONFIG.FOOTER_NOTE);
  setTxt("#copyright", CONFIG.COPYRIGHT);
  setTxt("#lastUpdated", "Last updated: " + CONFIG.LAST_UPDATED);
  setHTML("#stickyName", CONFIG.EVENT_NAME);
  setTxt("#stickyDate", CONFIG.EVENT_DATE + " · " + CONFIG.CITY);

  ["#heroBuy", "#finalBuy", "#stickyBuy"].forEach((s) => {
    const e = $(s);
    if (e) e.href = CONFIG.TICKET_LINK;
  });

  function bgImage(sel, url, fallbackSel) {
    if (url) {
      const e = $(sel);
      if (e) {
        e.style.backgroundImage = `url('${url}')`;
        e.classList.remove("ph");
      }
      if (fallbackSel) {
        const f = $(fallbackSel);
        if (f) f.style.display = "none";
      }
    }
  }
  bgImage("#heroPhoto", CONFIG.IMG_HERO, "#heroFallback");
  if (CONFIG.IMG_HERO) $("#heroFallback").style.display = "none";
  bgImage("#about1", CONFIG.IMG_ABOUT_1);
  bgImage("#about2", CONFIG.IMG_ABOUT_2);
  bgImage("#tgixBg", CONFIG.IMG_TGIX_BG);
  bgImage("#finalBg", CONFIG.IMG_FINAL_CTA);

  // Media partners render as a responsive logo grid.
  // Each item can be EITHER "Text Label"  OR  { logo:"file.png", name:"Brand" }.
  $("#partnerGrid").innerHTML = CONFIG.MEDIA_PARTNERS.map((p) => {
    if (typeof p === "object" && p.logo) {
      const img = `<img class="mp-logo" src="${p.logo}" alt="${p.name || "Media partner"} logo" loading="lazy" />`;
      const logoInner = p.link
        ? `<a class="mp-logo-link" href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="${p.name || "Media partner"} on Instagram">${img}</a>`
        : img;
      const handle = p.handle
        ? `<a class="mp-handle" href="${p.link || "#"}" target="_blank" rel="noopener noreferrer" aria-label="${p.name || "Media partner"} on Instagram">@${p.handle}</a>`
        : "";
      return `<div class="mp-card">${logoInner}${handle}</div>`;
    }
    return `<div class="mp-card"><span class="logo">${tgix(p)}</span></div>`;
  }).join("");

  // Supported By — premium glass cards. Item is a text label OR { logo, name, link }.
  // Each card carries `reveal` so the shared IntersectionObserver staggers them in.
  const supEl = $("#supportedGrid");
  if (supEl) {
    supEl.innerHTML = CONFIG.SUPPORTED_BY.map((p) => {
      const obj = typeof p === "object" && p !== null;
      if (obj && (p.logo || p.wordmark)) {
        // Category label sits ABOVE the card; website link sits BELOW it.
        // The card itself holds only the logo/wordmark + partner name.
        const cat = p.category ? `<span class="support-cat">${p.category}</span>` : "";
        const mark = p.logo
          ? `<img class="support-logo" src="${p.logo}" alt="${p.name || p.wordmark || "Partner logo"}" loading="lazy" />`
          : `<span class="support-wordmark" role="img" aria-label="${p.wordmark}">${p.wordmark}<i class="wm-slash" aria-hidden="true"></i></span>`;
        const name = p.name ? `<span class="support-name">${p.name}</span>` : "";
        const link = p.url
          ? `<a class="support-link" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.urlLabel || p.url}</a>`
          : "";
        return (
          `<div class="support-item reveal">` +
          cat +
          `<div class="support-card"><span class="support-lockup">${mark}${name}</span></div>` +
          link +
          `</div>`
        );
      }
      const label = obj ? (p.name || "") : p;
      return `<div class="support-item reveal"><div class="support-card"><span class="support-label">${tgix(label)}</span></div></div>`;
    }).join("");
  }

  /* Official Partners section removed for now
  $("#sponsorGrid").innerHTML = CONFIG.SPONSORS.map((s) => {
    if (typeof s === "object" && s.logo) {
      return (
        `<div class="sp"><img class="sp-logo" src="${s.logo}" alt="${s.name || ""}" loading="lazy" />` +
        (s.name ? `<span class="sp-name">${tgix(s.name)}</span>` : "") +
        `</div>`
      );
    }
    return `<div class="sp"><span>${tgix(s)}</span></div>`;
  }).join("");
  */

  /* Featured Creators section temporarily hidden — uncomment to restore when creator info is ready
  $("#creatorGrid").innerHTML = CONFIG.FEATURED_CREATORS.map((c) => {
    const avatar = c.img
      ? `<div class="avatar" style="background-image:url('${c.img}')"></div>`
      : `<div class="avatar"><span class="initial">${(c.name || "?").trim().charAt(0)}</span></div>`;
    return `<div class="creator">
      ${avatar}
      <div class="name">${c.name || ""}</div>
      <div class="handle">${c.handle || ""}</div>
      <a class="ig" href="${c.link || "#"}" target="_blank" rel="noopener" aria-label="${c.name || "Creator"} on Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
    </div>`;
  }).join("");
  */

  $("#ticketGrid").innerHTML = CONFIG.TICKETS.map((t) => {
    const cls = "tcard reveal" + (t.featured ? " featured" : "") + (t.soldOut ? " soldout" : "");
    const tag = t.soldOut ? '<div class="tag">SOLD OUT</div>' : t.tag ? `<div class="tag">${t.tag}</div>` : "";
    const benefits = t.benefits.map((b) => `<li>${tgix(b)}</li>`).join("");
    const tierLink = CONFIG.TICKET_LINK + "?tier=" + encodeURIComponent(t.name);
    const action = t.soldOut
      ? '<div class="soldout-badge">Sold Out</div>'
      : `<div class="buy"><a class="btn btn-gold" href="${tierLink}">Buy Now</a></div>`;
    return `<div class="${cls}">${tag}
      <div class="name">${t.name}</div>
      <div class="price">${t.price}</div>
      <ul>${benefits}</ul>${action}</div>`;
  }).join("");
  setTxt("#fineprint", CONFIG.TICKET_FINE_PRINT);

  $("#videoPoster").addEventListener("click", function () {
    const f = el("iframe");
    f.src = CONFIG.MUSIC_VIDEO_LINK + (CONFIG.MUSIC_VIDEO_LINK.includes("?") ? "&" : "?") + "autoplay=1";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.title = "YouTube video player";
    f.allowFullscreen = true;
    $("#videoFrame").innerHTML = "";
    $("#videoFrame").appendChild(f);
  });

  $("#venueMap").src = CONFIG.VENUE_MAP_EMBED;

  $("#gallery").innerHTML = CONFIG.GALLERY.map((g) => {
    const style = g.img ? `style="background-image:url('${g.img}')"` : "";
    return `<div class="gtile" ${style}><span>${g.caption || ""}</span></div>`;
  }).join("");

  $("#faqList").innerHTML = CONFIG.FAQ.map(
    (f) =>
      `<div class="faq-item"><button class="faq-q">${f.q}<span class="ic"></span></button>
     <div class="faq-a"><p>${tgix(f.a)}</p></div></div>`
  ).join("");
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement,
        ans = item.querySelector(".faq-a");
      const open = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!open) {
        item.classList.add("open");
        ans.style.maxHeight = ans.scrollHeight + "px";
      }
    });
  });

  const ic = {
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2 1.6 3.6 3.6 3.9v2.7c-1.4 0-2.7-.4-3.6-1.1v5.9a5.4 5.4 0 11-5.4-5.4c.3 0 .6 0 .9.1v2.8a2.6 2.6 0 102.1 2.5V3H16z"/></svg>',
    yt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 00-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 002 8.2 31 31 0 002 12a31 31 0 00.1 3.8 3 3 0 002.1 2.1c1.9.6 7.8.6 7.8.6s6 0 7.9-.6a3 3 0 002.1-2.1A31 31 0 0022 12a31 31 0 00-.1-3.8zM10 15V9l5.2 3z"/></svg>'
  };
  $("#socials").innerHTML = `<a href="${CONFIG.INSTAGRAM_LINK}" target="_blank" rel="noopener" aria-label="Instagram">${ic.ig}</a>
     <a href="${CONFIG.TIKTOK_LINK}" target="_blank" rel="noopener" aria-label="TikTok">${ic.tt}</a>
     <a href="${CONFIG.YOUTUBE_LINK}" target="_blank" rel="noopener" aria-label="YouTube">${ic.yt}</a>`;

  (function () {
    const form = $("#contactForm");
    if (!form) return;
    const status = $("#cfStatus");
    const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const setInvalid = (id, bad) => {
      const f = $("#" + id).closest(".cf-field");
      if (f) f.classList.toggle("invalid", bad);
    };

    function validate() {
      let ok = true;
      const name = $("#cfName").value.trim(),
        phone = $("#cfPhone").value.trim(),
        email = $("#cfEmail").value.trim();
      setInvalid("cfName", !name);
      if (!name) ok = false;
      setInvalid("cfPhone", !phone);
      if (!phone) ok = false;
      const emailBad = !emailRe.test(email);
      setInvalid("cfEmail", emailBad);
      if (emailBad) ok = false;
      return ok;
    }
    ["cfName", "cfPhone", "cfEmail"].forEach((id) =>
      $("#" + id).addEventListener("input", () => $("#" + id).closest(".cf-field").classList.remove("invalid"))
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "";
      if (!validate()) {
        status.style.color = "var(--crimson-soft)";
        status.textContent = "Please complete the required fields.";
        form.querySelector(".cf-field.invalid input")?.focus();
        return;
      }
      const data = {
        name: $("#cfName").value.trim(),
        phone: $("#cfPhone").value.trim(),
        email: $("#cfEmail").value.trim(),
        type: $("#cfType").value,
        message: $("#cfMessage").value.trim()
      };
      if (CONFIG.CONTACT_ACTION) {
        const fd = new FormData(form);
        fetch(CONFIG.CONTACT_ACTION, { method: "POST", body: fd, headers: { Accept: "application/json" } })
          .then(() => {
            done();
            form.reset();
          })
          .catch(() => {
            status.style.color = "var(--crimson-soft)";
            status.textContent = "Something went wrong — please try again.";
          });
        return;
      }
      if (CONFIG.CONTACT_EMAIL) {
        const subject = encodeURIComponent("[" + data.type + "] Enquiry — " + CONFIG.EVENT_NAME);
        const body = encodeURIComponent(
          `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nEnquiry Type: ${data.type}\n\n${data.message}`
        );
        window.location.href = `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        done();
        return;
      }
      done();
      form.reset();
    });

    function done() {
      status.style.color = "var(--gold-soft)";
      status.textContent = "Thank you — your enquiry has been received. We’ll be in touch shortly.";
    }
  })();

  $("#newsBtn").addEventListener("click", () => {
    const v = $("#newsEmail").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
      $("#newsEmail").style.borderColor = "var(--crimson)";
      return;
    }
    if (CONFIG.NEWSLETTER_ACTION) window.location.href = CONFIG.NEWSLETTER_ACTION + "?email=" + encodeURIComponent(v);
    else {
      $("#newsBtn").textContent = "Thanks ✓";
      $("#newsEmail").value = "";
    }
  });

  const cd = $("#countdown");
  cd.innerHTML = ["Days", "Hours", "Mins", "Secs"]
    .map((l) => `<div class="unit"><div class="num" data-${l}>00</div><div class="lab">${l}</div></div>`)
    .join("");
  const target = new Date(CONFIG.COUNTDOWN_DATE).getTime();
  function tick() {
    let d = target - Date.now();
    if (d < 0) d = 0;
    const D = Math.floor(d / 864e5),
      H = Math.floor((d % 864e5) / 36e5),
      M = Math.floor((d % 36e5) / 6e4),
      S = Math.floor((d % 6e4) / 1e3);
    const set = (k, v) => {
      const e = cd.querySelector(`[data-${k}]`);
      if (e) e.textContent = String(v).padStart(2, "0");
    };
    set("Days", D);
    set("Hours", H);
    set("Mins", M);
    set("Secs", S);
  }
  tick();
  setInterval(tick, 1000);

  const io = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((e) => io.observe(e));

  const nav = $("#nav"),
    sticky = $("#sticky-cta");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 60);
    sticky.classList.toggle("show", y > window.innerHeight * 0.9);
  });

  const drawer = $("#drawer");
  $("#menuBtn").addEventListener("click", () => {
    drawer.classList.add("open");
    document.body.classList.add("no-scroll");
  });
  const closeDrawer = () => {
    drawer.classList.remove("open");
    document.body.classList.remove("no-scroll");
  };
  $("#drawerClose").addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

  const cv = $("#particles"),
    cx = cv.getContext("2d");
  let W, Hh, parts;
  function resize() {
    W = cv.width = cv.offsetWidth;
    Hh = cv.height = cv.offsetHeight;
    parts = Array.from({ length: Math.min(70, Math.floor(W / 22)) }, () => ({
      x: Math.random() * W,
      y: Math.random() * Hh,
      r: Math.random() * 1.6 + 0.3,
      s: Math.random() * 0.35 + 0.05,
      o: Math.random() * 0.5 + 0.1
    }));
  }
  resize();
  window.addEventListener("resize", resize);
  (function draw() {
    cx.clearRect(0, 0, W, Hh);
    parts.forEach((p) => {
      p.y -= p.s;
      if (p.y < -5) {
        p.y = Hh + 5;
        p.x = Math.random() * W;
      }
      cx.beginPath();
      cx.arc(p.x, p.y, p.r, 0, 7);
      cx.fillStyle = `rgba(201,168,106,${p.o})`;
      cx.fill();
    });
    requestAnimationFrame(draw);
  })();

  /* MP3 background-music player removed — replaced by the Spotify embed docked in the footer bar. */

  window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 650));
  setTimeout(() => $("#loader").classList.add("done"), 2600);

  const ld = {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: CONFIG.EVENT_NAME + " — " + CONFIG.TOUR_NAME,
    startDate: CONFIG.COUNTDOWN_DATE,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: CONFIG.VENUE, address: CONFIG.CITY },
    performer: { "@type": "MusicGroup", name: CONFIG.ARTIST_NAME },
    organizer: { "@type": "Organization", name: "TG!X" },
    offers: CONFIG.TICKETS.filter((t) => !t.soldOut).map((t) => ({
      "@type": "Offer",
      name: t.name,
      price: t.price.replace(/[^0-9]/g, ""),
      priceCurrency: "IDR",
      url: CONFIG.TICKET_LINK,
      availability: "https://schema.org/InStock"
    }))
  };
  const s = document.createElement("script");
  s.type = "application/ld+json";
  s.textContent = JSON.stringify(ld);
  document.head.appendChild(s);
})();
