
(function () {
  const KEY = "uniko-cart";
  const root = document.body.getAttribute("data-root") || "";
  const CATALOG = {"aloe-vera-shampoo": "images/catalog/aloe-vera-shampoo.jpg", "xtremely-pretty-spray": "images/catalog/xtremely-pretty-spray.jpg", "hair-milk": "images/catalog/hair-milk.jpg", "mask-pouss-2-in-1": "images/catalog/mask-pouss-2-in-1.jpg", "detangling-cream": "images/catalog/detangling-cream.jpg", "queeny-lotion": "images/catalog/queeny-lotion.jpg", "yiri-soap": "images/catalog/yiri-soap.jpg", "facial-spray": "images/catalog/facial-spray.jpg", "rajel-beard-spray": "images/catalog/rajel-beard-spray.jpg", "moisturizing-balm": "images/catalog/moisturizing-balm.jpg"};
  const uiLang = () => {
    try { return localStorage.getItem("uniko-lang") === "fr" ? "fr" : "en"; } catch (e) { return "en"; }
  };
  const tr = (en, fr) => uiLang() === "fr" ? fr : en;

  const imageSrc = (item) => {
    const path = (CATALOG[item.handle] || item.image || "").replace(/^\.\.\//, "");
    return path ? root + path : "";
  };
  const readCart = () => {
    let items = [];
    try { items = JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { items = []; }
    let changed = false;
    items.forEach((item) => {
      const fresh = CATALOG[item.handle];
      if (fresh && item.image !== fresh) {
        item.image = fresh;
        changed = true;
      }
    });
    if (changed) localStorage.setItem(KEY, JSON.stringify(items));
    return items;
  };
  const writeCart = (items) => {
    localStorage.setItem(KEY, JSON.stringify(items));
    paintCount();
  };
  const paintCount = () => {
    const n = readCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(n);
      el.hidden = n === 0;
      const link = el.closest("a");
      if (link) link.setAttribute("aria-label", "Cart, " + n + " items");
    });
  };

  const siteTop = document.getElementById("site-top");
  const syncTopOffset = () => {
    if (siteTop) document.documentElement.style.setProperty("--site-top", siteTop.offsetHeight + "px");
  };
  syncTopOffset();
  window.addEventListener("resize", syncTopOffset);

  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  const overlay = document.getElementById("mobile-overlay");
  const menuClose = document.getElementById("mobile-menu-close");
  const setMobileMenuOpen = (open) => {
    if (!header || !drawer || !toggle) return;
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle?.addEventListener("click", () => setMobileMenuOpen(!document.body.classList.contains("menu-open")));
  overlay?.addEventListener("click", () => setMobileMenuOpen(false));
  menuClose?.addEventListener("click", () => setMobileMenuOpen(false));
  drawer?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMobileMenuOpen(false)));

  document.querySelectorAll("[data-uniko-open-search]").forEach((btn) => {
    btn.addEventListener("click", () => { window.location.href = root + "search.html"; });
  });

  document.querySelectorAll("[data-category-carousel], [data-review-carousel], [data-pdp-review-carousel], [data-pdp-ing-carousel]").forEach((wrap) => {
    const track = wrap.querySelector(".category-track, .review-cards-track, .uniko-pdp-keys-track");
    const prev = wrap.querySelector("[data-category-prev], [data-carousel-prev], [data-pdp-ing-prev]");
    const next = wrap.querySelector("[data-category-next], [data-carousel-next], [data-pdp-ing-next]");
    const step = () => {
      const card = track?.querySelector(".category-product-item, .review-card, .uniko-pdp-key-card");
      if (!card || !track) return 280;
      const gap = parseFloat(getComputedStyle(track).gap) || 18;
      return card.getBoundingClientRect().width + gap;
    };
    prev?.addEventListener("click", () => track?.scrollBy({ left: -step(), behavior: "smooth" }));
    next?.addEventListener("click", () => track?.scrollBy({ left: step(), behavior: "smooth" }));
  });

  const impactSection = document.getElementById("durabilite");
  const impactZoom = document.querySelector("[data-impact-zoom]");
  const updateImpactZoom = () => {
    if (!impactSection || !impactZoom) return;
    const rect = impactSection.getBoundingClientRect();
    const view = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (view - rect.top) / (view + rect.height)));
    impactZoom.style.setProperty("--impact-scale", (1.06 + progress * 0.16).toFixed(3));
  };
  window.addEventListener("scroll", updateImpactZoom, { passive: true });
  updateImpactZoom();

  document.querySelectorAll("[data-qty-minus], [data-qty-plus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const next = Math.max(1, Number(input.value || 1) + (btn.hasAttribute("data-qty-plus") ? 1 : -1));
      input.value = String(next);
    });
  });

  const CURRENCY_KEY = "uniko_payment_currency";
  const ALLOWED = ["USD", "XOF", "EUR", "MAD"];
  const getCurrency = () => {
    const saved = localStorage.getItem(CURRENCY_KEY);
    return ALLOWED.indexOf(saved) >= 0 ? saved : "USD";
  };
  const formatMoney = (amount, currency) => {
    const n = Number(amount);
    if (currency === "XOF") return Math.round(n).toLocaleString("fr-FR") + " Fcfa";
    if (currency === "EUR") return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "€";
    if (currency === "MAD") return Math.round(n) + " Dh";
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  const unitOf = (item, currency) => {
    const map = { USD: item.usd, XOF: item.xof, EUR: item.eur, MAD: item.mad };
    return Number(map[currency] || 0);
  };
  const priceGuide = (() => {
    const el = document.getElementById("uniko-price-guide");
    if (!el) return {};
    try { return JSON.parse(el.textContent); } catch (e) { return {}; }
  })();
  const updatePriceNodes = () => {
    const currency = getCurrency();
    document.querySelectorAll("[data-uniko-price-handle]").forEach((node) => {
      const row = priceGuide[node.getAttribute("data-uniko-price-handle")];
      const qty = parseInt(node.getAttribute("data-qty") || "1", 10) || 1;
      if (row && typeof row[currency] === "number") node.textContent = formatMoney(row[currency] * qty, currency);
    });
    document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
      if (select.value !== currency) select.value = currency;
    });
  };
  const subtotalOf = (items) => items.reduce((sum, item) => sum + unitOf(item, getCurrency()) * item.qty, 0);
  const GIFT_EVERY = 2;
  const giftItem = { handle: "yiri-soap" };
  const giftQty = (items) => Math.floor(items.reduce((sum, item) => sum + item.qty, 0) / GIFT_EVERY);
  const giftTitle = () => tr("YIRI Soap", "Savon YIRI");
  const giftTag = () => tr("Free gift", "Cadeau offert");
  const freeText = () => tr("Free", "Offert");
  const drawerGift = (items) => giftQty(items) ? `
      <article class="uniko-cart-line is-gift">
        <span class="uniko-cart-thumb"><img src="${imageSrc(giftItem)}" alt="${giftTitle()}"></span>
        <div>
          <span class="gift-tag">${giftTag()}</span><br>
          <span class="uniko-cart-line-title">${giftTitle()} \u00d7 ${giftQty(items)}</span>
          <p class="uniko-cart-line-price">${freeText()}</p>
        </div>
      </article>` : "";
  const cartGift = (items) => giftQty(items) ? `
      <article class="cart-line is-gift">
        <img src="${imageSrc(giftItem)}" alt="${giftTitle()}">
        <div>
          <span class="gift-tag">${giftTag()}</span>
          <h2>${giftTitle()} \u00d7 ${giftQty(items)}</h2>
        </div>
        <strong>${freeText()}</strong>
      </article>` : "";
  const SHIP_USD = {
    "Mali": 8,
    "Burkina Faso": 12, "Senegal": 12, "Côte d'Ivoire": 12, "Guinea": 12, "Niger": 12, "Benin": 12, "Togo": 12, "Mauritania": 12,
    "Morocco": 14,
    "France": 16, "Belgium": 16, "Spain": 16, "Germany": 16, "Italy": 16, "Netherlands": 16, "United Kingdom": 16,
    "United States": 20, "Canada": 20, "United Arab Emirates": 20, "Saudi Arabia": 20, "Other": 20
  };
  const PAY_TO = {
    "Orange Money": "+223 90 35 85 45",
    "Bank account": "4862 0800 2504 6856",
    "PayPal": "amirtech754@gmail.com"
  };
  const shipMoney = (usd, currency) => {
    if (currency === "XOF") return Math.round(usd * 5000 / 10.85);
    if (currency === "EUR") return Math.round(usd * 8.9 / 10.85 * 100) / 100;
    if (currency === "MAD") return Math.round(usd * 75 / 10.85);
    return usd;
  };
  const deliveryCountry = () => {
    const el = document.getElementById("delivery-country");
    return el && SHIP_USD[el.value] != null ? el.value : "";
  };

  const lineId = (item) => item.variant ? item.handle + "::" + item.variant : item.handle;
  const lineTitle = (item) => {
    if (item.variant === "lock") return item.title + " — " + tr("Shampo For Lock", "Shampoing pour locks");
    if (item.variant === "natural") return item.title + " — " + tr("Shampo For Natural", "Shampoing pour cheveux naturels");
    return item.title;
  };
  const syncVariantLabel = () => {
    document.querySelectorAll("[data-pdp-variant-option][aria-pressed='true']").forEach((btn) => {
      const label = btn.closest(".uniko-pdp-variant-picker")?.querySelector("[data-pdp-selected-variant]");
      const name = btn.querySelector("span")?.textContent || "";
      if (label && name) label.textContent = name;
    });
  };
  document.querySelectorAll("[data-pdp-variant-option]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".uniko-pdp-variant-options");
      group?.querySelectorAll("[data-pdp-variant-option]").forEach((other) => {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
      syncVariantLabel();
    });
  });

  const changeQty = (id, delta) => {
    const next = readCart().flatMap((item) => {
      if (lineId(item) !== id) return [item];
      if (delta === null) return [];
      item.qty += delta;
      return item.qty > 0 ? [item] : [];
    });
    writeCart(next);
    renderDrawer();
    renderCart();
    renderCheckout();
  };

  const renderDrawer = () => {
    const wrap = document.querySelector("[data-cart-items]");
    const foot = document.querySelector("[data-cart-foot]");
    const subtotal = document.querySelector("[data-cart-subtotal]");
    if (!wrap) return;
    const items = readCart();
    const currency = getCurrency();
    if (!items.length) {
      wrap.innerHTML = '<p class="uniko-cart-empty">' + tr("Your cart is empty.", "Votre panier est vide.") + '</p>';
      if (foot) foot.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;
    if (subtotal) subtotal.textContent = formatMoney(subtotalOf(items), currency);
    wrap.innerHTML = items.map((item) => `
      <article class="uniko-cart-line">
        <a class="uniko-cart-thumb" href="${root}products/${item.handle}.html"><img src="${imageSrc(item)}" alt="${item.title}"></a>
        <div>
          <a class="uniko-cart-line-title" href="${root}products/${item.handle}.html">${lineTitle(item)}</a>
          <p class="uniko-cart-line-price">${formatMoney(unitOf(item, currency) * item.qty, currency)}</p>
          <div class="uniko-cart-line-qty">
            <button type="button" data-drawer-dec="${lineId(item)}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-drawer-inc="${lineId(item)}" aria-label="Increase quantity">+</button>
            <button type="button" class="uniko-cart-remove" data-drawer-remove="${lineId(item)}">${tr("Remove", "Retirer")}</button>
          </div>
        </div>
      </article>`).join("") + drawerGift(items);
    wrap.querySelectorAll("[data-drawer-inc], [data-drawer-dec], [data-drawer-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-drawer-inc") || btn.getAttribute("data-drawer-dec") || btn.getAttribute("data-drawer-remove");
        changeQty(handle, btn.hasAttribute("data-drawer-remove") ? null : (btn.hasAttribute("data-drawer-inc") ? 1 : -1));
      });
    });
  };

  const cartDrawer = document.getElementById("uniko-cart-drawer");
  const openCart = () => {
    renderDrawer();
    if (!cartDrawer) return;
    cartDrawer.hidden = false;
    document.body.classList.add("uniko-cart-open");
  };
  const closeCart = () => {
    if (!cartDrawer) return;
    cartDrawer.hidden = true;
    document.body.classList.remove("uniko-cart-open");
  };
  document.querySelectorAll("[data-uniko-close-cart]").forEach((btn) => btn.addEventListener("click", closeCart));
  document.querySelectorAll("[data-uniko-open-cart]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeCart();
  });

  document.querySelectorAll("[data-add-to-cart]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const qty = Math.max(1, Number(form.querySelector(".uniko-pdp-qty-input")?.value || 1));
      const items = readCart();
      const handle = form.getAttribute("data-handle");
      const picked = form.querySelector("[data-pdp-variant-option][aria-pressed='true']");
      const variant = picked ? picked.getAttribute("data-variant-id") : "";
      const found = items.find((item) => item.handle === handle && (item.variant || "") === variant);
      if (found) found.qty += qty;
      else items.push({
        handle,
        variant,
        title: form.getAttribute("data-title"),
        usd: Number(form.getAttribute("data-usd")),
        xof: Number(form.getAttribute("data-xof")),
        eur: Number(form.getAttribute("data-eur")),
        mad: Number(form.getAttribute("data-mad")),
        label: form.getAttribute("data-label"),
        image: form.getAttribute("data-image"),
        qty
      });
      writeCart(items);
      openCart();
    });
  });

  const renderCart = () => {
    const box = document.getElementById("cart-lines");
    if (!box) return;
    const items = readCart();
    const currency = getCurrency();
    if (!items.length) {
      box.innerHTML = '<p>' + tr("Your cart is empty.", "Votre panier est vide.") + '</p>';
      document.getElementById("cart-total").textContent = "";
      return;
    }
    box.innerHTML = items.map((item) => `
      <article class="cart-line">
        <img src="${imageSrc(item)}" alt="${item.title}">
        <div>
          <h2>${lineTitle(item)}</h2>
          <p class="shop-price">${formatMoney(unitOf(item, currency), currency)} ${tr("each", "l'unité")}</p>
          <div class="cart-qty">
            <button type="button" data-cart-dec="${lineId(item)}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${lineId(item)}">+</button>
            <button type="button" class="cart-remove" data-cart-remove="${lineId(item)}">${tr("Remove", "Retirer")}</button>
          </div>
        </div>
        <strong>${formatMoney(unitOf(item, currency) * item.qty, currency)}</strong>
      </article>`).join("") + cartGift(items);
    document.getElementById("cart-total").textContent = tr("Subtotal", "Sous-total") + ": " + formatMoney(subtotalOf(items), currency);
    box.querySelectorAll("[data-cart-inc], [data-cart-dec], [data-cart-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const handle = btn.getAttribute("data-cart-inc") || btn.getAttribute("data-cart-dec") || btn.getAttribute("data-cart-remove");
        changeQty(handle, btn.hasAttribute("data-cart-remove") ? null : (btn.hasAttribute("data-cart-inc") ? 1 : -1));
      });
    });
  };

  const quoteOf = (items) => {
    const currency = getCurrency();
    const country = deliveryCountry();
    const sub = subtotalOf(items);
    const shipUsd = country ? SHIP_USD[country] : null;
    const ship = shipUsd == null ? null : shipMoney(shipUsd, currency);
    return { currency, country, sub, ship, total: ship == null ? null : sub + ship };
  };

  const summaryOf = (items) => {
    const quote = quoteOf(items);
    const lines = items.map((item) =>
      lineTitle(item) + " x " + item.qty + "\n  " + formatMoney(unitOf(item, quote.currency) * item.qty, quote.currency) + "\n  Guide: " + item.label
    );
    if (giftQty(items)) lines.push("FREE GIFT: YIRI Soap x " + giftQty(items));
    let text = lines.join("\n\n") + "\n\nPay in: " + quote.currency + "\nProducts: " + formatMoney(quote.sub, quote.currency);
    if (quote.ship == null) return text + "\nDelivery: country not selected";
    return text + "\nDelivery to " + quote.country + ": " + formatMoney(quote.ship, quote.currency) + "\nTotal to pay: " + formatMoney(quote.total, quote.currency);
  };

  const renderCheckout = () => {
    const box = document.getElementById("checkout-summary");
    if (!box) return;
    const items = readCart();
    if (!items.length) {
      box.innerHTML = '<p>' + tr("Your cart is empty.", "Votre panier est vide.") + ' <a href="' + root + 'shop.html">' + tr("Shop products", "Voir la boutique") + '</a></p>';
      return;
    }
    const quote = quoteOf(items);
    const rows = items.map((item) => "<p><strong>" + lineTitle(item) + "</strong> × " + item.qty + " — " + formatMoney(unitOf(item, quote.currency) * item.qty, quote.currency) + "</p>").join("");
    const totals = quote.ship == null
      ? "<p>" + tr("Choose your delivery country to see the delivery fee and the total.", "Choisissez le pays de livraison pour voir les frais et le total.") + "</p>"
      : "<p>" + tr("Products", "Produits") + ": " + formatMoney(quote.sub, quote.currency) + "</p><p>" + tr("Delivery to", "Livraison vers") + " " + quote.country + ": " + formatMoney(quote.ship, quote.currency) + "</p><p class=\"is-total\">" + tr("Total to pay", "Total à payer") + ": " + formatMoney(quote.total, quote.currency) + "</p>";
    const gift = giftQty(items) ? "<p><strong>" + giftTitle() + "</strong> \u00d7 " + giftQty(items) + " \u2014 " + giftTag() + "</p>" : "";
    box.innerHTML = rows + gift + totals;
  };
  document.getElementById("delivery-country")?.addEventListener("change", renderCheckout);

  const setCurrency = (currency) => {
    const next = ALLOWED.indexOf(currency) >= 0 ? currency : "USD";
    localStorage.setItem(CURRENCY_KEY, next);
    updatePriceNodes();
    renderDrawer();
    renderCart();
    renderCheckout();
  };
  document.querySelectorAll("[data-uniko-currency-select]").forEach((select) => {
    select.addEventListener("change", () => setCurrency(select.value));
  });

  const SLIP_MAX = 8 * 1024 * 1024;

  async function prepareSlip(file) {
    const name = file.name || "receipt";
    const okType = /image\/(jpeg|jpg|pjpeg|png|webp|gif|heic|heif|bmp)|application\/pdf/i.test(file.type || "") || /\.(jpe?g|png|webp|gif|heic|heif|bmp|pdf)$/i.test(name);
    if (!okType) throw new Error("type");
    if (file.size > SLIP_MAX) throw new Error("size");
    if (!/^image\//i.test(file.type || "") || /gif|pdf/i.test(file.type || "")) return file;
    try {
      const bmp = await createImageBitmap(file);
      const max = 1600;
      let w = bmp.width;
      let h = bmp.height;
      if (w > max || h > max) {
        const scale = Math.min(max / w, max / h);
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
      }
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      canvas.getContext("2d").drawImage(bmp, 0, 0, w, h);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
      if (!blob || !blob.size) return file;
      return new File([blob], name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    } catch (error) {
      return file;
    }
  }

  async function hostSlip(file) {
    const tryHost = async (url, fill) => {
      const body = new FormData();
      fill(body);
      const res = await fetch(url, { method: "POST", body });
      const text = await res.text();
      try {
        const data = JSON.parse(text);
        const hosted = data && data.data && (data.data.url || data.data.display_url);
        if (hosted) return String(hosted).replace("://tmpfiles.org/", "://tmpfiles.org/dl/");
      } catch (error) {}
      const trimmed = String(text || "").trim();
      if (/^https?:\/\//i.test(trimmed) && trimmed.length < 400) return trimmed;
      return "";
    };
    try {
      const catbox = await tryHost("https://catbox.moe/user/api.php", (body) => {
        body.append("reqtype", "fileupload");
        body.append("fileToUpload", file);
      });
      if (catbox) return catbox;
    } catch (error) {}
    try {
      return await tryHost("https://tmpfiles.org/api/v1/upload", (body) => body.append("file", file));
    } catch (error) {
      return "";
    }
  }

  function postReceiptCopy(payload, file) {
    try {
      let iframe = document.getElementById("uniko-mail-frame");
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.id = "uniko-mail-frame";
        iframe.name = "uniko-mail-frame";
        iframe.setAttribute("style", "position:absolute;width:0;height:0;border:0;overflow:hidden");
        document.body.appendChild(iframe);
      }
      const form = document.createElement("form");
      form.method = "POST";
      form.action = "https://formsubmit.co/unikobeauties@gmail.com";
      form.enctype = "multipart/form-data";
      form.target = "uniko-mail-frame";
      const add = (name, value) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value == null ? "" : String(value);
        form.appendChild(input);
      };
      add("_subject", payload.subject);
      add("_captcha", "false");
      add("_template", "table");
      add("_next", "https://unikobeauties.com/thank-you.html");
      Object.keys(payload.fields).forEach((key) => add(key, payload.fields[key]));
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.name = "attachment";
      const transfer = new DataTransfer();
      transfer.items.add(file);
      fileInput.files = transfer.files;
      form.appendChild(fileInput);
      document.body.appendChild(form);
      form.submit();
      setTimeout(() => form.remove(), 12000);
    } catch (error) {}
  }

  async function sendMail(payload) {
    if (payload.file) {
      payload.file = await prepareSlip(payload.file);
      const hosted = await hostSlip(payload.file);
      payload.fields.payment_slip = hosted || payload.file.name;
      postReceiptCopy(payload, payload.file);
    }

    const endpoint = root + "send-order.php";
    try {
      const phpBody = new FormData();
      phpBody.append("payload", JSON.stringify({
        type: payload.type,
        orderNo: payload.orderNo,
        subject: payload.subject,
        email: payload.email,
        fields: payload.fields
      }));
      if (payload.file) phpBody.append("slip", payload.file, payload.file.name);
      const phpRes = await fetch(endpoint, { method: "POST", body: phpBody });
      const phpData = await phpRes.json().catch(() => null);
      if (phpRes.ok && phpData && phpData.ok) return phpData;
    } catch (error) {}

    const body = new FormData();
    body.append("_subject", payload.subject);
    body.append("_captcha", "false");
    body.append("_template", "table");
    body.append("_replyto", payload.email || "unikobeauties@gmail.com");
    Object.keys(payload.fields).forEach((key) => body.append(key, payload.fields[key] == null ? "" : String(payload.fields[key])));
    body.append("_gotcha", "");
    let res;
    try {
      res = await fetch("https://flowform.to/unikobeauties@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body
      });
    } catch (error) {
      throw new Error("Email service is not reachable.");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success !== true) {
      throw new Error(data.message || "Email service did not accept the order.");
    }
    return { ok: true, order: payload.orderNo, via: "flowform" };
  }

  const mailError = (error) => {
    if (error && error.message === "type") return tr("Use a JPG, PNG, WebP, GIF or PDF of the payment slip.", "Utilisez un JPG, PNG, WebP, GIF ou PDF du reçu.");
    if (error && error.message === "size") return tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
    return tr("We could not send the email. Please try again, or email unikobeauties@gmail.com.", "L'e-mail n'a pas pu être envoyé. Réessayez, ou écrivez à unikobeauties@gmail.com.");
  };

  const checkout = document.getElementById("checkout-form");
  checkout?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("checkout-status");
    const items = readCart();
    if (!items.length) {
      status.hidden = false;
      status.textContent = tr("Add a product before placing an order.", "Ajoutez un produit avant de commander.");
      status.className = "form-status is-error";
      return;
    }
    const formData = new FormData(checkout);
    const data = Object.fromEntries(formData.entries());
    const slip = formData.get("slip");
    const file = slip && slip.size ? slip : null;
    if (!file || !file.size) {
      status.hidden = false;
      status.textContent = tr("Pay the total first, then upload a photo of the receipt.", "Payez d'abord le total, puis téléversez une photo du reçu.");
      status.className = "form-status is-error";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
      status.className = "form-status is-error";
      return;
    }
    const quote = quoteOf(items);
    if (quote.ship == null) {
      status.hidden = false;
      status.textContent = tr("Choose the delivery country so the total can be calculated.", "Choisissez le pays de livraison pour calculer le total.");
      status.className = "form-status is-error";
      return;
    }
    const orderNo = "UB" + Date.now().toString().slice(-10);
    const text = summaryOf(items);
    status.hidden = false;
    status.textContent = tr("Sending your order…", "Envoi de la commande…");
    status.className = "form-status";
    try {
      const result = await sendMail({
        type: "order",
        orderNo,
        subject: "Uniko Beauties order " + orderNo,
        email: data.email,
        file,
        fields: {
          order_number: orderNo,
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          country: data.country,
          payment: data.payment,
          paid_to: PAY_TO[data.payment] || "",
          delivery_fee: formatMoney(quote.ship, quote.currency),
          total_paid: formatMoney(quote.total, quote.currency),
          notes: data.notes || "",
          order_details: text
        }
      });
      sessionStorage.setItem("uniko-last-order", JSON.stringify({ orderNo: result.order || orderNo, text, name: data.name, email: data.email }));
      writeCart([]);
      window.location.href = root + "thank-you.html";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const contact = document.getElementById("contact-form");
  contact?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("contact-status");
    const data = Object.fromEntries(new FormData(contact).entries());
    status.hidden = false;
    status.textContent = tr("Sending…", "Envoi…");
    status.className = "form-status";
    try {
      await sendMail({
        type: "contact",
        orderNo: "MSG" + Date.now().toString().slice(-8),
        subject: "Uniko Beauties message from " + data.name,
        email: data.email,
        fields: data
      });
      contact.reset();
      status.textContent = tr("Thank you. Your message has been sent.", "Merci. Votre message a été envoyé.");
      status.className = "form-status";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const slipForm = document.getElementById("slip-form");
  slipForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("slip-status");
    const formData = new FormData(slipForm);
    const data = Object.fromEntries(formData.entries());
    const file = formData.get("slip");
    if (!file || !file.size) {
      status.hidden = false;
      status.textContent = tr("Choose the payment slip photo or PDF first.", "Choisissez d'abord la photo ou le PDF du reçu.");
      status.className = "form-status is-error";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      status.hidden = false;
      status.textContent = tr("The payment slip is too large. Use a photo or PDF under 8 MB.", "Le reçu est trop lourd. Utilisez une photo ou un PDF de moins de 8 Mo.");
      status.className = "form-status is-error";
      return;
    }
    status.hidden = false;
    status.textContent = tr("Sending your payment slip…", "Envoi du reçu…");
    status.className = "form-status";
    try {
      await sendMail({
        type: "slip",
        orderNo: data.order_number,
        subject: "Uniko Beauties payment slip " + data.order_number,
        email: data.email,
        file,
        fields: {
          name: data.email,
          order_number: data.order_number,
          email: data.email,
          message: "Customer says this order is paid. Open the receipt photo in this email."
        }
      });
      slipForm.reset();
      if (data.order_number) document.getElementById("slip-order").value = data.order_number;
      status.textContent = tr("Payment slip sent. We will confirm the payment by email.", "Reçu envoyé. Nous confirmerons le paiement par e-mail.");
      status.className = "form-status";
    } catch (error) {
      status.hidden = false;
      status.textContent = mailError(error);
      status.className = "form-status is-error";
    }
  });

  const search = document.getElementById("site-search");
  search?.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll("[data-search]").forEach((card) => {
      card.hidden = q && card.getAttribute("data-search").indexOf(q) === -1;
    });
  });

  const thanks = document.getElementById("thank-you-copy");
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem("uniko-last-order") || "null"); } catch (e) {}
  if (thanks && saved) {
    const slipOrder = document.getElementById("slip-order");
    const slipEmail = document.getElementById("slip-email");
    if (slipOrder) slipOrder.value = saved.orderNo || "";
    if (slipEmail && saved.email) slipEmail.value = saved.email;
  }
  const paintThanks = () => {
    if (!thanks || !saved) return;
    thanks.innerHTML = "<p>" + tr("Order", "Commande") + " <strong>" + saved.orderNo + "</strong> " + tr("for", "pour") + " " + saved.name + ".</p><p>" + tr("We received your details and payment receipt. We will email you when the payment is confirmed and the parcel is prepared.", "Nous avons reçu vos informations et le reçu. Nous vous écrirons quand le paiement sera confirmé et le colis préparé.") + "</p><p>" + tr("If the receipt photo did not go through, send it again below.", "Si la photo du reçu n'est pas partie, renvoyez-la ci-dessous.") + "</p>";
  };

  const refresh = () => {
    syncVariantLabel();
    paintCount();
    updatePriceNodes();
    renderDrawer();
    renderCart();
    renderCheckout();
    paintThanks();
  };
  refresh();
  document.addEventListener("uniko-lang", refresh);
})();
